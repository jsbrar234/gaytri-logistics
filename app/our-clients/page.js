import { pageMetadata } from "../seo";
import { TestimonialGrid } from "../../components/Testimonials";
import { testimonialDrafts } from "../../components/testimonialDrafts";
import Link from "next/link";
import { ArrowRight, ChevronDown, Warehouse, PackageCheck, Truck } from "lucide-react";
import Clients from "../../components/Clients";
import styles from "./clients.module.css";

const stages = [
  {
    icon: Warehouse,
    title: "Stock receipt",
    text: "We check incoming quantities against your paperwork and record what goes into storage.",
    href: "/services/warehousing",
  },
  {
    icon: PackageCheck,
    title: "Dealer orders",
    text: "Once you release an order, we pick the requested quantities and check the packed goods against the order.",
    href: "/services/order-fulfilment",
  },
  {
    icon: Truck,
    title: "Dispatch",
    text: "We group consignments by destination and arrange pickup around each dealer’s receiving hours.",
    href: "/services/distribution-dispatch",
  },
];

const questions = [
  [
    "What should I share for a C&F proposal?",
    "Send a product list, typical monthly stock levels, order volumes and dealer locations. If demand varies by season, include an estimate for your busiest month.",
  ],
  [
    "What if a dealer changes an order?",
    "Contact us with the order reference and the revised quantities or delivery details. We’ll check whether the goods have left the warehouse and confirm what can still be changed.",
  ],
  [
    "Can we start with a small group of dealers?",
    "Share the locations, expected order volumes and receiving hours for your first group. We can plan the initial dispatches and discuss when to add more dealers.",
  ],
  [
    "How should we plan for peak season?",
    "Tell us when demand usually rises, which products sell fastest and how much extra stock you expect. We’ll review storage space and pickup schedules with you before the rush.",
  ],
  [
    "What does your ISO certification cover?",
    "Our ISO 9001:2015 certificate covers the quality management system for transport and carrying and forwarding services at our Hisar location.",
  ],
];

export const metadata = pageMetadata(
  "/our-clients",
  "Our Clients | Gaytri Logistics",
  "Meet the seed, biotech and paint companies we work with at Gaytri Logistics in Hisar.",
);

export default function OurClients() {
  return (
    <>
      <Clients standalone />
      {process.env.NODE_ENV === "development" && (
        <TestimonialGrid samples={testimonialDrafts} />
      )}
      <section className="wrap section">
        <div className="eyebrow">Client services</div>
        <h2>From stock receipt to dealer dispatch</h2>
        <div className={styles.stages}>
          {stages.map(({ icon: Icon, title, text, href }) => (
            <div key={href}>
              <Icon size={36} aria-hidden="true" />
              <h3>
                <Link href={href}>{title} <ArrowRight size={20} aria-hidden="true" /></Link>
              </h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.faq}>
        <div className="wrap section split">
          <div>
            <div className="eyebrow">Common questions</div>
            <h2>Working with Gaytri Logistics</h2>
            <Link href="/about#certification">
              View our ISO 9001:2015 certificate <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question} <ChevronDown size={20} aria-hidden="true" /></summary>
                <div className="answer"><p>{answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="home-cta">
        <div className="wrap">
          <h2>Planning dealer distribution from Hisar?</h2>
          <p>Tell us about your products, stock volumes and dispatch schedule.</p>
          <div className="actions">
            <Link className="button" href="/get-a-quote">
              Discuss a C&amp;F partnership <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
