import { pageMetadata } from "../seo";
import { Certification } from "../../components/Certification";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Factory,
  MapPin,
  MoveUpRight,
  Network,
  Store,
} from "lucide-react";
import { Banner } from "../../components/Services";
import { address, map } from "../../components/business";
import styles from "./about.module.css";

export const metadata = pageMetadata(
  "/about",
  "About Gaytri Logistics | C&F Agency in Hisar",
  "Meet Gaytri Logistics, a carrying and forwarding agency in Hisar, Haryana. Learn how we manage stock, prepare orders and coordinate road transport across India.",
);

const partners = [
  [
    Factory,
    "Manufacturers",
    "Send stock in bulk and release it in smaller consignments as orders come in from your distributors.",
  ],
  [
    Network,
    "Distributors",
    "Keep track of available stock and plan replenishment for dealers in different towns from one location.",
  ],
  [
    Store,
    "Retailers",
    "Coordinate order quantities and delivery times around the space and receiving hours at each store.",
  ],
];

const stages = [
  [
    "Receiving your goods",
    "We count incoming packages against the supplier’s paperwork and flag any differences before putting stock away.",
  ],
  [
    "Organising stock",
    "We group goods by product and record the quantities on hand. When you receive a new order, you can check what’s available to send.",
  ],
  [
    "Preparing each order",
    "We pick and pack the requested items, then check the quantities and destination against the order and dispatch documents.",
  ],
  [
    "Coordinating dispatch",
    "We group consignments by route, arrange a vehicle for the load and confirm the receiving contact and delivery window.",
  ],
];

const questions = [
  [
    "What if my goods need special handling?",
    "Tell us about packaging, stacking limits, temperature requirements and any loading equipment you need before sending stock. We’ll confirm whether we can meet those requirements for your shipment.",
  ],
  [
    "How do I change an order before dispatch?",
    "Send the order reference and revised quantities or delivery details as soon as possible. We’ll check whether loading has started and confirm which changes are still possible.",
  ],
  [
    "What should I include in a storage enquiry?",
    "Share the number and dimensions of your cartons or pallets, expected arrival date and storage duration. If you plan regular dispatches, include the approximate number of orders each week.",
  ],
  [
    "How can I check a past dispatch?",
    "Contact us with the invoice or dispatch reference, destination and date. These details help us match the order to its packing list and dispatch record.",
  ],
  [
    "Where do you manage stock and dispatches?",
    "Our team works from Hisar, Haryana. Share your dealer locations and delivery schedule so we can review the routes you need.",
  ],
];

export default function About() {
  return (
    <>
      <Banner image="about" title="About Us">
        We’re a Hisar-based carrying and forwarding agency managing ongoing
        distribution for businesses across India.
      </Banner>

      <section className="wrap split section">
        <Image
          src="/warehouse.webp"
          width={1448}
          height={1086}
          sizes="(max-width: 860px) 91vw, 43vw"
          alt="Warehouse worker checking stock in a pallet aisle"
        />
        <div className={styles.intro}>
          <div className="eyebrow">Who we are</div>
          <h2>Gaytri Logistics</h2>
          <p>
            We’re a carrying and forwarding agency. We receive goods on behalf
            of your business, look after them in storage and dispatch them when
            you send us an order.
          </p>
          <p>
            A single shipment from a factory might supply several dealers over a
            month. We keep track of what each dealer needs, what has already
            left the warehouse and what remains available for the next order.
          </p>
          <Link href="/services" className="button">
            Explore our services <ArrowRight />
          </Link>
        </div>
      </section>

      <Certification />
      <section className={styles.mission}>
        <div className="wrap split section">
          <div>
            <div className="eyebrow">Our mission</div>
            <h2>Make every carton easy to account for.</h2>
          </div>
          <div>
            <p>
              When a dealer calls for more stock, you need to know what you can
              promise. Our aim is to give you a clear answer by keeping stock
              records, order instructions and dispatch paperwork together.
            </p>
            <p>
              If a count differs from the paperwork, we flag it for review. If a
              delivery plan changes, we check the revised instructions with you
              before the goods leave.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.partners}>
        <div className="wrap section">
          <div className="eyebrow">Who we work with</div>
          <h2>From the factory to the shop floor</h2>
          <div className="grid">
            {partners.map(([Icon, title, text]) => (
              <article key={title}>
                <Icon size={38} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`wrap section ${styles.process}`}>
        <div>
          <div className="eyebrow">How we work</div>
          <h2>What happens to your shipment?</h2>
          <p>
            Our team coordinates storage, paperwork and transport. If a delivery
            address changes or you need to split an order, you can discuss it
            with the same team before dispatch.
          </p>
          <Link href="/why-us">
            Why choose us? <ArrowRight size={18} />
          </Link>
        </div>
        <ol>
          {stages.map(([title, text], index) => (
            <li key={title}>
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`wrap section ${styles.process}`}>
        <div>
          <div className="eyebrow">Getting started</div>
          <h2>Common questions</h2>
          <p>
            Looking for a carrying and forwarding agent? Tell us about your
            stock levels and dealer network.
          </p>
          <Link href="/get-a-quote">
            C&amp;F Enquiry <ArrowRight size={18} />
          </Link>
        </div>
        <div className={styles.questions}>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <div className="answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.location}>
        <div className="wrap split">
          <div>
            <div className="eyebrow">Our location</div>
            <h2>
              Based in Hisar.
              <br />
              Serving businesses across India.
            </h2>
            <p>
              Contact our Sirsa Road office to discuss regular dealer
              distribution in Haryana and other states.
            </p>
          </div>
          <div className={styles.office}>
            <MapPin size={32} aria-hidden="true" />
            <h3>Hisar office</h3>
            <address>{address}</address>
            <div className="actions">
              <Link className="button" href="/contact">
                Contact us <ArrowRight />
              </Link>
              <a href={map}>
                Get directions <MoveUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
