"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { INITIAL_DATA } from "@/data/pawanData";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");

  // State Data
  const [slides, setSlides] = useState([]);
  const [products, setProducts] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Running Marquee Banner & Site Settings
  const [siteSettings, setSiteSettings] = useState({
    announcementText:
      "⚡ Special Festive Offer: Flat 10% Off on Solar Hybrid Inverters & Free Battery Health Checkup at both Branches! Call 9935618513",
    showAnnouncement: true,
    heroSingleText:
      "Authorized Wholesale & Retail Battery & Solar Superstore for Prayagraj & Kaushambi",
    showHeroSingleText: true,
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Modals
  const [showSlideModal, setShowSlideModal] = useState(false);
  const [slideFormData, setSlideFormData] = useState({
    id: null,
    imageUrl: "",
    cloudinaryPublicId: "",
    title: "",
    showTitle: true,
    badge: "100% Authorized Hub",
    button1Text: "Explore Products",
    button1Link: "/products",
    button2Text: "WhatsApp Quote",
    button2Link: "https://wa.me/918299362360",
    order: 0,
    active: true,
  });

  const [showProductModal, setShowProductModal] = useState(false);
  const [productFormData, setProductFormData] = useState({
    id: null,
    name: "",
    model: "",
    brandId: "brand-amaron",
    categoryId: "cat-automotive",
    capacityAh: "150 Ah",
    voltage: "12V",
    warranty: "36 Months",
    image: "",
    cloudinaryPublicId: "",
    priceText: "Call for Best Rate",
    badge: "Popular",
    featured: true,
    published: true,
    shortDescription: "",
    seoKeywords: "",
    seoDescription: "",
  });

  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryFormData, setGalleryFormData] = useState({
    title: "",
    caption: "",
    category: "solar",
    imageUrl: "",
    cloudinaryPublicId: "",
  });

  // Team Members State (About Page)
  const [teamMembers, setTeamMembers] = useState([]);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [teamFormData, setTeamFormData] = useState({
    id: null,
    name: "",
    designation: "",
    eyebrow: "",
    phone: "",
    image: "",
    cloudinaryPublicId: "",
    quote: "",
    bio: "",
    order: 0,
    active: true,
  });

  // Uploading state
  const [uploading, setUploading] = useState(false);
  const [uploadProgressText, setUploadProgressText] = useState("");

  const showToastMsg = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Check saved session on initial load via secure API
  useEffect(() => {
    async function verifyAuth() {
      try {
        const res = await fetch("/api/auth/admin-login", { cache: "no-store" });
        if (res.ok) {
          setIsAuthenticated(true);
          if (typeof window !== "undefined") {
            localStorage.setItem("pt_admin_logged_in", "true");
          }
        } else {
          setIsAuthenticated(false);
          if (typeof window !== "undefined") {
            localStorage.removeItem("pt_admin_logged_in");
          }
        }
      } catch (e) {
        if (
          typeof window !== "undefined" &&
          localStorage.getItem("pt_admin_logged_in") === "true"
        ) {
          setIsAuthenticated(true);
        }
      } finally {
        setAuthChecking(false);
      }
    }
    verifyAuth();
  }, []);

  // Secure Login handler with API (.env) verification
  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setLoginError("");

    const cleanUser = (username || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    if (!cleanUser || !cleanPass) {
      setLoginError("Please enter both username and password.");
      return;
    }

    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: cleanUser, password: cleanPass }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPassword("");
        if (typeof window !== "undefined") {
          localStorage.setItem("pt_admin_logged_in", "true");
        }
      } else {
        setLoginError(data.error || "Invalid username or password.");
      }
    } catch (err) {
      setLoginError("Unable to connect to authentication server. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/admin-login", { method: "DELETE" });
    } catch (e) {}
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("pt_admin_logged_in");
    }
  };

  // Fetch all data from API
  const refreshAllData = async () => {
    setLoading(true);
    try {
      // 1. Hero Slides
      const slidesRes = await fetch("/api/hero-slides?all=true");
      const slidesData = await slidesRes.json();
      if (slidesData.success) setSlides(slidesData.slides || []);

      // 2. Products
      const prodsRes = await fetch("/api/products");
      const prodsData = await prodsRes.json();
      if (prodsData.success) setProducts(prodsData.products || []);

      // 3. Gallery
      const galRes = await fetch("/api/gallery");
      const galData = await galRes.json();
      if (galData.success) setGalleryItems(galData.items || []);

      // 4. Enquiries
      const enqRes = await fetch("/api/enquiries");
      const enqData = await enqRes.json();
      if (enqData.success) setEnquiries(enqData.enquiries || []);

      // 5. Marquee Ticker Settings
      try {
        const setRes = await fetch("/api/settings");
        const setData = await setRes.json();
        if (setData.success && setData.settings) {
          setSiteSettings(setData.settings);
        }
      } catch (e) {}

      // 6. Team Members (About Page)
      try {
        const teamRes = await fetch("/api/team?all=true");
        const teamData = await teamRes.json();
        if (teamData.success) {
          setTeamMembers(teamData.teamMembers || []);
        }
      } catch (e) {}
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    if (e) e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteSettings),
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Banner settings updated successfully!");
        setSiteSettings(data.settings);
      } else {
        alert("Failed to update settings: " + data.error);
      }
    } catch (err) {
      alert("Error saving settings: " + err.message);
    } finally {
      setSavingSettings(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      refreshAllData();
    }
  }, [isAuthenticated]);

  // Generic Image Upload Handler
  const handleFileUpload = async (file, folder = "pawan-traders") => {
    if (!file) return null;
    setUploading(true);
    setUploadProgressText("Uploading image...");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload failed");
      }
      showToastMsg("Image uploaded successfully!");
      return { url: data.url, public_id: data.public_id };
    } catch (error) {
      alert("Image upload error: " + error.message);
      return null;
    } finally {
      setUploading(false);
      setUploadProgressText("");
    }
  };

  // ================= HERO SLIDES ACTIONS =================
  const handleSaveSlide = async (e) => {
    e.preventDefault();
    if (!slideFormData.imageUrl) {
      alert("Please upload or enter a slide image URL.");
      return;
    }

    try {
      const method = slideFormData.id ? "PUT" : "POST";
      const payload = slideFormData.id
        ? { ...slideFormData, id: slideFormData.id }
        : slideFormData;

      const res = await fetch("/api/hero-slides", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        showToastMsg(slideFormData.id ? "Slide updated!" : "New Hero Slide added!");
        setShowSlideModal(false);
        refreshAllData();
      } else {
        alert("Failed to save slide: " + data.error);
      }
    } catch (err) {
      alert("Error saving slide: " + err.message);
    }
  };

  const handleDeleteSlide = async (id, publicId) => {
    if (!confirm("Are you sure you want to delete this Hero slide?")) return;
    try {
      const res = await fetch(`/api/hero-slides?id=${id}&publicId=${publicId || ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Hero slide deleted.");
        refreshAllData();
      }
    } catch (err) {
      alert("Error deleting slide: " + err.message);
    }
  };

  // ================= PRODUCT ACTIONS =================
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!productFormData.name || !productFormData.image) {
      alert("Product name and image are required.");
      return;
    }

    try {
      const method = productFormData.id ? "PUT" : "POST";
      const payload = productFormData.id
        ? { ...productFormData, id: productFormData.id }
        : productFormData;

      const res = await fetch("/api/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        showToastMsg(productFormData.id ? "Product updated!" : "New product published!");
        setShowProductModal(false);
        refreshAllData();
      } else {
        alert("Failed: " + data.error);
      }
    } catch (err) {
      alert("Error saving product: " + err.message);
    }
  };

  const handleDeleteProduct = async (id, publicId) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products?id=${id}&publicId=${publicId || ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Product deleted successfully.");
        refreshAllData();
      }
    } catch (err) {
      alert("Error deleting product: " + err.message);
    }
  };

  // ================= GALLERY ACTIONS =================
  const handleSaveGallery = async (e) => {
    e.preventDefault();
    if (!galleryFormData.imageUrl) {
      alert("Please upload an image for the gallery.");
      return;
    }

    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galleryFormData),
      });

      const data = await res.json();
      if (data.success) {
        showToastMsg("Photo added to Gallery!");
        setShowGalleryModal(false);
        setGalleryFormData({
          title: "",
          caption: "",
          category: "solar",
          imageUrl: "",
          cloudinaryPublicId: "",
        });
        refreshAllData();
      } else {
        alert("Failed: " + data.error);
      }
    } catch (err) {
      alert("Error saving gallery photo: " + err.message);
    }
  };

  const handleDeleteGallery = async (id, publicId) => {
    if (!confirm("Are you sure you want to remove this photo from the gallery?")) return;
    try {
      const res = await fetch(`/api/gallery?id=${id}&publicId=${publicId || ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Gallery photo removed.");
        refreshAllData();
      }
    } catch (err) {
      alert("Error removing photo: " + err.message);
    }
  };

  // ================= ENQUIRIES ACTIONS =================
  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch("/api/enquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg(`Status updated to ${newStatus}`);
        setEnquiries((prev) =>
          prev.map((e) => (String(e._id) === String(id) ? { ...e, status: newStatus } : e))
        );
      }
    } catch (err) {
      alert("Error updating status: " + err.message);
    }
  };

  const handleDeleteEnquiry = async (id) => {
    if (!confirm("Delete this customer enquiry record?")) return;
    try {
      const res = await fetch(`/api/enquiries?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Enquiry deleted.");
        setEnquiries((prev) => prev.filter((e) => String(e._id) !== String(id)));
      }
    } catch (err) {
      alert("Error deleting enquiry: " + err.message);
    }
  };

  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Customer Name",
      "Phone",
      "Email",
      "Branch",
      "Category/Product",
      "Status",
      "Date",
      "Message",
    ];
    const rows = enquiries.map((e) => [
      `"${e._id || ""}"`,
      `"${(e.name || "").replace(/"/g, '""')}"`,
      `"${e.phone || ""}"`,
      `"${e.email || ""}"`,
      `"${(e.branch || "").replace(/"/g, '""')}"`,
      `"${(e.batteryOrSolarReq || e.category || "").replace(/"/g, '""')}"`,
      `"${e.status || ""}"`,
      `"${new Date(e.createdAt).toLocaleDateString()}"`,
      `"${(e.message || "").replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `pawan-traders-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ================= TEAM MEMBERS ACTIONS (ABOUT PAGE) =================
  const handleOpenAddTeamModal = () => {
    setTeamFormData({
      id: null,
      name: "",
      designation: "",
      eyebrow: "",
      phone: "",
      image: "",
      cloudinaryPublicId: "",
      quote: "",
      bio: "",
      order: teamMembers.length + 1,
      active: true,
    });
    setShowTeamModal(true);
  };

  const handleEditTeamMember = (member) => {
    setTeamFormData({
      id: member._id || member.id,
      name: member.name || "",
      designation: member.designation || "",
      eyebrow: member.eyebrow || "",
      phone: member.phone || "",
      image: member.image || "",
      cloudinaryPublicId: member.cloudinaryPublicId || "",
      quote: member.quote || "",
      bio: member.bio || member.shortBio || "",
      order: member.order !== undefined ? member.order : 0,
      active: member.active !== false,
    });
    setShowTeamModal(true);
  };

  const handleSaveTeamMember = async (e) => {
    e.preventDefault();
    if (!teamFormData.name || !teamFormData.designation || !teamFormData.image) {
      alert("Please provide member name, designation, and upload or provide an image.");
      return;
    }

    try {
      const method = teamFormData.id ? "PUT" : "POST";
      const payload = teamFormData.id ? { ...teamFormData, id: teamFormData.id } : teamFormData;

      const res = await fetch("/api/team", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        showToastMsg(
          teamFormData.id ? "Team member updated!" : "New team member added to About page!"
        );
        setShowTeamModal(false);
        refreshAllData();
      } else {
        alert("Failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      alert("Error saving team member: " + err.message);
    }
  };

  const handleDeleteTeamMember = async (id, publicId) => {
    if (!confirm("Are you sure you want to remove this team member from the About page?")) return;
    try {
      const res = await fetch(`/api/team?id=${id}&publicId=${publicId || ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("Team member removed from About page.");
        refreshAllData();
      } else {
        alert("Failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      alert("Error deleting team member: " + err.message);
    }
  };

  const inputStyle = {
    background: "#F8FAFC",
    border: "1.5px solid #CBD5E1",
    color: "#0F172A",
    borderRadius: "10px",
  };

  const labelStyle = {
    display: "block",
    color: "#334155",
    fontSize: "0.83rem",
    fontWeight: 700,
    marginBottom: "6px",
  };

  // ================= AUTH LOADING SCREEN =================
  if (authChecking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at top left, #EFF6FF 0%, #F8FAFC 50%, #FEF3C7 100%)",
          color: "#0F172A",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "54px",
            height: "54px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #1D4ED8, #2563EB)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
            color: "#FFFFFF",
            boxShadow: "0 10px 25px rgba(29, 78, 216, 0.25)",
          }}
        >
          <i className="fa-solid fa-spinner fa-spin"></i>
        </div>
        <span style={{ fontSize: "0.92rem", fontWeight: 600, color: "#475569" }}>
          Loading Staff Portal...
        </span>
      </div>
    );
  }

  // ================= LOGIN SCREEN (CLEAN LIGHT PROFESSIONAL THEME) =================
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 15% 15%, rgba(29, 78, 216, 0.09) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(245, 158, 11, 0.12) 0%, transparent 45%), #F8FAFC",
          padding: "24px 16px",
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "24px",
            padding: "clamp(28px, 5vw, 42px)",
            width: "100%",
            maxWidth: "440px",
            border: "1px solid #E2E8F0",
            boxShadow:
              "0 20px 50px -12px rgba(15, 23, 42, 0.12), 0 4px 16px -4px rgba(15, 23, 42, 0.05)",
            color: "#0F172A",
          }}
        >
          {/* Official Brand Logo & Portal Header */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 18px",
                borderRadius: "16px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                marginBottom: "18px",
              }}
            >
              <img
                src="/assets/images/logo.png"
                alt="Pawan Traders Logo"
                style={{ height: "44px", width: "auto", objectFit: "contain" }}
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/logo.svg";
                }}
              />
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: "1.18rem",
                    fontWeight: 900,
                    color: "#0F172A",
                    lineHeight: 1.1,
                    letterSpacing: "-0.01em",
                  }}
                >
                  PAWAN <span style={{ color: "#F59E0B" }}>TRADERS</span>
                </div>
                <div
                  style={{
                    fontSize: "0.66rem",
                    fontWeight: 700,
                    color: "#64748B",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Battery &amp; Solar Hub
                </div>
              </div>
            </div>

            <div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "#EFF6FF",
                  color: "#1D4ED8",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  marginBottom: "10px",
                }}
              >
                <i className="fa-solid fa-shield-halved"></i> Staff Admin Portal
              </span>
            </div>

            <h1
              style={{
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "#0F172A",
                letterSpacing: "-0.02em",
                marginBottom: "6px",
              }}
            >
              Welcome Back
            </h1>
            <p style={{ color: "#64748B", fontSize: "0.9rem" }}>
              Sign in to manage products, banners, gallery &amp; leads
            </p>
          </div>

          {loginError && (
            <div
              style={{
                background: "#FEF2F2",
                border: "1px solid #FECACA",
                color: "#B91C1C",
                padding: "12px 14px",
                borderRadius: "12px",
                fontSize: "0.84rem",
                fontWeight: 600,
                marginBottom: "20px",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                lineHeight: 1.45,
              }}
            >
              <i
                className="fa-solid fa-triangle-exclamation"
                style={{ marginTop: "2px", flexShrink: 0, color: "#DC2626" }}
              ></i>
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            {/* Username Field */}
            <div className="form-group" style={{ marginBottom: "18px" }}>
              <label style={labelStyle}>Username</label>
              <div style={{ position: "relative" }}>
                <i
                  className="fa-solid fa-user"
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#64748B",
                    fontSize: "0.9rem",
                    pointerEvents: "none",
                  }}
                ></i>
                <input
                  type="text"
                  className="form-control admin-login-input"
                  placeholder="Enter username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setLoginError("");
                  }}
                  style={{
                    background: "#F8FAFC",
                    border: "1.5px solid #CBD5E1",
                    color: "#0F172A",
                    paddingLeft: "40px",
                    borderRadius: "12px",
                    height: "48px",
                    fontWeight: 600,
                  }}
                  required
                />
              </div>
            </div>

            {/* Master Password Field with Eye Toggle */}
            <div className="form-group" style={{ marginBottom: "24px" }}>
              <label style={labelStyle}>Master Password</label>
              <div style={{ position: "relative" }}>
                <i
                  className="fa-solid fa-key"
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#64748B",
                    fontSize: "0.9rem",
                    pointerEvents: "none",
                  }}
                ></i>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control admin-login-input"
                  placeholder="Enter master password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setLoginError("");
                  }}
                  style={{
                    background: "#F8FAFC",
                    border: "1.5px solid #CBD5E1",
                    color: "#0F172A",
                    paddingLeft: "40px",
                    paddingRight: "46px",
                    borderRadius: "12px",
                    height: "48px",
                    fontWeight: 600,
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                  style={{
                    position: "absolute",
                    right: "8px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    color: showPassword ? "#1D4ED8" : "#64748B",
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "0.98rem",
                    transition: "color 0.2s ease, background 0.2s ease",
                  }}
                >
                  <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="btn btn-primary"
              style={{
                width: "100%",
                padding: "14px 20px",
                fontWeight: 800,
                fontSize: "1rem",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                cursor: loggingIn ? "not-allowed" : "pointer",
                opacity: loggingIn ? 0.85 : 1,
                background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
                boxShadow: "0 8px 20px rgba(29, 78, 216, 0.28)",
                border: "none",
              }}
            >
              <i className={`fa-solid ${loggingIn ? "fa-spinner fa-spin" : "fa-lock"}`}></i>
              <span>{loggingIn ? "Verifying Credentials..." : "Secure Sign In"}</span>
            </button>
          </form>

          <div
            style={{
              marginTop: "24px",
              paddingTop: "18px",
              borderTop: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              fontSize: "0.82rem",
              color: "#64748B",
            }}
          >
            <span>
              <i className="fa-solid fa-shield-halved" style={{ marginRight: "6px", color: "#10B981" }}></i>
              Authorized Staff Only
            </span>
            <Link
              href="/"
              style={{
                color: "#1D4ED8",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <i className="fa-solid fa-arrow-left"></i> Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ================= MAIN AUTHENTICATED ADMIN PANEL (CLEAN LIGHT THEME) =================
  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9", color: "#0F172A", display: "flex" }}>
      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "24px",
            right: "24px",
            zIndex: 9999,
            background: toast.type === "success" ? "#059669" : "#DC2626",
            color: "#FFFFFF",
            padding: "12px 22px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(15, 23, 42, 0.2)",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-circle-check"></i> {toast.msg}
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="admin-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}
        style={{
          width: "272px",
          background: "#FFFFFF",
          borderRight: "1px solid #E2E8F0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
          padding: "22px 16px",
          zIndex: 200,
        }}
      >
        <div>
          {/* Logo & Portal Branding */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              marginBottom: "24px",
              paddingBottom: "18px",
              borderBottom: "1px solid #E2E8F0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src="/assets/images/logo.png"
                alt="Pawan Traders"
                style={{ height: "40px", width: "auto", objectFit: "contain" }}
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/logo.svg";
                }}
              />
              <div>
                <div style={{ fontWeight: 900, fontSize: "1.02rem", color: "#0F172A", lineHeight: 1.1 }}>
                  PAWAN <span style={{ color: "#F59E0B" }}>TRADERS</span>
                </div>
                <small
                  style={{
                    color: "#64748B",
                    fontWeight: 700,
                    fontSize: "0.68rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Admin Control Panel
                </small>
              </div>
            </div>
            <button
              type="button"
              className="admin-mobile-close"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close Sidebar"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          {/* Navigation Menu Links */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{
                fontSize: "0.7rem",
                fontWeight: 800,
                color: "#94A3B8",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                padding: "4px 12px 8px",
              }}
            >
              Menu Navigation
            </div>
            {[
              { id: "dashboard", label: "Dashboard", icon: "fa-chart-pie" },
              {
                id: "settings",
                label: "Marquee Banner",
                icon: "fa-bullhorn",
                badgeText: siteSettings.showAnnouncement ? "ON" : "OFF",
                badgeColor: siteSettings.showAnnouncement ? "#10B981" : "#94A3B8",
              },
              { id: "slider", label: "Hero Slider", icon: "fa-sliders", count: slides.length },
              {
                id: "products",
                label: "Products Catalog",
                icon: "fa-boxes-stacked",
                count: products.length,
              },
              {
                id: "gallery",
                label: "Showcase Gallery",
                icon: "fa-images",
                count: galleryItems.length,
              },
              { id: "team", label: "Team Members", icon: "fa-users", count: teamMembers.length },
              {
                id: "enquiries",
                label: "Contact Enquiries",
                icon: "fa-envelope-open-text",
                count: enquiries.filter((e) => e.status === "New").length,
                highlight: true,
              },
            ].map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`admin-nav-pill ${isActive ? "active" : ""}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "11px 14px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: isActive ? 700 : 600,
                    fontSize: "0.88rem",
                    transition: "all 0.2s ease",
                    background: isActive
                      ? "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)"
                      : "transparent",
                    color: isActive ? "#FFFFFF" : "#334155",
                    boxShadow: isActive ? "0 4px 12px rgba(29, 78, 216, 0.22)" : "none",
                    textAlign: "left",
                    width: "100%",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "11px" }}>
                    <i
                      className={`fa-solid ${item.icon}`}
                      style={{
                        width: "18px",
                        textAlign: "center",
                        color: isActive ? "#FDE047" : "#64748B",
                      }}
                    ></i>
                    {item.label}
                  </span>
                  {item.badgeText && (
                    <span
                      style={{
                        background: isActive ? "rgba(255,255,255,0.2)" : item.badgeColor,
                        color: "#FFFFFF",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        fontSize: "0.68rem",
                        fontWeight: 800,
                      }}
                    >
                      {item.badgeText}
                    </span>
                  )}
                  {item.count !== undefined && item.count > 0 && (
                    <span
                      style={{
                        background: item.highlight
                          ? "#EF4444"
                          : isActive
                          ? "rgba(255,255,255,0.22)"
                          : "#E2E8F0",
                        color: item.highlight || isActive ? "#FFFFFF" : "#334155",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        fontSize: "0.72rem",
                        fontWeight: 800,
                      }}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Quick Actions */}
        <div
          style={{
            paddingTop: "18px",
            borderTop: "1px solid #E2E8F0",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
          }}
        >
          <Link
            href="/"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              background: "#F8FAFC",
              color: "#1E293B",
              border: "1px solid #E2E8F0",
              padding: "9px 8px",
              borderRadius: "10px",
              fontSize: "0.78rem",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            <i className="fa-solid fa-arrow-up-right-from-square" style={{ color: "#2563EB" }}></i> Live Site
          </Link>
          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              background: "#FEF2F2",
              color: "#DC2626",
              border: "1px solid #FECACA",
              padding: "9px 8px",
              borderRadius: "10px",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <i className="fa-solid fa-power-off"></i> Logout
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE CONTENT */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Sticky Workspace Top Bar */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 150,
            background: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderBottom: "1px solid #E2E8F0",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Navigation"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
            <div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0F172A", marginBottom: "2px" }}>
                {activeTab === "dashboard" && "Dashboard Overview & Live Metrics"}
                {activeTab === "settings" && "Running Marquee Ticker Banner Control"}
                {activeTab === "slider" && "Hero Section Slider Management"}
                {activeTab === "products" && "Product Catalog & Pricing Management"}
                {activeTab === "gallery" && "Real Installation & Showcase Gallery"}
                {activeTab === "team" && "About Page Team Members Spotlight"}
                {activeTab === "enquiries" && "Customer Contact & Quotation Leads"}
              </h2>
              <small style={{ color: "#64748B", fontWeight: 500 }}>
                Pawan Traders Admin Panel &bull; Puramufti Prayagraj &amp; Charwa Kaushambi
              </small>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={refreshAllData}
              disabled={loading}
              className="btn btn-outline btn-sm"
              style={{
                color: "#1E293B",
                borderColor: "#CBD5E1",
                background: "#FFFFFF",
                borderRadius: "999px",
              }}
            >
              <i className={`fa-solid fa-arrows-rotate ${loading ? "fa-spin" : ""}`}></i> Refresh Data
            </button>
            <span
              style={{
                background: "#ECFDF5",
                color: "#047857",
                border: "1px solid #A7F3D0",
                padding: "5px 12px",
                borderRadius: "999px",
                fontSize: "0.75rem",
                fontWeight: 700,
              }}
            >
              ● Live Session Active
            </span>
          </div>
        </header>

        {/* Content Body Container */}
        <div style={{ padding: "24px", flex: 1 }}>
          {/* ================= TAB 1: DASHBOARD OVERVIEW ================= */}
          {activeTab === "dashboard" && (
            <div>
              {/* Quick Metrics Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))",
                  gap: "18px",
                  marginBottom: "28px",
                }}
              >
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#64748B", fontSize: "0.78rem", fontWeight: 700 }}>
                    <span>HERO SLIDES</span>
                    <i className="fa-solid fa-sliders" style={{ color: "#2563EB", fontSize: "1rem" }}></i>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0F172A", marginTop: "8px" }}>
                    {slides.length}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "4px" }}>
                    Homepage promotional banners
                  </p>
                </div>

                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#64748B", fontSize: "0.78rem", fontWeight: 700 }}>
                    <span>PRODUCTS IN STOCK</span>
                    <i className="fa-solid fa-boxes-stacked" style={{ color: "#F59E0B", fontSize: "1rem" }}></i>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0F172A", marginTop: "8px" }}>
                    {products.length}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "4px" }}>
                    Across 5 Battery &amp; Solar Categories
                  </p>
                </div>

                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#64748B", fontSize: "0.78rem", fontWeight: 700 }}>
                    <span>GALLERY PHOTOS</span>
                    <i className="fa-solid fa-images" style={{ color: "#10B981", fontSize: "1rem" }}></i>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0F172A", marginTop: "8px" }}>
                    {galleryItems.length}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "4px" }}>
                    Live Project &amp; Branch Showcases
                  </p>
                </div>

                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                    cursor: "pointer",
                  }}
                  onClick={() => setActiveTab("team")}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#64748B", fontSize: "0.78rem", fontWeight: 700 }}>
                    <span>ABOUT TEAM</span>
                    <i className="fa-solid fa-users" style={{ color: "#7C3AED", fontSize: "1rem" }}></i>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "#7C3AED", marginTop: "8px" }}>
                    {teamMembers.length}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "4px" }}>
                    About Page Spotlight Members
                  </p>
                </div>

                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#64748B", fontSize: "0.78rem", fontWeight: 700 }}>
                    <span>NEW CONTACT LEADS</span>
                    <i className="fa-solid fa-bell" style={{ color: "#EF4444", fontSize: "1rem" }}></i>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "#EF4444", marginTop: "8px" }}>
                    {enquiries.filter((e) => e.status === "New").length}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "4px" }}>
                    Total Submissions: {enquiries.length}
                  </p>
                </div>
              </div>

              {/* Quick Action Shortcuts */}
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  padding: "28px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                }}
              >
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#0F172A", marginBottom: "16px" }}>
                  <i className="fa-solid fa-bolt" style={{ color: "#F59E0B", marginRight: "6px" }}></i> Quick Control Actions
                </h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => {
                      setSlideFormData({
                        id: null,
                        imageUrl: "",
                        cloudinaryPublicId: "",
                        title: "",
                        showTitle: true,
                        badge: "100% Authorized Hub",
                        button1Text: "Explore Products",
                        button1Link: "/products",
                        button2Text: "WhatsApp Quote",
                        button2Link: "https://wa.me/918299362360",
                        order: slides.length + 1,
                        active: true,
                      });
                      setShowSlideModal(true);
                    }}
                    className="btn btn-solar"
                  >
                    <i className="fa-solid fa-plus"></i> Add Hero Slide
                  </button>

                  <button
                    onClick={() => {
                      setProductFormData({
                        id: null,
                        name: "",
                        model: "",
                        brandId: "brand-amaron",
                        categoryId: "cat-automotive",
                        capacityAh: "150 Ah",
                        voltage: "12V",
                        warranty: "36 Months",
                        image: "",
                        cloudinaryPublicId: "",
                        priceText: "Call for Best Rate",
                        badge: "Popular",
                        featured: true,
                        published: true,
                        shortDescription: "",
                        seoKeywords: "",
                        seoDescription: "",
                      });
                      setShowProductModal(true);
                    }}
                    className="btn btn-primary"
                  >
                    <i className="fa-solid fa-plus"></i> Add New Product
                  </button>

                  <button onClick={() => setShowGalleryModal(true)} className="btn btn-eco">
                    <i className="fa-solid fa-camera"></i> Upload to Gallery
                  </button>

                  <button
                    onClick={handleOpenAddTeamModal}
                    className="btn btn-solar"
                    style={{ background: "#7C3AED", borderColor: "#7C3AED", boxShadow: "0 4px 14px rgba(124, 58, 237, 0.28)" }}
                  >
                    <i className="fa-solid fa-user-plus"></i> Add Team Member
                  </button>

                  <button
                    onClick={() => setActiveTab("enquiries")}
                    className="btn btn-outline"
                    style={{ color: "#1E293B", borderColor: "#CBD5E1", background: "#F8FAFC" }}
                  >
                    <i className="fa-solid fa-list-check"></i> Manage Submissions ({enquiries.length})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB: RUNNING MARQUEE BANNER ================= */}
          {activeTab === "settings" && (
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "clamp(20px, 3vw, 32px)",
                border: "1px solid #E2E8F0",
                boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginBottom: "24px",
                }}
              >
                <div>
                  <span style={{ color: "#D97706", fontWeight: 700, fontSize: "0.8rem", textTransform: "uppercase" }}>
                    <i className="fa-solid fa-bullhorn"></i> Live Website Marquee Ticker
                  </span>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800, color: "#0F172A", marginTop: "4px" }}>
                    Running Announcement Banner Settings
                  </h3>
                  <p style={{ color: "#64748B", fontSize: "0.9rem", marginTop: "4px" }}>
                    This text runs continuously across the top of the website right above the main navigation bar.
                  </p>
                </div>

                {/* Show / Hide Toggle Button */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 700,
                      color: siteSettings.showAnnouncement ? "#059669" : "#DC2626",
                    }}
                  >
                    {siteSettings.showAnnouncement ? "● Banner Visible (ON)" : "○ Banner Hidden (OFF)"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSiteSettings((prev) => ({ ...prev, showAnnouncement: !prev.showAnnouncement }))
                    }
                    style={{
                      background: siteSettings.showAnnouncement ? "#10B981" : "#64748B",
                      color: "#FFFFFF",
                      border: "none",
                      padding: "8px 18px",
                      borderRadius: "999px",
                      fontWeight: 800,
                      fontSize: "0.84rem",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <i className={`fa-solid ${siteSettings.showAnnouncement ? "fa-toggle-on" : "fa-toggle-off"}`}></i>{" "}
                    Toggle {siteSettings.showAnnouncement ? "OFF" : "ON"}
                  </button>
                </div>
              </div>

              {/* Live Ticker Preview */}
              <div style={{ marginBottom: "24px" }}>
                <label style={labelStyle}>Live Website Ticker Preview:</label>
                <div
                  style={{
                    background: "linear-gradient(90deg, #091E42 0%, #0F2D6B 50%, #091E42 100%)",
                    borderRadius: "10px",
                    padding: "12px 20px",
                    border: "1px solid rgba(245, 158, 11, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      background: "#F59E0B",
                      color: "#0F172A",
                      padding: "2px 8px",
                      borderRadius: "4px",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                    }}
                  >
                    LIVE
                  </span>
                  <span style={{ color: "#FDE047", fontWeight: 700, fontSize: "0.9rem" }}>
                    {siteSettings.announcementText || "No text specified"}
                  </span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveSettings}>
                <div className="form-group" style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Edit Continuous Running Marquee Text:</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={siteSettings.announcementText}
                    onChange={(e) =>
                      setSiteSettings((prev) => ({ ...prev, announcementText: e.target.value }))
                    }
                    placeholder="Enter the running marquee text for special festive offers, solar discounts, contact details..."
                    style={{
                      ...inputStyle,
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                      padding: "12px 14px",
                      height: "auto",
                    }}
                    required
                  ></textarea>
                </div>

                {/* Quick Preset Buttons */}
                <div style={{ marginBottom: "24px" }}>
                  <span style={{ fontSize: "0.82rem", color: "#64748B", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                    Click to insert quick templates:
                  </span>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                      onClick={() =>
                        setSiteSettings((prev) => ({
                          ...prev,
                          announcementText:
                            "⚡ Special Festive Offer: Flat 10% Off on Solar Hybrid Inverters & Free Battery Health Checkup at both Branches! Call 9935618513 / 9305839018",
                        }))
                      }
                    >
                      Festive 10% Off
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                      onClick={() =>
                        setSiteSettings((prev) => ({
                          ...prev,
                          announcementText:
                            "☀️ PM Surya Ghar Muft Bijli Yojana: Get up to ₹78,000 Direct Bank Subsidy! Free Rooftop Site Survey in Prayagraj & Kaushambi. Call 9935618513",
                        }))
                      }
                    >
                      PM Surya Ghar Subsidy
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                      onClick={() =>
                        setSiteSettings((prev) => ({
                          ...prev,
                          announcementText:
                            "🔋 100% Genuine Amaron & Exide Batteries with Free Installation & Instant Warranty Exchange at Puramufti & Charwa!",
                        }))
                      }
                    >
                      Free Installation &amp; Exchange
                    </button>
                  </div>
                </div>

                {/* ================= HERO SECTION SINGLE TEXT SETTINGS ================= */}
                <div style={{ marginTop: "32px", paddingTop: "26px", borderTop: "1px solid #E2E8F0" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "16px",
                      marginBottom: "20px",
                    }}
                  >
                    <div>
                      <span style={{ color: "#2563EB", fontWeight: 700, fontSize: "0.8rem", textTransform: "uppercase" }}>
                        <i className="fa-solid fa-heading"></i> Hero Slider Single Text Overlay
                      </span>
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0F172A", marginTop: "4px" }}>
                        Hero Section Single Text &amp; Show/Hide Toggle
                      </h3>
                      <p style={{ color: "#64748B", fontSize: "0.88rem", marginTop: "4px" }}>
                        Turn this ON to show a clean headline banner above the slider buttons. Turn OFF to show only pure slider images and buttons.
                      </p>
                    </div>

                    {/* Toggle Button */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          fontSize: "0.88rem",
                          fontWeight: 700,
                          color: siteSettings.showHeroSingleText ? "#059669" : "#DC2626",
                        }}
                      >
                        {siteSettings.showHeroSingleText ? "● Hero Text Visible (ON)" : "○ Hero Text Hidden (OFF)"}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings((prev) => ({
                            ...prev,
                            showHeroSingleText: !prev.showHeroSingleText,
                          }))
                        }
                        style={{
                          background: siteSettings.showHeroSingleText ? "#10B981" : "#64748B",
                          color: "#FFFFFF",
                          border: "none",
                          padding: "8px 18px",
                          borderRadius: "999px",
                          fontWeight: 800,
                          fontSize: "0.84rem",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <i className={`fa-solid ${siteSettings.showHeroSingleText ? "fa-toggle-on" : "fa-toggle-off"}`}></i>{" "}
                        Toggle {siteSettings.showHeroSingleText ? "OFF" : "ON"}
                      </button>
                    </div>
                  </div>

                  {/* Hero Single Text Preview */}
                  <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>Live Hero Text Preview:</label>
                    <div
                      style={{
                        background: "#0F172A",
                        borderRadius: "10px",
                        padding: "12px 20px",
                        border: "1px solid #334155",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <span
                        style={{
                          background: siteSettings.showHeroSingleText ? "#10B981" : "#EF4444",
                          color: "#FFFFFF",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontSize: "0.75rem",
                          fontWeight: 800,
                        }}
                      >
                        {siteSettings.showHeroSingleText ? "ACTIVE" : "HIDDEN"}
                      </span>
                      <span style={{ color: "#FFFFFF", fontWeight: 700, fontSize: "0.95rem" }}>
                        {siteSettings.heroSingleText || "No text specified"}
                      </span>
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>Edit Hero Single Text:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={siteSettings.heroSingleText || ""}
                      onChange={(e) =>
                        setSiteSettings((prev) => ({ ...prev, heroSingleText: e.target.value }))
                      }
                      placeholder="Enter the single text headline for Hero section..."
                      style={{
                        ...inputStyle,
                        fontSize: "0.95rem",
                        padding: "12px 16px",
                      }}
                    />
                  </div>

                  {/* Preset Suggestions */}
                  <div style={{ marginBottom: "24px" }}>
                    <span style={{ fontSize: "0.82rem", color: "#64748B", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                      Quick presets:
                    </span>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                        onClick={() =>
                          setSiteSettings((prev) => ({
                            ...prev,
                            heroSingleText:
                              "Authorized Wholesale & Retail Battery & Solar Superstore for Prayagraj & Kaushambi",
                          }))
                        }
                      >
                        Superstore Puramufti &amp; Charwa
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                        onClick={() =>
                          setSiteSettings((prev) => ({
                            ...prev,
                            heroSingleText:
                              "PM Surya Ghar Muft Bijli Yojana Approved Solar Rooftop EPC Installer",
                          }))
                        }
                      >
                        PM Surya Ghar Approved
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: "0.78rem", color: "#334155", borderColor: "#CBD5E1" }}
                        onClick={() =>
                          setSiteSettings((prev) => ({
                            ...prev,
                            heroSingleText:
                              "100% Genuine Amaron, Exide, Luminous Batteries with Free Doorstep Fitting",
                          }))
                        }
                      >
                        Genuine Batteries &amp; Fitting
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="btn btn-primary btn-lg"
                  style={{ padding: "12px 28px", fontWeight: 800 }}
                >
                  <i className="fa-solid fa-floppy-disk"></i>{" "}
                  {savingSettings ? "Saving Settings..." : "Save & Update Live Website"}
                </button>
              </form>
            </div>
          )}

          {/* ================= TAB 2: HERO SLIDER MANAGEMENT ================= */}
          {activeTab === "slider" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A" }}>
                    Hero Section Image Slider
                  </h2>
                  <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
                    Add, edit, or remove slides with photo, optional headline text, and 2 action buttons.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSlideFormData({
                      id: null,
                      imageUrl: "",
                      cloudinaryPublicId: "",
                      title: "",
                      showTitle: true,
                      badge: "100% Authorized Hub",
                      button1Text: "Explore Products",
                      button1Link: "/products",
                      button2Text: "WhatsApp Quote",
                      button2Link: "https://wa.me/918299362360",
                      order: slides.length + 1,
                      active: true,
                    });
                    setShowSlideModal(true);
                  }}
                  className="btn btn-solar"
                >
                  <i className="fa-solid fa-plus"></i> Add New Slide
                </button>
              </div>

              {/* Slides List */}
              <div style={{ display: "grid", gap: "16px" }}>
                {slides.map((slide, idx) => (
                  <div
                    key={slide._id || idx}
                    className="admin-slide-row"
                    style={{
                      background: "#FFFFFF",
                      borderRadius: "16px",
                      border: "1px solid #E2E8F0",
                      padding: "18px",
                      display: "grid",
                      gridTemplateColumns: "180px 1fr auto",
                      gap: "20px",
                      alignItems: "center",
                      boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    <div
                      style={{
                        height: "110px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        background: "#F1F5F9",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      <img
                        src={slide.imageUrl}
                        alt={slide.title || "Slide"}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>

                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            background: "#EFF6FF",
                            color: "#1D4ED8",
                            padding: "2px 10px",
                            borderRadius: "999px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                          }}
                        >
                          Slide #{idx + 1}
                        </span>
                        {slide.badge && (
                          <span
                            style={{
                              background: "#FEF3C7",
                              color: "#B45309",
                              padding: "2px 10px",
                              borderRadius: "999px",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                            }}
                          >
                            {slide.badge}
                          </span>
                        )}
                        <span
                          style={{
                            color: slide.active ? "#059669" : "#64748B",
                            fontSize: "0.8rem",
                            fontWeight: 700,
                          }}
                        >
                          &bull; {slide.active ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <h4 style={{ fontSize: "1.08rem", fontWeight: 700, color: "#0F172A", marginBottom: "8px" }}>
                        {slide.title && slide.title.trim() !== "" ? (
                          slide.title
                        ) : (
                          <span style={{ color: "#94A3B8", fontStyle: "italic" }}>
                            (No text &mdash; Image &amp; Buttons Only)
                          </span>
                        )}
                      </h4>

                      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", fontSize: "0.8rem", color: "#475569" }}>
                        <span>
                          <strong>Btn 1:</strong> {slide.button1Text || "N/A"} &rarr;{" "}
                          <code style={{ background: "#F1F5F9", padding: "2px 6px", borderRadius: "4px" }}>
                            {slide.button1Link || "/"}
                          </code>
                        </span>
                        <span>
                          <strong>Btn 2:</strong> {slide.button2Text || "N/A"} &rarr;{" "}
                          <code style={{ background: "#F1F5F9", padding: "2px 6px", borderRadius: "4px" }}>
                            {slide.button2Link || "/"}
                          </code>
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => {
                          setSlideFormData({
                            id: slide._id,
                            imageUrl: slide.imageUrl,
                            cloudinaryPublicId: slide.cloudinaryPublicId || "",
                            title: slide.title || "",
                            showTitle: slide.showTitle !== false,
                            badge: slide.badge || "",
                            button1Text: slide.button1Text || "",
                            button1Link: slide.button1Link || "",
                            button2Text: slide.button2Text || "",
                            button2Link: slide.button2Link || "",
                            order: slide.order || 0,
                            active: slide.active !== undefined ? slide.active : true,
                          });
                          setShowSlideModal(true);
                        }}
                        className="btn btn-outline btn-sm"
                        style={{ color: "#1E293B", borderColor: "#CBD5E1" }}
                      >
                        <i className="fa-solid fa-pen-to-square"></i> Edit
                      </button>

                      <button
                        onClick={() => handleDeleteSlide(slide._id, slide.cloudinaryPublicId)}
                        style={{
                          background: "#FEF2F2",
                          color: "#DC2626",
                          border: "1px solid #FECACA",
                          padding: "8px 12px",
                          borderRadius: "10px",
                          cursor: "pointer",
                        }}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 3: PRODUCTS CATALOG ================= */}
          {activeTab === "products" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A" }}>
                    Product Management
                  </h2>
                  <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
                    Add, edit, or remove battery &amp; solar products and photos.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setProductFormData({
                      id: null,
                      name: "",
                      model: "",
                      brandId: "brand-amaron",
                      categoryId: "cat-automotive",
                      capacityAh: "150 Ah",
                      voltage: "12V",
                      warranty: "36 Months",
                      image: "",
                      cloudinaryPublicId: "",
                      priceText: "Call for Best Rate",
                      badge: "Popular",
                      featured: true,
                      published: true,
                      shortDescription: "",
                      seoKeywords: "",
                      seoDescription: "",
                    });
                    setShowProductModal(true);
                  }}
                  className="btn btn-primary"
                >
                  <i className="fa-solid fa-plus"></i> Add New Product
                </button>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  border: "1px solid #E2E8F0",
                  overflowX: "auto",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                }}
              >
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.88rem" }}>
                  <thead>
                    <tr style={{ background: "#F8FAFC", color: "#475569", borderBottom: "1px solid #E2E8F0" }}>
                      <th style={{ padding: "14px 18px" }}>Product</th>
                      <th style={{ padding: "14px 18px" }}>Brand &amp; Category</th>
                      <th style={{ padding: "14px 18px" }}>Capacity / Specs</th>
                      <th style={{ padding: "14px 18px" }}>Warranty</th>
                      <th style={{ padding: "14px 18px" }}>Price Text</th>
                      <th style={{ padding: "14px 18px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((prod) => (
                      <tr key={prod._id || prod.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                        <td style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px" }}>
                          <div
                            style={{
                              width: "46px",
                              height: "46px",
                              borderRadius: "10px",
                              overflow: "hidden",
                              background: "#F1F5F9",
                              border: "1px solid #E2E8F0",
                              flexShrink: 0,
                            }}
                          >
                            <img src={prod.image} alt={prod.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          </div>
                          <div>
                            <strong style={{ color: "#0F172A", display: "block" }}>{prod.name}</strong>
                            <span style={{ fontSize: "0.75rem", color: "#64748B" }}>{prod.model || "N/A"}</span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 18px", color: "#334155" }}>
                          <div style={{ fontWeight: 700 }}>{prod.brandId?.replace("brand-", "").toUpperCase()}</div>
                          <span style={{ fontSize: "0.75rem", color: "#64748B" }}>{prod.categoryId?.replace("cat-", "")}</span>
                        </td>
                        <td style={{ padding: "14px 18px", color: "#B45309", fontWeight: 700 }}>
                          {prod.capacityAh} &bull; {prod.voltage}
                        </td>
                        <td style={{ padding: "14px 18px", color: "#475569" }}>
                          {prod.warranty || "Standard"}
                        </td>
                        <td style={{ padding: "14px 18px", color: "#059669", fontWeight: 700 }}>
                          {prod.priceText}
                        </td>
                        <td style={{ padding: "14px 18px" }}>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button
                              onClick={() => {
                                setProductFormData({
                                  id: prod._id || prod.id,
                                  name: prod.name,
                                  model: prod.model || "",
                                  brandId: prod.brandId,
                                  categoryId: prod.categoryId,
                                  capacityAh: prod.capacityAh || "",
                                  voltage: prod.voltage || "12V",
                                  warranty: prod.warranty || "",
                                  image: prod.image,
                                  cloudinaryPublicId: prod.cloudinaryPublicId || "",
                                  priceText: prod.priceText || "",
                                  badge: prod.badge || "",
                                  featured: prod.featured || false,
                                  published: prod.published !== false,
                                  shortDescription: prod.shortDescription || "",
                                  seoKeywords: prod.seoKeywords || "",
                                  seoDescription: prod.seoDescription || "",
                                });
                                setShowProductModal(true);
                              }}
                              style={{
                                background: "#EFF6FF",
                                color: "#1D4ED8",
                                border: "1px solid #BFDBFE",
                                padding: "6px 10px",
                                borderRadius: "8px",
                                cursor: "pointer",
                              }}
                            >
                              <i className="fa-solid fa-pen"></i>
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(prod._id || prod.id, prod.cloudinaryPublicId)}
                              style={{
                                background: "#FEF2F2",
                                color: "#DC2626",
                                border: "1px solid #FECACA",
                                padding: "6px 10px",
                                borderRadius: "8px",
                                cursor: "pointer",
                              }}
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TAB 4: GALLERY MANAGEMENT ================= */}
          {activeTab === "gallery" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A" }}>
                    Product &amp; Installation Gallery
                  </h2>
                  <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
                    Upload customer installation photos, battery replacements, and shop views.
                  </p>
                </div>
                <button onClick={() => setShowGalleryModal(true)} className="btn btn-eco">
                  <i className="fa-solid fa-upload"></i> Upload Photo to Gallery
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
                {galleryItems.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      background: "#FFFFFF",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid #E2E8F0",
                      boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    <div style={{ height: "180px", background: "#F1F5F9", overflow: "hidden" }}>
                      <img src={item.imageUrl} alt={item.title || "Gallery photo"} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "14px" }}>
                      <span
                        style={{
                          background: "#FEF3C7",
                          color: "#B45309",
                          padding: "2px 10px",
                          borderRadius: "999px",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.category}
                      </span>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#0F172A", marginTop: "8px" }}>
                        {item.title || "Photo"}
                      </h4>
                      {item.caption && <p style={{ fontSize: "0.8rem", color: "#64748B", marginTop: "4px" }}>{item.caption}</p>}
                      <div style={{ marginTop: "12px", display: "flex", justifyContent: "flex-end" }}>
                        <button
                          onClick={() => handleDeleteGallery(item._id, item.cloudinaryPublicId)}
                          style={{
                            background: "#FEF2F2",
                            color: "#DC2626",
                            border: "1px solid #FECACA",
                            padding: "5px 10px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                          }}
                        >
                          <i className="fa-solid fa-trash"></i> Delete Photo
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 5: CONTACT SUBMISSIONS ================= */}
          {activeTab === "enquiries" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A" }}>
                    Contact Submissions &amp; Customer Leads
                  </h2>
                  <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
                    All enquiries submitted via Contact page and Quick Enquiry form.
                  </p>
                </div>
                <button
                  onClick={handleExportCSV}
                  className="btn btn-outline btn-sm"
                  style={{ color: "#1E293B", borderColor: "#CBD5E1", background: "#FFFFFF" }}
                >
                  <i className="fa-solid fa-file-csv"></i> Export to CSV
                </button>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  border: "1px solid #E2E8F0",
                  overflowX: "auto",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                }}
              >
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.88rem" }}>
                  <thead>
                    <tr style={{ background: "#F8FAFC", color: "#475569", borderBottom: "1px solid #E2E8F0" }}>
                      <th style={{ padding: "14px 18px" }}>Customer</th>
                      <th style={{ padding: "14px 18px" }}>Branch / Service</th>
                      <th style={{ padding: "14px 18px" }}>Message</th>
                      <th style={{ padding: "14px 18px" }}>Date</th>
                      <th style={{ padding: "14px 18px" }}>Status</th>
                      <th style={{ padding: "14px 18px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.length === 0 ? (
                      <tr>
                        <td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#64748B" }}>
                          No customer submissions yet.
                        </td>
                      </tr>
                    ) : (
                      enquiries.map((enq) => (
                        <tr key={enq._id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                          <td style={{ padding: "14px 18px" }}>
                            <strong style={{ color: "#0F172A", display: "block" }}>{enq.name}</strong>
                            <a href={`tel:+91${enq.phone}`} style={{ color: "#1D4ED8", fontSize: "0.82rem", fontWeight: 700 }}>
                              <i className="fa-solid fa-phone"></i> +91 {enq.phone}
                            </a>
                            {enq.email && <div style={{ fontSize: "0.75rem", color: "#64748B" }}>{enq.email}</div>}
                          </td>
                          <td style={{ padding: "14px 18px", color: "#334155" }}>
                            <div style={{ fontWeight: 600 }}>{enq.branch}</div>
                            <span style={{ fontSize: "0.78rem", color: "#2563EB" }}>
                              {enq.batteryOrSolarReq || enq.category}
                            </span>
                          </td>
                          <td style={{ padding: "14px 18px", color: "#475569", maxWidth: "260px" }}>
                            {enq.message || "No message provided."}
                          </td>
                          <td style={{ padding: "14px 18px", color: "#64748B", fontSize: "0.8rem" }}>
                            {new Date(enq.createdAt).toLocaleDateString()}
                          </td>
                          <td style={{ padding: "14px 18px" }}>
                            <select
                              value={enq.status || "New"}
                              onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                              style={{
                                background:
                                  enq.status === "New"
                                    ? "#DC2626"
                                    : enq.status === "Contacted"
                                    ? "#D97706"
                                    : "#059669",
                                color: "#FFFFFF",
                                border: "none",
                                padding: "4px 8px",
                                borderRadius: "6px",
                                fontWeight: 700,
                                fontSize: "0.75rem",
                                cursor: "pointer",
                              }}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                          <td style={{ padding: "14px 18px" }}>
                            <div style={{ display: "flex", gap: "8px" }}>
                              <a
                                href={`https://wa.me/91${enq.phone}?text=Hello%20${encodeURIComponent(
                                  enq.name
                                )},%20thank%20you%20for%20contacting%20Pawan%20Traders%20regarding%20${encodeURIComponent(
                                  enq.batteryOrSolarReq || "batteries and solar solutions"
                                )}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  background: "#25D366",
                                  color: "#FFFFFF",
                                  padding: "6px 10px",
                                  borderRadius: "8px",
                                  fontWeight: 700,
                                  fontSize: "0.82rem",
                                }}
                                title="Chat on WhatsApp"
                              >
                                <i className="fa-brands fa-whatsapp"></i>
                              </a>
                              <button
                                onClick={() => handleDeleteEnquiry(enq._id)}
                                style={{
                                  background: "#FEF2F2",
                                  color: "#DC2626",
                                  border: "1px solid #FECACA",
                                  padding: "6px 10px",
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                }}
                                title="Delete enquiry"
                              >
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TAB 6: TEAM MEMBERS (ABOUT PAGE) ================= */}
          {activeTab === "team" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A" }}>
                    <i className="fa-solid fa-users" style={{ color: "#7C3AED", marginRight: "10px" }}></i>
                    About Page Team Members
                  </h2>
                  <p style={{ color: "#64748B", fontSize: "0.85rem" }}>
                    Manage team members, engineers, and specialists displayed on the About page.
                  </p>
                </div>
                <button
                  onClick={handleOpenAddTeamModal}
                  className="btn btn-solar"
                  style={{ background: "#7C3AED", borderColor: "#7C3AED" }}
                >
                  <i className="fa-solid fa-user-plus"></i> Add Team Member
                </button>
              </div>

              {/* Permanent Leadership Notice */}
              <div
                style={{
                  background: "#EFF6FF",
                  border: "1px solid #BFDBFE",
                  borderRadius: "14px",
                  padding: "16px 20px",
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <i className="fa-solid fa-shield-halved" style={{ color: "#1D4ED8", fontSize: "1.35rem", flexShrink: 0 }}></i>
                <div style={{ fontSize: "0.86rem", color: "#1E3A8A", lineHeight: 1.5 }}>
                  <strong>Core Leadership Notice:</strong> Founder &amp; Director (Mr. Pawan Kumar Kushwaha) and General Manager (Mr. Kartik Kushwaha) are the permanent head executives. Additional members added here appear below them on the About page.
                </div>
              </div>

              {/* Team Members List / Cards */}
              {teamMembers.length === 0 ? (
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "48px 24px",
                    textAlign: "center",
                    border: "1px dashed #CBD5E1",
                  }}
                >
                  <i className="fa-solid fa-users-viewfinder" style={{ fontSize: "2.8rem", color: "#94A3B8", marginBottom: "16px" }}></i>
                  <h3 style={{ color: "#0F172A", fontSize: "1.2rem", fontWeight: 700, marginBottom: "8px" }}>
                    No Additional Team Members Added Yet
                  </h3>
                  <p style={{ color: "#64748B", fontSize: "0.88rem", maxWidth: "480px", margin: "0 auto 20px" }}>
                    Add your senior engineers, technicians, and branch managers to showcase your team strength on the About page.
                  </p>
                  <button
                    onClick={handleOpenAddTeamModal}
                    className="btn btn-solar"
                    style={{ background: "#7C3AED", borderColor: "#7C3AED" }}
                  >
                    <i className="fa-solid fa-plus"></i> Add First Team Member
                  </button>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "22px" }}>
                  {teamMembers.map((member, idx) => {
                    const isImageLeft = idx % 2 === 1;
                    return (
                      <div
                        key={member._id || member.id || idx}
                        style={{
                          background: "#FFFFFF",
                          borderRadius: "16px",
                          border: "1px solid #E2E8F0",
                          overflow: "hidden",
                          display: "flex",
                          flexDirection: "column",
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
                        }}
                      >
                        <div style={{ position: "relative", height: "220px", background: "#F1F5F9" }}>
                          <img
                            src={member.image || "/assets/images/logo.png"}
                            alt={member.name}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                          <div
                            style={{
                              position: "absolute",
                              top: "10px",
                              left: "10px",
                              background: isImageLeft ? "#F59E0B" : "#1D4ED8",
                              color: "#FFFFFF",
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              padding: "4px 10px",
                              borderRadius: "999px",
                              textTransform: "uppercase",
                              letterSpacing: "0.04em",
                            }}
                          >
                            Row {idx + 3}: {isImageLeft ? "Image Left" : "Image Right"}
                          </div>
                          {member.active === false && (
                            <div
                              style={{
                                position: "absolute",
                                top: "10px",
                                right: "10px",
                                background: "#DC2626",
                                color: "#FFFFFF",
                                fontSize: "0.72rem",
                                fontWeight: 800,
                                padding: "4px 8px",
                                borderRadius: "6px",
                              }}
                            >
                              Hidden
                            </div>
                          )}
                          {member.quote && (
                            <div
                              style={{
                                position: "absolute",
                                bottom: "10px",
                                left: "10px",
                                right: "10px",
                                background: "rgba(15, 23, 42, 0.85)",
                                backdropFilter: "blur(4px)",
                                color: "#F8FAFC",
                                fontSize: "0.76rem",
                                fontStyle: "italic",
                                padding: "8px 12px",
                                borderRadius: "8px",
                              }}
                            >
                              &ldquo;{member.quote}&rdquo;
                            </div>
                          )}
                        </div>

                        <div style={{ padding: "20px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                          <div>
                            <span
                              style={{
                                fontSize: "0.74rem",
                                fontWeight: 800,
                                color: isImageLeft ? "#D97706" : "#1D4ED8",
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                                display: "block",
                                marginBottom: "4px",
                              }}
                            >
                              {member.eyebrow || `MEET OUR ${member.designation?.toUpperCase() || "TEAM"}`}
                            </span>
                            <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0F172A", margin: "0 0 4px" }}>
                              {member.name}
                            </h3>
                            <div style={{ fontSize: "0.85rem", color: "#D97706", fontWeight: 700, marginBottom: "8px" }}>
                              {member.designation}
                            </div>

                            {member.phone && (
                              <div style={{ fontSize: "0.82rem", color: "#475569", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                                <i className="fa-solid fa-phone" style={{ color: "#2563EB" }}></i>
                                <span>+91 {member.phone}</span>
                              </div>
                            )}

                            <p
                              style={{
                                fontSize: "0.84rem",
                                color: "#475569",
                                lineHeight: 1.55,
                                margin: "0 0 16px",
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {member.bio || member.shortBio || "No bio provided."}
                            </p>
                          </div>

                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              paddingTop: "14px",
                              borderTop: "1px solid #E2E8F0",
                            }}
                          >
                            <small style={{ color: "#64748B", fontSize: "0.78rem" }}>
                              Display Order: #{member.order || 0}
                            </small>
                            <div style={{ display: "flex", gap: "8px" }}>
                              <button
                                onClick={() => handleEditTeamMember(member)}
                                className="btn btn-outline btn-sm"
                                style={{ color: "#1E293B", borderColor: "#CBD5E1", padding: "6px 12px", fontSize: "0.8rem" }}
                              >
                                <i className="fa-solid fa-pen-to-square"></i> Edit
                              </button>
                              <button
                                onClick={() => handleDeleteTeamMember(member._id || member.id, member.cloudinaryPublicId)}
                                style={{
                                  background: "#FEF2F2",
                                  color: "#DC2626",
                                  border: "1px solid #FECACA",
                                  padding: "6px 12px",
                                  borderRadius: "8px",
                                  fontSize: "0.8rem",
                                  fontWeight: 700,
                                  cursor: "pointer",
                                }}
                              >
                                <i className="fa-solid fa-trash"></i> Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ================= MODAL: ADD / EDIT HERO SLIDE ================= */}
      {showSlideModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              maxWidth: "600px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              border: "1px solid #E2E8F0",
              boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
              padding: "28px",
              color: "#0F172A",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0F172A" }}>
                {slideFormData.id ? "Edit Hero Slide" : "Add New Hero Slide"}
              </h3>
              <button
                onClick={() => setShowSlideModal(false)}
                style={{ background: "transparent", border: "none", color: "#64748B", fontSize: "1.5rem", cursor: "pointer" }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveSlide}>
              <div style={{ marginBottom: "20px", background: "#F8FAFC", padding: "16px", borderRadius: "12px", border: "1.5px dashed #CBD5E1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#1D4ED8", marginBottom: "8px" }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i> Slide Photo Upload *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const res = await handleFileUpload(file, "pawan-traders/hero");
                      if (res) {
                        setSlideFormData((prev) => ({
                          ...prev,
                          imageUrl: res.url,
                          cloudinaryPublicId: res.public_id,
                        }));
                      }
                    }
                  }}
                  style={{ color: "#475569", fontSize: "0.85rem" }}
                />
                {uploading && <p style={{ fontSize: "0.8rem", color: "#D97706", marginTop: "6px" }}>{uploadProgressText}</p>}

                {slideFormData.imageUrl && (
                  <div style={{ marginTop: "12px", height: "120px", borderRadius: "8px", overflow: "hidden", background: "#E2E8F0" }}>
                    <img src={slideFormData.imageUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}

                <div style={{ marginTop: "10px" }}>
                  <label style={{ fontSize: "0.75rem", color: "#64748B" }}>Or Paste Image URL directly:</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="https://..."
                    value={slideFormData.imageUrl}
                    onChange={(e) => setSlideFormData({ ...slideFormData, imageUrl: e.target.value })}
                    style={{ ...inputStyle, fontSize: "0.85rem", marginTop: "4px" }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ color: "#334155", fontSize: "0.85rem", fontWeight: 700, margin: 0 }}>
                    Single Headline Text <span style={{ color: "#D97706" }}>(Optional)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setSlideFormData((prev) => ({ ...prev, showTitle: !prev.showTitle }))}
                    style={{
                      background: slideFormData.showTitle ? "#10B981" : "#64748B",
                      color: "#FFFFFF",
                      border: "none",
                      padding: "3px 10px",
                      borderRadius: "999px",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <i className={`fa-solid ${slideFormData.showTitle ? "fa-toggle-on" : "fa-toggle-off"}`}></i> Text:{" "}
                    {slideFormData.showTitle ? "ON (Visible)" : "OFF (Hidden)"}
                  </button>
                </div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Authorized Battery & Solar Energy Superstore"
                  value={slideFormData.title}
                  onChange={(e) => setSlideFormData({ ...slideFormData, title: e.target.value })}
                  style={inputStyle}
                />
                <span style={{ fontSize: "0.75rem", color: "#64748B" }}>
                  Toggle switch allows instantly showing or hiding this text on this slide.
                </span>
              </div>

              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Small Badge (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 100% Genuine Brands | PM Surya Ghar Subsidy"
                  value={slideFormData.badge}
                  onChange={(e) => setSlideFormData({ ...slideFormData, badge: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "16px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Button 1 Label</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Explore Products"
                    value={slideFormData.button1Text}
                    onChange={(e) => setSlideFormData({ ...slideFormData, button1Text: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Button 1 Link</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="/products"
                    value={slideFormData.button1Link}
                    onChange={(e) => setSlideFormData({ ...slideFormData, button1Link: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Button 2 Label</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="WhatsApp Quote"
                    value={slideFormData.button2Text}
                    onChange={(e) => setSlideFormData({ ...slideFormData, button2Text: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Button 2 Link</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="https://wa.me/918299362360"
                    value={slideFormData.button2Link}
                    onChange={(e) => setSlideFormData({ ...slideFormData, button2Link: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "18px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.85rem", color: "#334155" }}>
                  <input
                    type="checkbox"
                    checked={slideFormData.active}
                    onChange={(e) => setSlideFormData({ ...slideFormData, active: e.target.checked })}
                  />
                  Active on Homepage
                </label>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setShowSlideModal(false)}
                    className="btn btn-outline"
                    style={{ color: "#334155", borderColor: "#CBD5E1" }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="fa-solid fa-check"></i> Save Slide
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT PRODUCT ================= */}
      {showProductModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              maxWidth: "640px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              border: "1px solid #E2E8F0",
              boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
              padding: "28px",
              color: "#0F172A",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0F172A" }}>
                {productFormData.id ? "Edit Product" : "Add New Product"}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                style={{ background: "transparent", border: "none", color: "#64748B", fontSize: "1.5rem", cursor: "pointer" }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveProduct}>
              <div style={{ marginBottom: "18px", background: "#F8FAFC", padding: "16px", borderRadius: "12px", border: "1.5px dashed #CBD5E1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#1D4ED8", marginBottom: "8px" }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i> Product Photo Upload *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const res = await handleFileUpload(file, "pawan-traders/products");
                      if (res) {
                        setProductFormData((prev) => ({
                          ...prev,
                          image: res.url,
                          cloudinaryPublicId: res.public_id,
                        }));
                      }
                    }
                  }}
                  style={{ color: "#475569", fontSize: "0.85rem" }}
                />
                {uploading && <p style={{ fontSize: "0.8rem", color: "#D97706", marginTop: "6px" }}>{uploadProgressText}</p>}

                {productFormData.image && (
                  <div style={{ marginTop: "10px", height: "90px", width: "90px", borderRadius: "8px", overflow: "hidden", background: "#E2E8F0" }}>
                    <img src={productFormData.image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Product Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Amaron Pro 150Ah"
                    value={productFormData.name}
                    onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                    style={inputStyle}
                    required
                  />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Model Code</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. AM-PRO-DIN65"
                    value={productFormData.model}
                    onChange={(e) => setProductFormData({ ...productFormData, model: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Brand *</label>
                  <select
                    className="form-control"
                    value={productFormData.brandId}
                    onChange={(e) => setProductFormData({ ...productFormData, brandId: e.target.value })}
                    style={inputStyle}
                  >
                    {INITIAL_DATA.brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Category *</label>
                  <select
                    className="form-control"
                    value={productFormData.categoryId}
                    onChange={(e) => setProductFormData({ ...productFormData, categoryId: e.target.value })}
                    style={inputStyle}
                  >
                    {INITIAL_DATA.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "14px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Capacity (Ah)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="150 Ah"
                    value={productFormData.capacityAh}
                    onChange={(e) => setProductFormData({ ...productFormData, capacityAh: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Voltage</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="12V / 48V"
                    value={productFormData.voltage}
                    onChange={(e) => setProductFormData({ ...productFormData, voltage: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>Warranty</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="36 Months"
                    value={productFormData.warranty}
                    onChange={(e) => setProductFormData({ ...productFormData, warranty: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Price Tag / Text</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Call for Wholesale Rate / Old Exchange"
                  value={productFormData.priceText}
                  onChange={(e) => setProductFormData({ ...productFormData, priceText: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "12px", padding: "14px", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px", color: "#1D4ED8", fontSize: "0.85rem", fontWeight: 700 }}>
                  <i className="fa-solid fa-magnifying-glass"></i> Google Search &amp; SEO Options (Optional)
                </div>
                <div className="form-group" style={{ marginBottom: "10px" }}>
                  <label style={{ color: "#475569", fontSize: "0.78rem" }}>
                    Custom Search Keywords (Comma separated &mdash; Leave blank to auto-generate):
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Auto-generated if left blank"
                    value={productFormData.seoKeywords}
                    onChange={(e) => setProductFormData({ ...productFormData, seoKeywords: e.target.value })}
                    style={{ ...inputStyle, fontSize: "0.85rem" }}
                  />
                </div>
                <div className="form-group">
                  <label style={{ color: "#475569", fontSize: "0.78rem" }}>
                    Custom Google Meta Description (Leave blank to auto-generate rich snippet):
                  </label>
                  <textarea
                    rows="2"
                    className="form-control"
                    placeholder="Auto-generated if left blank"
                    value={productFormData.seoDescription}
                    onChange={(e) => setProductFormData({ ...productFormData, seoDescription: e.target.value })}
                    style={{ ...inputStyle, fontSize: "0.85rem", height: "auto", padding: "10px 14px" }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "18px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.85rem", color: "#334155" }}>
                  <input
                    type="checkbox"
                    checked={productFormData.featured}
                    onChange={(e) => setProductFormData({ ...productFormData, featured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="btn btn-outline"
                    style={{ color: "#334155", borderColor: "#CBD5E1" }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="fa-solid fa-check"></i> Save Product
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: UPLOAD GALLERY PHOTO ================= */}
      {showGalleryModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              maxWidth: "520px",
              width: "100%",
              border: "1px solid #E2E8F0",
              boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
              padding: "28px",
              color: "#0F172A",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0F172A" }}>Upload Photo to Gallery</h3>
              <button
                onClick={() => setShowGalleryModal(false)}
                style={{ background: "transparent", border: "none", color: "#64748B", fontSize: "1.5rem", cursor: "pointer" }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveGallery}>
              <div style={{ marginBottom: "18px", background: "#F8FAFC", padding: "16px", borderRadius: "12px", border: "1.5px dashed #CBD5E1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#059669", marginBottom: "8px" }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i> Photo File *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const res = await handleFileUpload(file, "pawan-traders/gallery");
                      if (res) {
                        setGalleryFormData((prev) => ({
                          ...prev,
                          imageUrl: res.url,
                          cloudinaryPublicId: res.public_id,
                        }));
                      }
                    }
                  }}
                  style={{ color: "#475569", fontSize: "0.85rem" }}
                  required
                />
                {uploading && <p style={{ fontSize: "0.8rem", color: "#D97706", marginTop: "6px" }}>{uploadProgressText}</p>}

                {galleryFormData.imageUrl && (
                  <div style={{ marginTop: "10px", height: "120px", borderRadius: "8px", overflow: "hidden", background: "#E2E8F0" }}>
                    <img src={galleryFormData.imageUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
              </div>

              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Category *</label>
                <select
                  className="form-control"
                  value={galleryFormData.category}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, category: e.target.value })}
                  style={inputStyle}
                >
                  <option value="solar">Solar Installations</option>
                  <option value="batteries">Batteries &amp; Inverters</option>
                  <option value="branches">Showrooms &amp; Branches</option>
                  <option value="installations">UPS &amp; Commercial</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Photo Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 5kW Solar Rooftop Installation"
                  value={galleryFormData.title}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Caption / Description</label>
                <textarea
                  className="form-control"
                  rows="2"
                  placeholder="Brief details of the work or project"
                  value={galleryFormData.caption}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, caption: e.target.value })}
                  style={{ ...inputStyle, height: "auto", padding: "10px 14px" }}
                ></textarea>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", borderTop: "1px solid #E2E8F0", paddingTop: "18px" }}>
                <button
                  type="button"
                  onClick={() => setShowGalleryModal(false)}
                  className="btn btn-outline"
                  style={{ color: "#334155", borderColor: "#CBD5E1" }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-eco">
                  <i className="fa-solid fa-check"></i> Add to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT TEAM MEMBER (ABOUT PAGE) ================= */}
      {showTeamModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              maxWidth: "600px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              border: "1px solid #E2E8F0",
              boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
              padding: "28px",
              color: "#0F172A",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: 0, color: "#0F172A" }}>
                  {teamFormData.id ? "Edit Team Member" : "Add Team Member (About Page)"}
                </h3>
                <small style={{ color: "#64748B" }}>
                  Appears in executive spotlight layout on the About page.
                </small>
              </div>
              <button
                onClick={() => setShowTeamModal(false)}
                style={{ background: "transparent", border: "none", color: "#64748B", fontSize: "1.5rem", cursor: "pointer" }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveTeamMember}>
              <div style={{ marginBottom: "18px", background: "#F8FAFC", padding: "16px", borderRadius: "12px", border: "1.5px dashed #CBD5E1" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#7C3AED", marginBottom: "8px" }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i> Member Photo / Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const res = await handleFileUpload(file, "pawan-traders/team");
                      if (res) {
                        setTeamFormData((prev) => ({
                          ...prev,
                          image: res.url,
                          cloudinaryPublicId: res.public_id,
                        }));
                      }
                    }
                  }}
                  style={{ color: "#475569", fontSize: "0.85rem" }}
                />
                {uploading && <p style={{ fontSize: "0.8rem", color: "#D97706", marginTop: "6px" }}>{uploadProgressText}</p>}

                <div style={{ marginTop: "10px" }}>
                  <label style={{ color: "#64748B", fontSize: "0.78rem" }}>Or Paste Direct Image URL:</label>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://... or /assets/images/..."
                    value={teamFormData.image}
                    onChange={(e) => setTeamFormData({ ...teamFormData, image: e.target.value })}
                    style={{ ...inputStyle, fontSize: "0.85rem", marginTop: "4px" }}
                    required
                  />
                </div>

                {teamFormData.image && (
                  <div style={{ marginTop: "12px", height: "140px", borderRadius: "8px", overflow: "hidden", background: "#E2E8F0", position: "relative" }}>
                    <img src={teamFormData.image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    {teamFormData.quote && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: "8px",
                          left: "8px",
                          right: "8px",
                          background: "rgba(15, 23, 42, 0.85)",
                          color: "#F8FAFC",
                          fontSize: "0.72rem",
                          fontStyle: "italic",
                          padding: "6px 10px",
                          borderRadius: "6px",
                        }}
                      >
                        &ldquo;{teamFormData.quote}&rdquo;
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Er. Sandeep Patel"
                    value={teamFormData.name}
                    onChange={(e) => setTeamFormData({ ...teamFormData, name: e.target.value })}
                    style={inputStyle}
                    required
                  />
                </div>

                <div className="form-group">
                  <label style={labelStyle}>Designation / Role *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Senior Solar Technical Engineer"
                    value={teamFormData.designation}
                    onChange={(e) => setTeamFormData({ ...teamFormData, designation: e.target.value })}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div className="form-group">
                  <label style={labelStyle}>Eyebrow Header Tag (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. MEET OUR SOLAR SPECIALIST"
                    value={teamFormData.eyebrow}
                    onChange={(e) => setTeamFormData({ ...teamFormData, eyebrow: e.target.value })}
                    style={inputStyle}
                  />
                  <small style={{ color: "#64748B", fontSize: "0.72rem" }}>
                    If blank, auto-formats as MEET OUR [DESIGNATION]
                  </small>
                </div>

                <div className="form-group">
                  <label style={labelStyle}>Direct Contact Phone (Optional)</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="e.g. 9935618513"
                    value={teamFormData.phone}
                    onChange={(e) => setTeamFormData({ ...teamFormData, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>Quote Overlay on Photo (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Delivering high-precision solar installations with guaranteed customer satisfaction."
                  value={teamFormData.quote}
                  onChange={(e) => setTeamFormData({ ...teamFormData, quote: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "18px" }}>
                <label style={labelStyle}>Professional Bio / Experience Summary *</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Describe their experience, responsibilities, technical expertise, or service area in Prayagraj & Kaushambi..."
                  value={teamFormData.bio}
                  onChange={(e) => setTeamFormData({ ...teamFormData, bio: e.target.value })}
                  style={{ ...inputStyle, height: "auto", padding: "10px 14px" }}
                  required
                ></textarea>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px", background: "#F8FAFC", padding: "12px 16px", borderRadius: "10px", border: "1px solid #E2E8F0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <label style={{ color: "#334155", fontSize: "0.82rem", fontWeight: 700 }}>Display Order:</label>
                  <input
                    type="number"
                    min="0"
                    style={{ width: "70px", background: "#FFFFFF", border: "1px solid #CBD5E1", color: "#0F172A", padding: "4px 8px", borderRadius: "6px" }}
                    value={teamFormData.order}
                    onChange={(e) => setTeamFormData({ ...teamFormData, order: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.85rem", color: "#334155" }}>
                  <input
                    type="checkbox"
                    checked={teamFormData.active}
                    onChange={(e) => setTeamFormData({ ...teamFormData, active: e.target.checked })}
                  />
                  Active on About Page
                </label>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", borderTop: "1px solid #E2E8F0", paddingTop: "18px" }}>
                <button
                  type="button"
                  onClick={() => setShowTeamModal(false)}
                  className="btn btn-outline"
                  style={{ color: "#334155", borderColor: "#CBD5E1" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-solar"
                  style={{ background: "#7C3AED", borderColor: "#7C3AED" }}
                >
                  <i className="fa-solid fa-check"></i> {teamFormData.id ? "Update Member" : "Save Team Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
