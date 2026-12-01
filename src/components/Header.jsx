"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { INITIAL_DATA } from "@/data/pawanData";

export default function Header({ onOpenEnquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { settings } = INITIAL_DATA;

  // Running Announcement Settings
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [announcementText, setAnnouncementText] = useState(
    settings.announcement ||
      "⚡ Special Festive Offer: Flat 10% Off on Solar Hybrid Inverters & Free Battery Health Checkup at both Branches! Call 9935618513"
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.settings) {
            setShowAnnouncement(data.settings.showAnnouncement !== false);
            if (data.settings.announcementText) {
              setAnnouncementText(data.settings.announcementText);
            }
          }
        }
      } catch (err) {}
    }
    fetchSettings();
  }, []);

  const isProductsActive =
    pathname === "/products" ||
    pathname.startsWith("/products/") ||
    pathname === "/brands" ||
    pathname.startsWith("/brands/") ||
    pathname === "/solar";

  const isContactActive = pathname === "/contact" || pathname === "/branches";

  const navItems = [
    { label: "Home", href: "/", isActive: pathname === "/", icon: "fa-solid fa-house" },
    { label: "About Us", href: "/about", isActive: pathname === "/about", icon: "fa-solid fa-circle-info" },
    { label: "Products", href: "/products", isActive: isProductsActive, icon: "fa-solid fa-boxes-stacked" },
    { label: "Gallery", href: "/gallery", isActive: pathname === "/gallery", icon: "fa-solid fa-images" },
    { label: "Contact Us", href: "/contact", isActive: isContactActive, icon: "fa-solid fa-envelope" },
  ];

  const handleEnquiryClick = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry("");
    } else if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-quick-enquiry"));
    }
  };

  return (
    <>
      {/* Continuous Running Marquee Ticker Banner (Controlled via Admin) */}
      {showAnnouncement && (
        <div
          style={{
            background: "linear-gradient(90deg, #091E42 0%, #0F2D6B 50%, #091E42 100%)",
            color: "#FFFFFF",
            overflow: "hidden",
            whiteSpace: "nowrap",
            borderBottom: "1px solid rgba(245, 158, 11, 0.35)",
            position: "relative",
            zIndex: 1001,
            height: "36px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="marquee-track" style={{ display: "inline-flex", alignItems: "center" }}>
            <div className="marquee-content" style={{ display: "inline-flex", alignItems: "center", gap: "30px", paddingRight: "30px" }}>
              <span style={{ color: "#FDE047", fontWeight: 700, fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-bolt" style={{ color: "#F59E0B" }}></i> {announcementText}
              </span>
              <span style={{ color: "#38BDF8", fontSize: "0.82rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-phone"></i> Puramufti: 9935618513 &bull; Charwa: 9305839018
              </span>
              <span style={{ color: "#FDE047", fontWeight: 700, fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-solar-panel" style={{ color: "#F59E0B" }}></i> PM Surya Ghar Direct Bank Subsidy Assistance Up to ₹78,000
              </span>
              <span style={{ color: "#A7F3D0", fontSize: "0.82rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-certificate"></i> 100% Original Brand Guarantee &bull; Free In-Store Battery Health Testing
              </span>
            </div>
            {/* Duplicate for seamless infinite loop */}
            <div className="marquee-content" aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", gap: "30px", paddingRight: "30px" }}>
              <span style={{ color: "#FDE047", fontWeight: 700, fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-bolt" style={{ color: "#F59E0B" }}></i> {announcementText}
              </span>
              <span style={{ color: "#38BDF8", fontSize: "0.82rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-phone"></i> Puramufti: 9935618513 &bull; Charwa: 9305839018
              </span>
              <span style={{ color: "#FDE047", fontWeight: 700, fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-solar-panel" style={{ color: "#F59E0B" }}></i> PM Surya Ghar Direct Bank Subsidy Assistance Up to ₹78,000
              </span>
              <span style={{ color: "#A7F3D0", fontSize: "0.82rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-certificate"></i> 100% Original Brand Guarantee &bull; Free In-Store Battery Health Testing
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Header - Sticky with Backdrop Blur & Shadow */}
      <header
        className={`site-header ${isScrolled ? "header-scrolled" : ""}`}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: isScrolled ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.98)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: isScrolled ? "1px solid rgba(226, 232, 240, 0.9)" : "1px solid rgba(226, 232, 240, 0.6)",
          boxShadow: isScrolled ? "0 10px 30px -10px rgba(15, 23, 42, 0.08)" : "0 2px 10px rgba(0, 0, 0, 0.03)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: isScrolled ? "68px" : "78px",
            gap: "14px",
            transition: "height 0.3s ease",
          }}
        >
          {/* Logo with Emblem & Brand Name */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              flexShrink: 0,
              padding: "4px 0",
            }}
            title="Pawan Traders - Home"
          >
            <img
              src="/assets/images/logo.png"
              alt="Pawan Traders - Battery & Solar Energy Superstore"
              style={{
                height: isScrolled ? "46px" : "54px",
                width: "auto",
                objectFit: "contain",
                transition: "height 0.3s ease",
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.06))",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: "clamp(1.05rem, 1.4vw, 1.35rem)",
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
                  fontSize: "clamp(0.6rem, 0.72vw, 0.7rem)",
                  fontWeight: 700,
                  color: "#64748B",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Battery &amp; Solar Hub
              </div>
            </div>
            <span className="sr-only">Pawan Traders Battery &amp; Solar Hub</span>
          </Link>

          {/* Desktop Nav - Clean Theme Pill Tabs (No Dropdowns) */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-pill-link ${item.isActive ? "active" : ""}`}
                aria-current={item.isActive ? "page" : undefined}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
            <button
              onClick={handleEnquiryClick}
              className="btn btn-primary btn-sm header-enquiry-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                whiteSpace: "nowrap",
                cursor: "pointer",
                borderRadius: "999px",
                padding: "9px 18px",
                background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
                boxShadow: "0 4px 14px rgba(29, 78, 216, 0.28)",
                fontWeight: 700,
                fontSize: "0.88rem",
                transition: "all 0.2s ease",
              }}
            >
              <i className="fa-solid fa-paper-plane"></i>
              <span className="enquiry-btn-text">Quick Enquiry</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle-btn"
              style={{
                background: "rgba(15, 23, 42, 0.05)",
                border: "1px solid rgba(15, 23, 42, 0.1)",
                fontSize: "1.35rem",
                color: "var(--gray-800)",
                cursor: "pointer",
                padding: "8px 10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
                transition: "all 0.2s ease",
              }}
              aria-label="Toggle Navigation"
            >
              <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              background: "#FFFFFF",
              borderBottom: "1px solid var(--gray-200)",
              padding: "16px 20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              boxShadow: "var(--shadow-xl)",
              maxHeight: "calc(100vh - 72px)",
              overflowY: "auto",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-pill ${item.isActive ? "active" : ""}`}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <i
                    className={item.icon}
                    style={{ color: item.isActive ? "#FFFFFF" : "#2563EB", width: "18px", textAlign: "center" }}
                  ></i>
                  {item.label}
                </span>
                <i
                  className="fa-solid fa-chevron-right"
                  style={{ fontSize: "0.75rem", opacity: item.isActive ? 0.9 : 0.4 }}
                ></i>
              </Link>
            ))}

            <div
              style={{
                marginTop: "12px",
                paddingTop: "16px",
                borderTop: "1px solid var(--gray-200)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleEnquiryClick();
                }}
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", borderRadius: "999px" }}
              >
                <i className="fa-solid fa-paper-plane"></i> Quick Enquiry
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <a
                  href={`tel:+91${settings?.callingNumber || "9935618513"}`}
                  className="btn btn-call btn-sm"
                  style={{ justifyContent: "center", borderRadius: "999px" }}
                >
                  <i className="fa-solid fa-phone"></i> Call Now
                </a>
                <a
                  href={`https://wa.me/91${settings?.whatsAppNumber || "8299362360"}?text=Hello%20Pawan%20Traders`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                  style={{ justifyContent: "center", borderRadius: "999px" }}
                >
                  <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <style jsx>{`
        @keyframes marqueeLoop {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-track {
          display: inline-flex;
          animation: marqueeLoop 28s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}
