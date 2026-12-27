import { business, origin, pageMetadata, StructuredData } from "./seo";
import { testimonialDrafts } from "../components/testimonialDrafts";
import { CertificationBadge } from "../components/Certification";
import Testimonials from "../components/Testimonials";
import Clients from "../components/Clients";
import WhyUs from "../components/WhyUs";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { call } from "../components/business";
import { ServiceCards } from "../components/Services";

export const metadata = pageMetadata(
  "/",
  "C&F Agent in Hisar, Haryana | Gaytri Logistics",
  "Gaytri Logistics provides carrying and forwarding services in Hisar, Haryana, from warehousing and inventory management to dealer dispatch across India.",
);

export default function Home() {
  return (
    <>
      <StructuredData data={[
        business,
        {
          "@type": "WebSite",
          name: business.name,
          url: origin + "/",
          publisher: { "@id": business["@id"] },
        },
      ]} />
      <section className="hero">
        <Image
          src="/heroes/home.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 650px) 160vw, 100vw"
          unoptimized
        />
        <div className="wrap">
          <div className="eyebrow">Gaytri Logistics</div>
          <h1>
            Carrying &amp;
            <br />
            <span>Forwarding</span>
          </h1>
          <p>
            Your C&amp;F agent in Hisar, Haryana, for warehousing, order
            fulfilment and dealer distribution across India.
          </p>
          <div className="actions">
            <Link className="button" href="/services">
              Explore Services <ArrowRight />
            </Link>
            <a className="button outline" href={call}>
              <Phone /> Call Us
            </a>
          </div>
        </div>
      </section>
      <section id="about" aria-labelledby="about-title">
        <div className="wrap split section">
          <Image
            src="/warehouse.webp"
            width={1448}
            height={1086}
            sizes="(max-width: 860px) 91vw, 42vw"
            alt="Warehouse worker checking stock in a pallet aisle"
          />
          <div>
            <div className="eyebrow">About us</div>
            <h2 id="about-title">Gaytri Logistics</h2>
            <p>
              Based in Hisar, Haryana, Gaytri Logistics helps businesses get
              goods from their suppliers to distributors and retailers across
              India.
            </p>
            <p>
              As your <Link href="/services/carrying-forwarding">carrying and forwarding agent</Link>, we receive and check
              incoming stock, store it until you need it, and prepare each order
              for dispatch.
            </p>
            <CertificationBadge />
            <Link className="button" href="/about">
              More About Us <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section id="services" className="wrap section">
        <div className="eyebrow">What we do</div>
        <h2>Our C&amp;F Services in Hisar</h2>
        <ServiceCards />
      </section>
      <section className="wrap section pickup-gallery" aria-label="Pickup truck photos">
        <div>
          {[
            ["front", "Front of the Gaytri Logistics pickup"],
            ["right", "Right side of the pickup with its enclosed cargo box"],
            ["left", "Gaytri Logistics logo on the left side of the truck"],
            ["rear", "Yellow rear cargo doors with locking bars"],
          ].map(([view, alt]) => (
            <Image
              key={view}
              className={view}
              src={`/pickup-${view}.jpeg`}
              width={1200}
              height={1600}
              alt={alt}
            />
          ))}
        </div>
      </section>
      <section
        id="get-started"
        className="home-cta"
        aria-labelledby="cta-title"
      >
        <div className="wrap">
          <h2 id="cta-title">Looking for a C&amp;F partner?</h2>
          <p>
            Tell us about your products, monthly volumes and dealer network.
            We’ll discuss how to manage your ongoing distribution from Hisar.
          </p>
          <div className="actions">
            <Link className="button" href="/get-a-quote">
              C&amp;F Enquiry <ArrowRight />
            </Link>
            <a className="button outline" href={call}>
              <Phone /> Call Us
            </a>
          </div>
        </div>
      </section>
      <WhyUs />
      <Clients />
      {process.env.NODE_ENV === "development" && (
        <Testimonials samples={testimonialDrafts} />
      )}
    </>
  );
}
