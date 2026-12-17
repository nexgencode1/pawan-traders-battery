import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

function cleanEnvValue(val) {
  if (typeof val !== "string") return "";
  let v = val.trim();
  // Remove matching surrounding quotes ('...' or "...")
  if (
    (v.startsWith('"') && v.endsWith('"') && v.length >= 2) ||
    (v.startsWith("'") && v.endsWith("'") && v.length >= 2)
  ) {
    v = v.slice(1, -1);
  }
  return v.trim();
}

function parseEnvFile(filePath) {
  const result = {};
  try {
    if (!fs.existsSync(filePath)) return result;
    const raw = fs.readFileSync(filePath, "utf8");
    const lines = raw.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim().replace(/^export\s+/, "");
      let val = trimmed.slice(eqIdx + 1).trim();
      // Strip inline comment only when unquoted
      if (!val.startsWith('"') && !val.startsWith("'")) {
        const hashIdx = val.indexOf(" #");
        if (hashIdx !== -1) val = val.slice(0, hashIdx).trim();
      }
      result[key] = cleanEnvValue(val);
    }
  } catch (err) {
    // Ignore fs read errors
  }
  return result;
}

function getValidCredentials() {
  // 1. Check .env files on disk (handles VPS edits to .env or .env.local dynamically)
  const cwd = process.cwd();
  const candidateFiles = [".env.production.local", ".env.local", ".env.production", ".env"];

  const fileEntries = [];
  for (const fname of candidateFiles) {
    const fpath = path.join(cwd, fname);
    try {
      if (fs.existsSync(fpath)) {
        const stat = fs.statSync(fpath);
        const parsed = parseEnvFile(fpath);
        const u = cleanEnvValue(parsed.ADMIN_USERNAME || parsed.ADMIN_USER || "");
        const p = cleanEnvValue(parsed.ADMIN_PASSWORD || parsed.ADMIN_PASS || "");
        if (u || p) {
          fileEntries.push({ fname, mtimeMs: stat.mtimeMs, u, p });
        }
      }
    } catch (e) {}
  }

  // Pick the most recently modified env file that specifies admin credentials
  fileEntries.sort((a, b) => b.mtimeMs - a.mtimeMs);
  const latestFile = fileEntries[0] || { u: "", p: "" };

  const runtimeUser = cleanEnvValue(
    process.env.ADMIN_USERNAME || process.env.ADMIN_USER || ""
  );
  const runtimePass = cleanEnvValue(
    process.env.ADMIN_PASSWORD || process.env.ADMIN_PASS || ""
  );

  // Prefer the most recently updated file on disk if present; otherwise runtime process.env
  const envPass = latestFile.p || runtimePass;
  const envUser = latestFile.u || runtimeUser || (envPass ? "admin" : "");

  return { envUser, envPass };
}

function getSecret() {
  const { envPass } = getValidCredentials();
  return (
    cleanEnvValue(process.env.SESSION_SECRET || "") ||
    envPass ||
    "pawan-traders-admin-secret-key-2026"
  );
}

// Create a tamper-proof signed session token: username:timestamp:signature
function createSignedToken(username) {
  const timestamp = Date.now();
  const secret = getSecret();
  const payload = `${username}:${timestamp}`;
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${username}:${timestamp}:${signature}`;
}

// Verify tamper-proof token and expiration (7 days)
function verifyToken(token) {
  try {
    if (!token || typeof token !== "string") return false;
    const parts = token.split(":");
    if (parts.length !== 3) return false;

    const [username, timestampStr, signature] = parts;
    const timestamp = parseInt(timestampStr, 10);
    if (isNaN(timestamp)) return false;

    // Max age: 7 days
    const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - timestamp > MAX_AGE_MS) return false;

    const secret = getSecret();
    const expectedPayload = `${username}:${timestamp}`;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(expectedPayload)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "hex");
    const expBuf = Buffer.from(expectedSignature, "hex");
    if (sigBuf.length !== expBuf.length) return false;

    if (crypto.timingSafeEqual(sigBuf, expBuf)) {
      return { username, timestamp };
    }
    return false;
  } catch (err) {
    return false;
  }
}

// GET: Check session
export async function GET(request) {
  const sessionCookie = request.cookies.get("pt_admin_session")?.value;
  if (sessionCookie && verifyToken(sessionCookie)) {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}

// POST: Authenticate strictly from .env / environment variables
export async function POST(request) {
  try {
    const { username, password } = await request.json();
    const cleanUser = (username || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    const { envUser, envPass } = getValidCredentials();

    // If credentials are not set anywhere in environment/.env, return clear configuration error
    if (!envUser || !envPass) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Admin credentials are not configured in .env / environment variables (ADMIN_USERNAME & ADMIN_PASSWORD).",
        },
        { status: 500 }
      );
    }

    if (cleanUser === envUser.toLowerCase() && cleanPass === envPass) {
      const token = createSignedToken(cleanUser);

      const response = NextResponse.json({
        success: true,
        message: "Authentication successful",
        user: cleanUser,
      });

      const forwardedProto = request.headers.get("x-forwarded-proto");
      const isHttps =
        forwardedProto === "https" ||
        (request.url && request.url.startsWith("https://"));

      response.cookies.set({
        name: "pt_admin_session",
        value: token,
        httpOnly: true,
        secure: Boolean(isHttps),
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      {
        success: false,
        error: "Invalid username or password. Please check your .env credentials.",
      },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Logout
export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete("pt_admin_session");
  return response;
}
