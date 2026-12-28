import { call, email, map } from "../components/business";

export const origin = "https://gaytrilogistics.com";
const name = "Gaytri Logistics";
const image = origin + "/heroes/home.webp";

const topics = {
  "/": ["C&F agent in Hisar", "carrying and forwarding in Haryana", "dealer distribution"],
  "/about": ["Gaytri Logistics Hisar", "ISO 9001:2015 C&F agency"],
  "/services": ["logistics services in Hisar", "warehousing and distribution in Haryana"],
  "/our-clients": ["Gaytri Logistics clients", "seed and paint distribution"],
  "/why-us": ["C&F partner in Haryana", "dealer dispatch planning"],
  "/contact": ["Gaytri Logistics contact", "Hisar logistics office"],
  "/get-a-quote": ["C&F quote in Hisar", "warehousing and distribution enquiry"],
};

export function pageMetadata(path, title, description, keywords = topics[path], banner) {
  const hero = banner || (["/services", "/about", "/why-us"].includes(path) ? path.slice(1) : "home");
  const preview = origin + "/heroes/" + hero + ".webp";
  const url = origin + path;
  return {
    title,
    description,
    keywords: [name, ...keywords],
    publisher: name,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: name,
      locale: "en_IN",
      url,
      title,
      description,
      images: [{ url: preview, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}

export const business = {
  "@type": "LocalBusiness",
  "@id": origin + "/#business",
  name,
  url: origin + "/",
  logo: origin + "/logo.jpeg",
  image,
  telephone: call.slice(4),
  email,
  hasMap: map,
  geo: { "@type": "GeoCoordinates", latitude: 29.2056914, longitude: 75.682911 },
  address: {
    "@type": "PostalAddress",
    streetAddress: "K.P. Complex, 4th Mile Stone, Behind Jio Petrol Pump, Sirsa Road",
    addressLocality: "Hisar",
    addressRegion: "Haryana",
    postalCode: "125001",
    addressCountry: "IN",
  },
  areaServed: "India",
};

export function StructuredData({ data }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": data,
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
