import { getSiteUrl, getCanonicalUrl } from "@/lib/siteConfig";

export const metadata = {
  title: "Battery, Inverter & Solar Products | Pavan Battery Service Prayagraj | Best Price",
  description: "Shop Pawan Traders & Pavan Battery Service complete product catalogue: Amaron & Exide car batteries, Luminous & Microtek tubular inverter batteries, Vion lithium batteries, rooftop solar panels & systems. Best price with old battery exchange. Prayagraj, Allahabad, Kaushambi. Call 9935618513.",
  keywords: [
    "Pavan Battery Service",
    "Pavan Battery Shop Prayagraj",
    "Pavan Battery Dealer Allahabad",
    "Buy battery online Prayagraj",
    "Exide battery price Allahabad",
    "Amaron battery price Prayagraj",
    "Luminous tubular battery price Kaushambi",
    "Vion lithium battery price UP",
    "Inverter battery shop Puramufti",
    "Car battery shop Prayagraj",
    "Solar panel price Prayagraj",
    "Best battery price Allahabad",
    "Battery exchange offer Prayagraj",
    "Wholesale battery dealer Prayagraj",
  ],
  openGraph: {
    title: "Battery, Inverter & Solar Products | Pavan Battery Service Prayagraj",
    description: "Full product catalogue: car batteries, tubular inverter batteries, lithium batteries, solar systems. Old battery exchange accepted. Prayagraj & Kaushambi. Call 9935618513.",
    images: [{ url: "/assets/images/categories/automotive.svg", width: 1200, height: 630, alt: "Battery Products Catalogue - Pavan Battery Service Prayagraj" }],
    type: "website",
    locale: "en_IN",
    siteName: "Pawan Traders (Pavan Battery Service)",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products Catalogue | Pavan Battery Service Prayagraj",
    description: "Amaron, Exide, Luminous, Microtek, Vion Lithium batteries & solar at best prices. Old battery exchange. 9935618513.",
    images: ["/assets/images/categories/automotive.svg"],
  },
  alternates: { canonical: getCanonicalUrl("/products") },
};

export default function ProductsLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": getCanonicalUrl("/products"),
        "name": "Battery, Inverter & Solar Products - Pavan Battery Service",
        "url": getCanonicalUrl("/products"),
        "description": "Full multi-brand battery and inverter catalogue at Pawan Traders (Pavan Battery Service) Prayagraj.",
        "provider": {
          "@type": "LocalBusiness",
          "name": "Pawan Traders (Pavan Battery Service)",
          "telephone": "+919935618513"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": getCanonicalUrl("/") },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": getCanonicalUrl("/products") }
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

