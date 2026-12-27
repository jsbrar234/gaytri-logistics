import { pageMetadata } from "../seo";
import ServiceGuide from "./ServiceGuide";
import styles from "./services.module.css";
import { CircleCheck, ChevronDown } from "lucide-react";
import { Banner, ServiceCards, services } from "../../components/Services";
import Link from "next/link";
export const metadata = pageMetadata(
  "/services",
  "C&F and Warehousing Services in Hisar | Gaytri Logistics",
  "Explore storage, inventory tracking, order fulfilment, transport and dispatch documentation for dealer networks served from Hisar, Haryana.",
);
const checklist = [
  [
    "Goods and packaging",
    "List the products, number of packages, weight and dimensions. Mention any stacking or handling restrictions.",
  ],
  [
    "Distribution network",
    "List the regions you serve, the number of active dealers and any regular delivery schedules.",
  ],
  [
    "Dates and volumes",
    "Estimate monthly receipts and dispatches and highlight seasonal changes in stock levels.",
  ],
  [
    "Order documents",
    "Keep the order reference, invoice and packing list together so the quantities can be checked before loading.",
  ],
];
const questions = [
  [
    "What determines the cost of a C&F arrangement?",
    "We review average stock levels, product range, monthly orders, distribution areas and reporting needs before preparing a proposal.",
  ],
  [
    "What if my stock arrives before my dealers are ready?",
    "We can discuss holding the goods in Hisar and releasing them in batches. Share the expected arrival date, storage volume and a provisional dispatch schedule.",
  ],
  [
    "Can you coordinate storage, orders and transport together?",
    "Our carrying and forwarding service brings these activities together. We receive the stock, prepare individual orders and coordinate collection for each destination.",
  ],
  [
    "Which service helps me track stock across different pack sizes?",
    "Inventory management keeps each pack size separate. Give each size its own item code and tell us how many units make up a carton.",
  ],
  [
    "What do you need before the first dispatch?",
    "Send the release order with item codes, quantities, delivery addresses and receiving contacts. Include any packing instructions and the documents each dealer needs.",
  ],
];

export default function Services() {
  return (
    <>
      <Banner image="services" title="Logistics Services in Hisar">
        Our carrying and forwarding services support businesses with ongoing
        storage, stock control and dealer distribution from Hisar.
      </Banner>
      <section className="wrap section">
        <h2>What our C&amp;F team handles</h2>
        <ServiceCards />
      </section>
      <ServiceGuide
        titles={Object.fromEntries(
          services.map(({ slug, title }) => [slug, title]),
        )}
      />
      <section className={`wrap section split ${styles.checklist}`}>
        <div>
          <div className="eyebrow">Partnership checklist</div>
          <h2>Planning an ongoing C&amp;F arrangement</h2>
          <p>
            Share your usual monthly volumes and order cycle so we can plan
            storage and regular dispatches for your business.
          </p>
          <Link href="/services/carrying-forwarding" className={styles.more}>
            Explore carrying &amp; forwarding
          </Link>
        </div>
        <ul>
          {checklist.map(([title, text]) => (
            <li key={title}>
              <CircleCheck aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className={`wrap section ${styles.faq}`}>
        <div className="eyebrow">Service FAQs</div>
        <h2>C&amp;F partnership questions</h2>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <ChevronDown size={21} />
            </summary>
            <div className="answer"><p>{answer}</p></div>
          </details>
        ))}
        <div className="prompt">
          <h3>Let’s discuss your distribution network</h3>
          <p>
            Tell us how your business receives stock and supplies dealers. We’ll
            discuss a C&amp;F arrangement for your regular orders.
          </p>
          <Link className="button" href="/get-a-quote">
            C&amp;F Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
