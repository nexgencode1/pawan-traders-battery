import { getSiteUrl, getCanonicalUrl } from "@/lib/siteConfig";

export const metadata = {
  title: "Contact Pawan Traders | Pavan Battery Service Prayagraj Kaushambi | Call 9935618513",
  description: "Contact Pawan Traders & Pavan Battery Service for emergency battery delivery, inverter repair & PM Surya Ghar solar site surveys. Main Branch: GT Road Puramufti, Prayagraj (9935618513). Second Branch: Charwa Kaushambi (9305839018). WhatsApp: 8299362360.",
  keywords: [
    "Pavan Battery Service",
    "Pavan Battery Service Prayagraj",
    "Pavan Battery Service Puramufti",
    "Pawan Battery Service",
    "Pavan Battery Service phone number",
    "Contact Pawan Traders Prayagraj",
    "Battery enquiry Prayagraj Allahabad",
    "Emergency battery service Prayagraj",
    "Solar enquiry Kaushambi",
    "Call Pawan Traders 9935618513",
    "Battery dealer phone number Puramufti",
    "Inverter enquiry Prayagraj",
    "Get battery price Prayagraj",
    "Solar quote Kaushambi",
    "WhatsApp battery dealer Prayagraj",
  ],
  openGraph: {
    title: "Contact Pawan Traders | Pavan Battery Service | Prayagraj & Kaushambi",
    description: "Get instant price quotes for batteries, inverters, and rooftop solar. Pavan Battery Service helpline: 9935618513 (Puramufti) & 9305839018 (Charwa). WhatsApp: 8299362360.",
    images: [{ url: "/assets/images/logo.png", width: 400, height: 400, alt: "Pawan Traders - Pavan Battery Service Prayagraj" }],
    type: "website",
    locale: "en_IN",
    siteName: "Pawan Traders (Pavan Battery Service)",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Pawan Traders | Pavan Battery Service | Prayagraj",
    description: "Battery, inverter & solar enquiries. Call 9935618513 (Puramufti) or 9305839018 (Charwa Kaushambi).",
    images: ["/assets/images/logo.png"],
  },
  alternates: { canonical: getCanonicalUrl("/contact") },
};

export default function ContactLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": getCanonicalUrl("/contact"),
        "name": "Contact Pawan Traders & Pavan Battery Service",
        "url": getCanonicalUrl("/contact"),
        "description": "Helpline and contact directory for Pavan Battery Service, battery emergency delivery, and rooftop solar in Prayagraj & Kaushambi.",
        "mainEntity": {
          "@type": "LocalBusiness",
          "name": "Pawan Traders (Pavan Battery Service)",
          "telephone": "+919935618513",
          "email": "pawantraderspuramufti@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "GT Road, Puramufti",
            "addressLocality": "Prayagraj",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "212208",
            "addressCountry": "IN"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": getCanonicalUrl("/") },
          { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": getCanonicalUrl("/contact") }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

