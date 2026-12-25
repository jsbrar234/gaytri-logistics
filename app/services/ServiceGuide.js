"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./services.module.css";

const needs = [
  {
    label: "I need space for goods",
    title: "Storage and stock control",
    text: "Start with warehousing if goods arrive in bulk and leave in batches. Add inventory management if you need to check available quantities before accepting new orders.",
    slugs: ["warehousing", "inventory-management"],
  },
  {
    label: "I need to fulfil customer orders",
    title: "Picking, packing and paperwork",
    text: "Send us your customer orders and packing instructions. We can prepare each package and match the invoice and packing list to the correct shipment.",
    slugs: ["order-fulfilment", "billing-documentation"],
  },
  {
    label: "I supply a dealer network",
    title: "Transport and dispatch",
    text: "As your C&F partner, we group recurring dealer orders by route and plan dispatches around receiving hours.",
    slugs: ["transportation", "distribution-dispatch"],
  },
];

export default function ServiceGuide({ titles }) {
  const [selected, setSelected] = useState(0);
  const choice = needs[selected];
  return (
    <section className={styles.guide}>
      <div className="wrap section split">
        <div>
          <div className="eyebrow">Service guide</div>
          <h2>What do you need help with?</h2>
          <div className={styles.options}>
            {needs.map(({ label }, index) => (
              <button
                key={label}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {label}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
        </div>
        <div className={styles.result} aria-live="polite" aria-atomic="true">
          <h3>{choice.title}</h3>
          <p>{choice.text}</p>
          {choice.slugs.map((slug) => (
            <Link key={slug} href={"/services/" + slug}>
              {titles[slug]} <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
