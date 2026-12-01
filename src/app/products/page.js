"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { INITIAL_DATA } from "@/data/pawanData";
import ProductCard from "@/components/ProductCard";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import SolarCalculator from "@/components/SolarCalculator";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialBrand = searchParams.get("brand") || "";
  const initialQuery = searchParams.get("q") || searchParams.get("search") || "";

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [search, setSearch] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { categories, brands, products } = INITIAL_DATA;

  const filteredProducts = useMemo(() => {
    let prods = products.filter((p) => p.published !== false);

    if (category) {
      prods = prods.filter((p) => p.categoryId === category);
    }
    if (brand) {
      prods = prods.filter((p) => p.brandId === brand);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      prods = prods.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.capacityAh.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sortBy === "name-asc") {
      prods.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "capacity") {
      prods.sort((a, b) => (parseInt(b.capacityAh) || 0) - (parseInt(a.capacityAh) || 0));
    }

    return prods;
  }, [products, category, brand, search, sortBy]);

  const solarProducts = useMemo(
    () => products.filter((p) => p.categoryId === "cat-solar" && p.published !== false),
    [products]
  );

  const handleQuickView = (prod) => {
    setSelectedProduct(prod);
    setModalOpen(true);
  };

  const handleClear = () => {
    setCategory("");
    setBrand("");
    setSearch("");
    setSortBy("featured");
  };

  const handleFilterByBrand = (brandId) => {
    setBrand(brandId);
    setCategory("");
    const el = document.getElementById("catalogue");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero Banner */}
      <section
        style={{
          background: "linear-gradient(135deg, #091E42 0%, #1D4ED8 100%)",
          color: "#FFFFFF",
          textAlign: "center",
          padding: "64px 20px 54px",
        }}
      >
        <div className="container">
          <span className="section-badge solar" style={{ margin: "0 auto 14px" }}>
            <i className="fa-solid fa-boxes-stacked"></i> Complete Energy Hub
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.7rem)", fontWeight: 800, marginBottom: "12px", color: "#FFFFFF" }}>
            Products, Brands &amp; Solar Solutions
          </h1>
          <p style={{ fontSize: "1.05rem", maxWidth: "700px", margin: "0 auto 26px", color: "#E2E8F0" }}>
            Explore our complete battery &amp; inverter catalogue, 14+ authorized brands, and PM Surya Ghar rooftop solar EPC solutions.
          </p>

          {/* Quick Section Jump Pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
            <a
              href="#catalogue"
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
              <i className="fa-solid fa-boxes-stacked"></i> Product Catalogue
            </a>
            <a
              href="#brands"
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
              <i className="fa-solid fa-award"></i> Authorized Brands ({brands.length})
            </a>
            <a
              href="#solar"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 18px",
                borderRadius: "999px",
                background: "rgba(245, 158, 11, 0.2)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                color: "#FDE047",
                fontWeight: 700,
                fontSize: "0.88rem",
              }}
            >
              <i className="fa-solid fa-sun"></i> Solar Solutions &amp; Subsidy
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 1. PRODUCT CATALOGUE ==================== */}
      <section id="catalogue" className="section-padding">
        <div className="container">
          {/* Controls Bar */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "var(--radius-lg)",
              padding: "20px",
              border: "1px solid var(--gray-200)",
              boxShadow: "var(--shadow-sm)",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <div style={{ flex: 1, minWidth: "240px" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by model, brand, Ah, or application..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div style={{ minWidth: "200px" }}>
                <select className="form-control" value={brand} onChange={(e) => setBrand(e.target.value)}>
                  <option value="">All Brands ({brands.length})</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ minWidth: "180px" }}>
                <select className="form-control" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured First</option>
                  <option value="name-asc">Name (A to Z)</option>
                  <option value="capacity">Capacity (Ah High to Low)</option>
                </select>
              </div>
            </div>

            {/* Category Chips */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                onClick={() => setCategory("")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  background: !category ? "var(--primary)" : "var(--gray-100)",
                  color: !category ? "#FFFFFF" : "var(--gray-700)",
                }}
              >
                All Products ({products.length})
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                    background: category === c.id ? "var(--primary)" : "var(--gray-100)",
                    color: category === c.id ? "#FFFFFF" : "var(--gray-700)",
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count & Clear */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "#64748B" }}>
              Showing {filteredProducts.length} Models
            </span>
            {(category || brand || search) && (
              <button className="btn btn-outline btn-sm" onClick={handleClear}>
                <i className="fa-solid fa-rotate"></i> Clear Filters
              </button>
            )}
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 20px",
                background: "#FFFFFF",
                borderRadius: "16px",
                border: "1px dashed #CBD5E1",
              }}
            >
              <i className="fa-solid fa-box-open" style={{ fontSize: "3rem", color: "#94A3B8", marginBottom: "16px" }}></i>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>No products match your search</h3>
              <p style={{ color: "#64748B", marginBottom: "20px" }}>Try clearing category or search query.</p>
              <button className="btn btn-primary btn-sm" onClick={handleClear}>
                <i className="fa-solid fa-rotate"></i> Reset All Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={handleQuickView} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==================== 2. AUTHORIZED BRANDS ==================== */}
      <section
        id="brands"
        className="section-padding"
        style={{ background: "#F8FAFC", borderTop: "1px solid var(--gray-200)", borderBottom: "1px solid var(--gray-200)" }}
      >
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 44px" }}>
            <span className="section-badge">
              <i className="fa-solid fa-handshake"></i> Complete Brand Directory
            </span>
            <h2 className="section-title">
              Authorized Battery &amp; <span>Solar Brands</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              We carry India&apos;s foremost energy brands across automotive, lithium, tall tubular inverter, and solar energy lines with 100% genuine manufacturer warranty.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))",
              gap: "24px",
            }}
          >
            {brands.map((b) => {
              const brandProds = products.filter((p) => p.brandId === b.id);
              return (
                <div
                  key={b.id}
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid var(--gray-200)",
                    borderRadius: "var(--radius-lg)",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div style={{ height: "50px", display: "flex", alignItems: "center", marginBottom: "16px" }}>
                    <img src={b.logo} alt={b.name} style={{ maxHeight: "42px", width: "auto" }} />
                  </div>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "4px" }}>{b.name}</h3>
                  <span style={{ fontSize: "0.8rem", color: "var(--solar-hover)", fontWeight: 700, textTransform: "uppercase", marginBottom: "10px" }}>
                    {b.tagline}
                  </span>
                  <p style={{ fontSize: "0.88rem", color: "#64748B", marginBottom: "18px", flexGrow: 1 }}>
                    {b.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      paddingTop: "14px",
                      borderTop: "1px solid var(--gray-100)",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleFilterByBrand(b.id)}
                      style={{
                        background: "var(--primary-bg)",
                        color: "var(--primary)",
                        border: "none",
                        borderRadius: "999px",
                        padding: "6px 12px",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {brandProds.length} Models &bull; Filter
                    </button>
                    <Link href={`/brands/${b.slug}`} className="btn btn-outline btn-sm">
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 3. SOLAR SOLUTIONS & CALCULATOR ==================== */}
      <section id="solar" className="section-padding">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "740px", margin: "0 auto 48px" }}>
            <span className="section-badge solar">
              <i className="fa-solid fa-sun"></i> PM Surya Ghar Yojana
            </span>
            <h2 className="section-title">
              Solar Energy &amp; <span>Rooftop EPC Solutions</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Residential &amp; Commercial Turnkey Solar Plants in Prayagraj &amp; Kaushambi with up to ₹78,000 Direct Bank Subsidy. Authorized dealer of Luminous, Microtek, Smarten, UTL Solar &amp; Vion Lithium Storage.
            </p>
          </div>

          {/* 3 System Types */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "24px",
              marginBottom: "60px",
            }}
          >
            <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-lg)", padding: "32px", border: "1px solid var(--gray-200)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "#EFF6FF", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "18px" }}>
                <i className="fa-solid fa-network-wired"></i>
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "8px" }}>1. On-Grid Solar Systems</h3>
              <p style={{ color: "#64748B", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "16px" }}>
                Connected directly to the electricity grid with Bi-directional Net Meter. Excess power produced in daytime is exported back to DISCOM, reducing electricity bills by up to 90%.
              </p>
              <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "#059669", background: "#ECFDF5", padding: "4px 10px", borderRadius: "999px" }}>
                Eligible for PM Surya Ghar Subsidy (₹30K - ₹78K)
              </span>
            </div>

            <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-lg)", padding: "32px", border: "1px solid var(--gray-200)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "#FEF3C7", color: "var(--solar-hover)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "18px" }}>
                <i className="fa-solid fa-battery-full"></i>
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "8px" }}>2. Off-Grid Solar Systems</h3>
              <p style={{ color: "#64748B", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "16px" }}>
                Complete energy independence with deep-cycle tubular or Vion lithium batteries. Stores daytime solar power to run heavy loads and air conditioners through night outages.
              </p>
              <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "#B45309", background: "#FEF3C7", padding: "4px 10px", borderRadius: "999px" }}>
                Ideal for Rural &amp; Frequent Outage Areas
              </span>
            </div>

            <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-lg)", padding: "32px", border: "1px solid var(--gray-200)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "#EDE9FE", color: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "18px" }}>
                <i className="fa-solid fa-microchip"></i>
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "8px" }}>3. Hybrid Solar Systems</h3>
              <p style={{ color: "#64748B", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "16px" }}>
                The ultimate solution combining grid export benefits with emergency battery backup. Never worry about blackouts while enjoying massive bill reductions.
              </p>
              <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "#6D28D9", background: "#EDE9FE", padding: "4px 10px", borderRadius: "999px" }}>
                Best for Hospitals, Schools &amp; Modern Villas
              </span>
            </div>
          </div>

          {/* Interactive Calculator Section */}
          <div
            style={{
              background: "linear-gradient(135deg, #0F172A, #1E293B)",
              borderRadius: "var(--radius-xl)",
              padding: "clamp(24px, 4vw, 48px)",
              color: "#FFFFFF",
              marginBottom: "60px",
            }}
          >
            <div style={{ maxWidth: "600px", margin: "0 auto" }}>
              <SolarCalculator />
            </div>
          </div>

          {/* Solar Products Grid */}
          <h2 className="section-title" style={{ marginBottom: "24px" }}>
            Recommended <span>Solar Equipment &amp; Packages</span>
          </h2>
          <div className="products-grid">
            {solarProducts.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={handleQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick View / Enquiry Modal */}
      <QuickEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedProduct={selectedProduct}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "80px 20px" }}>Loading catalogue...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
