import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  ClipboardCheck,
  PhoneCall,
  PackageCheck,
  Files,
  Route,
} from "lucide-react";

const features = [
  [
    PhoneCall,
    "One point of contact",
    "If a customer changes an order, you can speak to the same team that handles your stock and arranges transport.",
  ],
  [
    ClipboardCheck,
    "Stock checks",
    "We compare physical counts with inventory records and flag differences so you know what’s available for your next order.",
  ],
  [
    CalendarClock,
    "Planned dispatches",
    "We work back from your customer’s receiving hours to plan when to pick, load and dispatch each order.",
  ],
  [
    PackageCheck,
    "Orders checked before loading",
    "We check product quantities, package counts and delivery details against your instructions before handing goods to the driver.",
  ],
  [
    Files,
    "Paperwork you can trace",
    "We keep invoices, packing lists and dispatch records together by shipment reference so you can find them when a customer has a query.",
  ],
  [
    Route,
    "Pan-India reach",
    "From local deliveries in Haryana to interstate consignments, we coordinate routes and pickups from our base in Hisar.",
  ],
];

export default function WhyUs() {
  return (
    <section
      id="features"
      className="wrap section features"
      aria-labelledby="features-title"
    >
      <div className="features-intro">
        <div className="eyebrow">Gaytri Logistics</div>
        <h2 id="features-title">Why Choose Us?</h2>
        <p>
          When your goods arrive in Hisar, our team manages storage, prepares
          customer orders and arranges onward transport. Here’s how we keep
          those steps connected.
        </p>
      </div>
      <ul>
        {features.map(([Icon, title, description]) => (
          <li key={title}>
            <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link href="/why-us">
        More about how we work <ArrowRight size={18} />
      </Link>
    </section>
  );
}
