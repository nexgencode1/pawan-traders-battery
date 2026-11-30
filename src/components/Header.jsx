"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { INITIAL_DATA } from "@/data/pawanData";

export default function Header({ onOpenEnquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [mobileContactOpen, setMobileContactOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { settings } = INITIAL_DATA;

  // Running Announcement Settings
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [announcementText, setAnnouncementText] = useState(
    settings.announcement || "⚡ Special Festive Offer: Flat 10% Off on Solar Hybrid Inverters & Free Battery Health Checkup at both Branches! Call 9935618513"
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

  const productSubItems = [
    {
      label: "Product Catalogue",
      href: "/products",
      desc: "Full range of batteries, inverters & solar",
      icon: "fa-solid fa-boxes-stacked",
      iconBg: "#EFF6FF",
      iconColor: "#2563EB",
    },
    {
      label: "Brands",
      href: "/brands",
      desc: "Amaron, Exide, Luminous, Microtek & more",
      icon: "fa-solid fa-award",
      iconBg: "#ECFDF5",
      iconColor: "#059669",
    },
    {
      label: "Solar Solutions",
      href: "/solar",
      desc: "Rooftop solar, subsidy & calculators",
      icon: "fa-solid fa-sun",
      iconBg: "#FFFBEB",
      iconColor: "#D97706",
    },
  ];

  const contactSubItems = [
    {
      label: "Contact & Helpline",
      href: "/contact",
      desc: "Helpline, WhatsApp & online enquiry form",
      icon: "fa-solid fa-envelope",
      iconBg: "#EFF6FF",
      iconColor: "#2563EB",
    },
    {
      label: "Our Branches",
      href: "/contact#branches",
      desc: "Puramufti & Charwa showrooms & maps",
      icon: "fa-solid fa-store",
      iconBg: "#FEF2F2",
      iconColor: "#DC2626",
    },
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
            {/* SEO and Screen Reader Text */}
            <span className="sr-only">Pawan Traders Battery &amp; Solar Hub</span>
          </Link>

          {/* Desktop Nav - Refined Modern Pill Style with Smooth Hover */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(6px, 1vw, 14px)",
              flexWrap: "nowrap",
            }}
            className="desktop-nav"
          >
            {/* 1. Home */}
            <Link
              href="/"
              className={`nav-link-item ${pathname === "/" ? "active" : ""}`}
            >
              <span>Home</span>
              {pathname === "/" && <span className="active-indicator" />}
            </Link>

            {/* 2. About Us */}
            <Link
              href="/about"
              className={`nav-link-item ${pathname === "/about" ? "active" : ""}`}
            >
              <span>About Us</span>
              {pathname === "/about" && <span className="active-indicator" />}
            </Link>

            {/* 3. Products (Dropdown merging Product Catalogue, Brands, Solar Solutions) */}
            <div className="nav-dropdown">
              <Link
                href="/products"
                className={`nav-link-item nav-dropdown-trigger ${isProductsActive ? "active" : ""}`}
              >
                <span>Products</span>
                <i className="fa-solid fa-chevron-down nav-chevron"></i>
                {isProductsActive && <span className="active-indicator" />}
              </Link>

              <div className="nav-dropdown-menu-wrapper">
                <div className="nav-dropdown-menu">
                  {productSubItems.map((sub) => {
                    const isSubActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`nav-sub-item ${isSubActive ? "sub-active" : ""}`}
                      >
                        <div
                          className="nav-sub-icon"
                          style={{ background: sub.iconBg, color: sub.iconColor }}
                        >
                          <i className={sub.icon} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <span className="nav-sub-label">{sub.label}</span>
                          <span className="nav-sub-desc">{sub.desc}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Gallery */}
            <Link
              href="/gallery"
              className={`nav-link-item ${pathname === "/gallery" ? "active" : ""}`}
            >
              <span>Gallery</span>
              {pathname === "/gallery" && <span className="active-indicator" />}
            </Link>

            {/* 5. Contact Us (With Our Branches merged into it) */}
            <div className="nav-dropdown">
              <Link
                href="/contact"
                className={`nav-link-item nav-dropdown-trigger ${isContactActive ? "active" : ""}`}
              >
                <span>Contact Us</span>
                <i className="fa-solid fa-chevron-down nav-chevron"></i>
                {isContactActive && <span className="active-indicator" />}
              </Link>

              <div className="nav-dropdown-menu-wrapper">
                <div className="nav-dropdown-menu">
                  {contactSubItems.map((sub) => {
                    const isSubActive =
                      sub.href === "/contact"
                        ? pathname === "/contact"
                        : pathname === "/branches";
                    return (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className={`nav-sub-item ${isSubActive ? "sub-active" : ""}`}
                      >
                        <div
                          className="nav-sub-icon"
                          style={{ background: sub.iconBg, color: sub.iconColor }}
                        >
                          <i className={sub.icon} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <span className="nav-sub-label">{sub.label}</span>
                          <span className="nav-sub-desc">{sub.desc}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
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
            {/* Home */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`mobile-nav-link ${pathname === "/" ? "mobile-active" : ""}`}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <i className="fa-solid fa-house" style={{ color: "#2563EB" }}></i>
                Home
              </span>
              <i className="fa-solid fa-chevron-right" style={{ fontSize: "0.75rem", opacity: 0.4 }}></i>
            </Link>

            {/* About Us */}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`mobile-nav-link ${pathname === "/about" ? "mobile-active" : ""}`}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <i className="fa-solid fa-circle-info" style={{ color: "#0284C7" }}></i>
                About Us
              </span>
              <i className="fa-solid fa-chevron-right" style={{ fontSize: "0.75rem", opacity: 0.4 }}></i>
            </Link>

            {/* Products Accordion */}
            <div className="mobile-accordion">
              <div
                className={`mobile-accordion-header ${isProductsActive ? "mobile-active" : ""}`}
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: "#2563EB" }}></i>
                  Products
                </span>
                <i
                  className={`fa-solid ${mobileProductsOpen ? "fa-chevron-up" : "fa-chevron-down"}`}
                  style={{ fontSize: "0.8rem", opacity: 0.6 }}
                ></i>
              </div>

              {mobileProductsOpen && (
                <div className="mobile-accordion-body">
                  {productSubItems.map((sub) => {
                    const isActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`mobile-sub-link ${isActive ? "active-sub" : ""}`}
                      >
                        <i className={sub.icon} style={{ color: sub.iconColor, width: "18px" }}></i>
                        <div>
                          <div style={{ fontWeight: 650, fontSize: "0.92rem", color: isActive ? "#1D4ED8" : "#1E293B" }}>
                            {sub.label}
                          </div>
                          <div style={{ fontSize: "0.76rem", color: "#64748B" }}>{sub.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Gallery */}
            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className={`mobile-nav-link ${pathname === "/gallery" ? "mobile-active" : ""}`}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <i className="fa-solid fa-images" style={{ color: "#7C3AED" }}></i>
                Gallery
              </span>
              <i className="fa-solid fa-chevron-right" style={{ fontSize: "0.75rem", opacity: 0.4 }}></i>
            </Link>

            {/* Contact Us Accordion */}
            <div className="mobile-accordion">
              <div
                className={`mobile-accordion-header ${isContactActive ? "mobile-active" : ""}`}
                onClick={() => setMobileContactOpen(!mobileContactOpen)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <i className="fa-solid fa-envelope" style={{ color: "#059669" }}></i>
                  Contact Us
                </span>
                <i
                  className={`fa-solid ${mobileContactOpen ? "fa-chevron-up" : "fa-chevron-down"}`}
                  style={{ fontSize: "0.8rem", opacity: 0.6 }}
                ></i>
              </div>

              {mobileContactOpen && (
                <div className="mobile-accordion-body">
                  {contactSubItems.map((sub) => {
                    const isActive = sub.href === "/contact" ? pathname === "/contact" : pathname === "/branches";
                    return (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`mobile-sub-link ${isActive ? "active-sub" : ""}`}
                      >
                        <i className={sub.icon} style={{ color: sub.iconColor, width: "18px" }}></i>
                        <div>
                          <div style={{ fontWeight: 650, fontSize: "0.92rem", color: isActive ? "#1D4ED8" : "#1E293B" }}>
                            {sub.label}
                          </div>
                          <div style={{ fontSize: "0.76rem", color: "#64748B" }}>{sub.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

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
        .nav-link-item {
          font-size: clamp(0.85rem, 0.95vw, 0.98rem);
          font-weight: 600;
          color: #334155;
          padding: 8px 12px;
          border-radius: 10px;
          white-space: nowrap;
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          cursor: pointer;
        }
        .nav-link-item.active {
          font-weight: 750;
          color: #1D4ED8;
          background: rgba(29, 78, 216, 0.08);
        }
        .nav-link-item:hover {
          color: #1D4ED8 !important;
          background: rgba(29, 78, 216, 0.05) !important;
        }
        .active-indicator {
          position: absolute;
          bottom: 2px;
          left: 12px;
          right: 12px;
          height: 2.5px;
          background: linear-gradient(90deg, #1D4ED8, #3B82F6);
          border-radius: 2px;
        }
        .nav-dropdown {
          position: relative;
          display: inline-flex;
          align-items: center;
        }
        .nav-chevron {
          font-size: 0.68rem;
          opacity: 0.6;
          transition: transform 0.2s ease;
        }
        .nav-dropdown:hover .nav-chevron {
          transform: rotate(180deg);
          opacity: 1;
        }
        .nav-dropdown-menu-wrapper {
          position: absolute;
          top: 100%;
          left: 0;
          padding-top: 10px;
          min-width: 320px;
          z-index: 1050;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px);
          transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
        }
        .nav-dropdown:hover .nav-dropdown-menu-wrapper,
        .nav-dropdown:focus-within .nav-dropdown-menu-wrapper {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          pointer-events: auto;
        }
        .nav-dropdown-menu {
          background: #FFFFFF;
          border: 1px solid rgba(226, 232, 240, 0.95);
          border-radius: 14px;
          box-shadow: 0 16px 36px -6px rgba(15, 23, 42, 0.14), 0 6px 14px -4px rgba(15, 23, 42, 0.06);
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nav-sub-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.18s ease;
        }
        .nav-sub-item:hover {
          background: rgba(29, 78, 216, 0.06);
          transform: translateX(3px);
        }
        .nav-sub-item.sub-active {
          background: rgba(29, 78, 216, 0.08);
        }
        .nav-sub-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.95rem;
          flex-shrink: 0;
        }
        .nav-sub-label {
          font-weight: 700;
          font-size: 0.88rem;
          color: #0F172A;
          line-height: 1.25;
        }
        .nav-sub-desc {
          font-size: 0.74rem;
          color: #64748B;
          line-height: 1.3;
          margin-top: 2px;
        }
        .mobile-nav-link {
          font-size: 1rem;
          font-weight: 600;
          color: var(--gray-800);
          padding: 11px 14px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link.mobile-active {
          color: #1D4ED8;
          background: rgba(29, 78, 216, 0.08);
          font-weight: 750;
        }
        .mobile-accordion {
          border-radius: 10px;
          overflow: hidden;
        }
        .mobile-accordion-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 14px;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          color: var(--gray-800);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .mobile-accordion-header.mobile-active {
          color: #1D4ED8;
          font-weight: 750;
          background: rgba(29, 78, 216, 0.06);
        }
        .mobile-accordion-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 6px 6px 6px 14px;
          background: rgba(248, 250, 252, 0.7);
          border-radius: 10px;
          margin-top: 4px;
        }
        .mobile-sub-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 12px;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.18s ease;
        }
        .mobile-sub-link:hover,
        .mobile-sub-link.active-sub {
          background: rgba(29, 78, 216, 0.08);
        }
        .header-enquiry-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(29, 78, 216, 0.35) !important;
        }
        @media (max-width: 1080px) {
          .desktop-nav {
            display: none !important;
          }
        }
        @media (min-width: 1081px) {
          .mobile-toggle-btn {
            display: none !important;
          }
        }
        @media (max-width: 520px) {
          .enquiry-btn-text {
            display: none;
          }
          .header-enquiry-btn {
            padding: 8px 12px !important;
          }
        }
      `}</style>
    </>
  );
}
