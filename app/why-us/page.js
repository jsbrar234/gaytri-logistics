import { pageMetadata } from "../seo";
import { Banner } from "../../components/Services";
import Link from "next/link";
import {
  UserRound,
  CalendarDays,
  Route,
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  PackageCheck,
  Files,
  Phone,
} from "lucide-react";
import { call, phone } from "../../components/business";
import styles from "./why.module.css";

export const metadata = pageMetadata(
  "/why-us",
  "Why Choose Gaytri Logistics for C&F in Hisar",
  "See how our Hisar team coordinates stock checks, order changes, documentation and transport for dealers across India.",
);

const checks = [
  [
    ClipboardCheck,
    "Before accepting an order",
    "We check what’s available after allowing for cartons already set aside for other customers.",
    "inventory-management",
  ],
  [
    PackageCheck,
    "Before loading the vehicle",
    "We match the packed quantities and destination to the latest instructions for each dealer.",
    "order-fulfilment",
  ],
  [
    Files,
    "When a dealer has a query",
    "We use the shipment reference to find the relevant invoice, packing list and dispatch record.",
    "billing-documentation",
  ],
];

const changes = [
  [
    "A dealer needs fewer cartons",
    "Send the revised quantity with the order reference. We check whether the goods have been packed or loaded, confirm what can still change and update the balance for any cartons held back.",
  ],
  [
    "A delivery moves to another branch",
    "We check the new PIN code, receiving hours and contact details with you. If the change affects the route or freight quote, we discuss it before confirming the revised plan.",
  ],
  [
    "The incoming count is short",
    "We recount the goods and compare the result with the supplier’s paperwork. If a shortage affects an outgoing order, you decide whether to send the available quantity or wait for the balance.",
  ],
  [
    "A customer misses the receiving window",
    "We check when the customer can next accept the goods and discuss the available options with the transporter. We confirm the revised timing and any additional cost with you.",
  ],
];

export default function WhyUs() {
  return (
    <>
      <Banner image="why-us" title="Why Choose Us?">
        Coordinate stock, dispatch and road transport through one contact in
        Hisar.
      </Banner>
      <section className="wrap section">
        <h2>What you can expect</h2>
        <div className="grid">
          <article>
            <UserRound />
            <h3>Direct contact</h3>
            <p>
              Speak with our team about stock arrivals, changes to an order or a
              new delivery destination.
            </p>
          </article>
          <article>
            <CalendarDays />
            <h3>Dispatch planning</h3>
            <p>
              Give us your customer’s receiving hours so we can work backwards
              to plan picking, loading and collection.
            </p>
          </article>
          <article>
            <Route />
            <h3>Dealer distribution</h3>
            <p>
              Our C&amp;F team coordinates regular dispatches to your dealers in
              Haryana and across India.
            </p>
          </article>
        </div>
      </section>
      <section className={styles.checks}>
        <div className="wrap section split">
          <div>
            <div className="eyebrow">Day-to-day coordination</div>
            <h2>One order reference, from stock to dispatch</h2>
            <p>
              When a dealer calls about a delivery, your sales team needs to
              know what was ordered, what left the warehouse and which paperwork
              went with it. We keep those details together so you can answer all
              three questions.
            </p>
          </div>
          <ul>
            {checks.map(([Icon, title, text, slug]) => (
              <li key={slug}>
                <Icon size={29} aria-hidden="true" />
                <div>
                  <h3>
                    <Link href={"/services/" + slug}>
                      {title}
                      <ArrowRight size={18} />
                    </Link>
                  </h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={`wrap section split ${styles.changes}`}>
        <div>
          <div className="eyebrow">When plans change</div>
          <h2>How we handle changes to an order</h2>
          <p>
            A dealer may change a quantity just before collection. A supplier
            may send fewer cases than expected. Here’s how we work through these
            situations with you.
          </p>
        </div>
        <div>
          {changes.map(([title, text], index) => (
            <details key={title} open={index === 0}>
              <summary>
                {title}
                <ChevronDown size={21} aria-hidden="true" />
              </summary>
              <div className="answer"><p>{text}</p></div>
            </details>
          ))}
        </div>
      </section>
      <section className={styles.start}>
        <div className="wrap section">
          <div className="eyebrow">Getting started</div>
          <h2>Before your first dispatch</h2>
          <ol className="grid">
            <li>
              <h3>Tell us about your stock</h3>
              <p>
                Share your product list, pack sizes and usual volumes. We’ll
                check storage and handling needs before the goods arrive.
              </p>
            </li>
            <li>
              <h3>Agree on release instructions</h3>
              <p>
                Choose who can approve orders and changes. We’ll agree on the
                references to use for each dealer and branch.
              </p>
            </li>
            <li>
              <h3>Plan the first collection</h3>
              <p>
                Confirm the pickup date and delivery window. We’ll review
                vehicle access, loading arrangements and the receiving contact
                with you.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="home-cta">
        <div className="wrap">
          <h2>Need a C&amp;F partner in Hisar?</h2>
          <p>
            Tell us how often you supply your dealers and how much stock you
            typically hold.
          </p>
          <div className={`actions ${styles.actions}`}>
            <Link className="button" href="/get-a-quote">
              C&amp;F Enquiry <ArrowRight />
            </Link>
            <a className="button outline" href={call}>
              <Phone />
              {phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
