"use client";

import { useState } from "react";
import { INITIAL_DATA, buildWhatsAppUrl } from "@/data/pawanData";
import BranchMap from "@/components/BranchMap";

export default function ContactPage() {
  const { settings, branches, categories } = INITIAL_DATA;
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    category: "cat-automotive",
    branchId: "branch-prayagraj",
    product: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      alert("Please provide name and 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    const branch = branches.find((b) => b.id === formData.branchId);
    const cat = categories.find((c) => c.id === formData.category);

    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.mobile,
          email: formData.email,
          branch: branch ? branch.name : "Main Branch - Puramufti",
          category: cat ? cat.name : "General Enquiry",
          batteryOrSolarReq: formData.product || "General Query",
          message: formData.message || "Submitted via contact page",
        }),
      });
      setSuccessMessage("Thank you! Your enquiry has been received and saved. Redirecting to WhatsApp...");
    } catch (err) {
      console.warn("Could not save to API:", err);
    }

    const waText = `*NEW WEBSITE ENQUIRY - PAWAN TRADERS*\n\n` +
      `• *Customer Name:* ${formData.name}\n` +
      `• *Mobile:* ${formData.mobile}\n` +
      `• *Email:* ${formData.email || 'N/A'}\n` +
      `• *Category:* ${cat ? cat.name : 'General'}\n` +
      `• *Interested Product:* ${formData.product || 'Not Specified'}\n` +
      `• *Preferred Branch:* ${branch ? branch.name : 'Main Branch'}\n` +
      `• *Message:* ${formData.message || 'Looking for pricing and availability'}`;

    setSubmitted(true);
    setSubmitting(false);
    setTimeout(() => {
      window.open(buildWhatsAppUrl(waText), "_blank");
      setSubmitted(false);
    }, 1200);
  };

  return (
    <div>
      <section style={{
        background: "linear-gradient(135deg, #091E42 0%, #1D4ED8 100%)",
        color: "#FFFFFF",
        textAlign: "center",
        padding: "70px 20px 60px"
      }}>
        <div className="container">
          <span className="section-badge solar" style={{ margin: "0 auto 14px" }}>
            <i className="fa-solid fa-envelope"></i> Reach Out
          </span>
          <h1 style={{ fontSize: "2.6rem", fontWeight: 800, marginBottom: "12px", color: "#FFFFFF" }}>
            Contact Pawan Traders
          </h1>
          <p style={{ fontSize: "1.05rem", maxWidth: "680px", margin: "0 auto 22px", color: "#E2E8F0" }}>
            We are available 7 days a week for battery emergency delivery, solar site surveys, and wholesale inquiries.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
            <a
              href="#enquiry-form"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 18px",
                borderRadius: "999px",
                background: "#FFFFFF",
                color: "#1D4ED8",
                fontWeight: 700,
                fontSize: "0.88rem",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              }}
            >
              <i className="fa-solid fa-paper-plane"></i> Quick Enquiry Form
            </a>
            <a
              href="#branches"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 18px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "0.88rem",
              }}
            >
              <i className="fa-solid fa-map-location-dot"></i> Our Branches &amp; Map
            </a>
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="section-padding">
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            marginBottom: "20px"
          }}>
            {/* Online Form (Primary Top Focus) */}
            <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-xl)", border: "1px solid var(--gray-200)", padding: "clamp(22px, 3vw, 36px)", boxShadow: "var(--shadow-sm)" }}>
              <span className="section-badge solar"><i className="fa-solid fa-paper-plane"></i> Quick Enquiry</span>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "20px" }}>Send Us a Message</h3>
              {successMessage && (
                <div style={{
                  background: "#ECFDF5",
                  color: "#065F46",
                  border: "1px solid #A7F3D0",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  marginBottom: "16px"
                }}>
                  <i className="fa-solid fa-circle-check"></i> {successMessage}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "14px" }}>
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="10-digit number"
                      pattern="[0-9]{10}"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "14px" }}>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      className="form-control"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Preferred Branch</label>
                    <select
                      className="form-control"
                      value={formData.branchId}
                      onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                    >
                      {branches.map((b) => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: "14px" }}>
                  <label>Product or Vehicle Model</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Amaron 65Ah, 150Ah Tall Tubular, 3kW Solar"
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: "20px" }}>
                  <label>Message / Old Battery Scrap Details</label>
                  <textarea
                    className="form-control"
                    style={{ height: "84px", resize: "none" }}
                    placeholder="Tell us if you need old battery exchange, same-day delivery, or solar survey..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: "100%", height: "50px" }}>
                  <i className="fa-solid fa-paper-plane"></i> {submitted ? "Opening WhatsApp..." : submitting ? "Submitting..." : "Send Message on WhatsApp"}
                </button>
              </form>
            </div>

            {/* Direct Directory */}
            <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-xl)", border: "1px solid var(--gray-200)", padding: "clamp(22px, 3vw, 36px)", boxShadow: "var(--shadow-sm)" }}>
              <span className="section-badge"><i className="fa-solid fa-phone"></i> Contact Directory</span>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "20px" }}>Get in Touch Directly</h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ padding: "14px 16px", borderRadius: "12px", background: "#F8FAFC", border: "1px solid var(--gray-200)" }}>
                  <strong style={{ color: "#64748B", fontSize: "0.78rem", textTransform: "uppercase" }}>Calling Helpline</strong>
                  <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--primary)", marginTop: "2px" }}>
                    <a href={`tel:+91${settings.callingNumber}`}>+91 {settings.callingNumber}</a>
                  </div>
                  <small style={{ color: "#64748B" }}>Director: {settings.director}</small>
                </div>

                <div style={{ padding: "14px 16px", borderRadius: "12px", background: "#FFFBEB", border: "1px solid #FDE68A" }}>
                  <strong style={{ color: "#92400E", fontSize: "0.78rem", textTransform: "uppercase" }}>Manager Direct Contact</strong>
                  <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--solar-hover)", marginTop: "2px" }}>
                    <a href={`tel:+91${settings.managerContact}`}>+91 {settings.managerContact}</a>
                  </div>
                  <small style={{ color: "#78350F" }}>Manager: {settings.manager}</small>
                </div>

                <div style={{ padding: "14px 16px", borderRadius: "12px", background: "#ECFDF5", border: "1px solid #A7F3D0" }}>
                  <strong style={{ color: "#065F46", fontSize: "0.78rem", textTransform: "uppercase" }}>WhatsApp Support</strong>
                  <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#059669", marginTop: "2px" }}>
                    <a href={`https://wa.me/91${settings.whatsAppNumber}`} target="_blank" rel="noopener noreferrer">
                      +91 {settings.whatsAppNumber}
                    </a>
                  </div>
                  <small style={{ color: "#047857" }}>Instant Quote &amp; Battery Advice</small>
                </div>

                <div style={{ padding: "14px 16px", borderRadius: "12px", background: "#F8FAFC", border: "1px solid var(--gray-200)" }}>
                  <strong style={{ color: "#64748B", fontSize: "0.78rem", textTransform: "uppercase" }}>Official Email</strong>
                  <div style={{ fontSize: "0.98rem", fontWeight: 700, color: "var(--gray-900)", marginTop: "2px", wordBreak: "break-word" }}>
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Section Integrated into Contact Page */}
      <section id="branches" className="section-padding" style={{ paddingTop: "40px", paddingBottom: "70px", background: "#F8FAFC", borderTop: "1px solid var(--gray-200)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="section-badge solar" style={{ margin: "0 auto 12px" }}>
              <i className="fa-solid fa-store"></i> Direct Showrooms
            </span>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 800, color: "#0F172A", marginBottom: "10px" }}>
              Our Branch Locations &amp; Showrooms
            </h2>
            <p style={{ fontSize: "1rem", color: "#64748B", maxWidth: "650px", margin: "0 auto" }}>
              Visit our physical battery &amp; solar stores in Puramufti (Prayagraj) and Charwa Town (Kaushambi) for fast battery health testing, exchange, inverter diagnosis, and direct purchases.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
            {branches.map((b) => (
              <div key={b.id} style={{
                background: "#FFFFFF",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--gray-200)",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                display: "flex",
                flexDirection: "column"
              }}>
                <div style={{ background: "linear-gradient(135deg, #0F2D6B, #1D4ED8)", color: "#FFFFFF", padding: "24px" }}>
                  <span style={{
                    display: "inline-block",
                    background: "rgba(255,255,255,0.15)",
                    padding: "4px 12px",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: "#FDE047",
                    marginBottom: "8px"
                  }}>
                    {b.isMain ? "★ MAIN HEAD BRANCH" : "★ AUTHORIZED BRANCH"}
                  </span>
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#FFFFFF" }}>{b.name}</h3>
                </div>

                <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px", flexGrow: 1 }}>
                  <div>
                    <strong style={{ display: "block", fontSize: "0.8rem", color: "#64748B", textTransform: "uppercase" }}>Address</strong>
                    <div style={{ fontSize: "0.95rem", color: "var(--gray-800)" }}>{b.address}</div>
                    <small style={{ color: "#64748B" }}>Landmark: {b.landmark}</small>
                  </div>

                  <div>
                    <strong style={{ display: "block", fontSize: "0.8rem", color: "#64748B", textTransform: "uppercase" }}>Direct Calling</strong>
                    <a href={`tel:+91${b.phone}`} style={{ color: "var(--primary)", fontWeight: 700, fontSize: "1.1rem" }}>
                      +91 {b.phone}
                    </a>
                  </div>

                  <div>
                    <strong style={{ display: "block", fontSize: "0.8rem", color: "#64748B", textTransform: "uppercase" }}>Working Hours</strong>
                    <div style={{ fontSize: "0.9rem", color: "var(--gray-700)" }}>{b.hours}</div>
                  </div>

                  <BranchMap branch={b} />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "10px" }}>
                    <a href={`tel:+91${b.phone}`} className="btn btn-call btn-sm">
                      <i className="fa-solid fa-phone"></i> Call Branch
                    </a>
                    <a href={b.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <i className="fa-solid fa-diamond-turn-right"></i> Directions
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

