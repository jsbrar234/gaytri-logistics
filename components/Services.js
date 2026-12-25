import Link from "next/link";
import {
  Warehouse,
  PackageOpen,
  Truck,
  ArrowRight,
  ClipboardList,
  PackageCheck,
  Route,
  Files,
} from "lucide-react";

export const forwarding = {
  slug: "carrying-forwarding",
  icon: PackageOpen,
  title: "Carrying & Forwarding",
  text: "We receive stock from suppliers and prepare orders for your distributors and retailers.",
  steps: [
    [
      "Receiving goods",
      "We check incoming quantities against the shipment paperwork and identify any differences before putting stock away.",
    ],
    [
      "Preparing orders",
      "Your dispatch instructions tell us which products and quantities to set aside for each customer.",
    ],
    [
      "Forwarding consignments",
      "We group orders by destination and coordinate collection with the transporter.",
    ],
  ],
  request:
    "Share your product list, monthly order volume and distributor locations.",
};

export const services = [
  {
    slug: "warehousing",
    icon: Warehouse,
    title: "Warehousing & Storage Solutions",
    text: "We organise storage by product and keep goods ready for collection when you need them.",
    steps: [
      [
        "Space planning",
        "Tell us how many cartons or pallets you expect and how long they need to stay in storage.",
      ],
      [
        "Stock organisation",
        "We group goods by product so that each order can be picked and checked against your instructions.",
      ],
      [
        "Stock release",
        "When you send a release order, we prepare the requested quantities and coordinate pickup.",
      ],
    ],
    request:
      "Include carton dimensions, stock volume, storage dates and any special handling requirements.",
  },
  {
    slug: "inventory-management",
    icon: ClipboardList,
    title: "Inventory Management",
    text: "Track stock received, quantities dispatched and the balance available for new orders.",
    steps: [
      [
        "Opening stock",
        "We record the starting quantity for each product using your item codes.",
      ],
      [
        "Stock movements",
        "We update quantities as goods arrive or leave the warehouse.",
      ],
      [
        "Stock checks",
        "We compare physical counts with the stock records and flag differences for review.",
      ],
    ],
    request:
      "Share your product count, typical stock levels and how often you need stock updates.",
  },
  {
    slug: "order-fulfilment",
    icon: PackageCheck,
    title: "Order Processing & Fulfilment",
    text: "We pick, check and pack each customer order against your product list and quantities.",
    steps: [
      [
        "Order review",
        "We check requested items against available stock and flag any shortages.",
      ],
      [
        "Picking and packing",
        "We select the goods for each order and pack them according to your instructions.",
      ],
      [
        "Final check",
        "We verify the contents and delivery details before releasing the packages for dispatch.",
      ],
    ],
    request:
      "Tell us your daily order volume, typical items per order and packing requirements.",
  },
  {
    slug: "transportation",
    icon: Truck,
    title: "Transport Coordination",
    text: "We coordinate transport for recurring dealer orders as part of our carrying and forwarding arrangements.",
    steps: [
      [
        "Route planning",
        "We review the pickup and delivery addresses, access restrictions and preferred delivery window.",
      ],
      [
        "Vehicle selection",
        "Shipment weight, dimensions and packaging help us match the load to a suitable vehicle.",
      ],
      [
        "Delivery coordination",
        "We agree on a loading time and confirm the receiving contact before dispatch.",
      ],
    ],
    request:
      "Share your dealer locations, recurring dispatch schedule and typical load volumes.",
  },
  {
    slug: "distribution-dispatch",
    icon: Route,
    title: "Distribution & Dispatch Management",
    text: "We group consignments by destination and schedule pickups around distributor receiving hours.",
    steps: [
      [
        "Delivery schedule",
        "We review distributor locations, order priorities and delivery windows.",
      ],
      [
        "Load preparation",
        "We group packed orders by route and check package counts for each stop.",
      ],
      [
        "Dispatch handover",
        "We coordinate pickup and record which consignments leave with each transporter.",
      ],
    ],
    request:
      "Share your delivery locations, dispatch frequency and preferred receiving times.",
  },
  {
    slug: "billing-documentation",
    icon: Files,
    title: "Billing & Documentation",
    text: "We match invoices, packing lists and dispatch records to the orders they belong to.",
    steps: [
      [
        "Order details",
        "We collect the order reference, billing details and delivery address.",
      ],
      [
        "Document checks",
        "We compare item descriptions and quantities across the order, invoice and packing list.",
      ],
      [
        "Record keeping",
        "We organise the paperwork by shipment reference so your team can locate it for follow-up.",
      ],
    ],
    request:
      "Tell us which documents you need, your monthly shipment volume and preferred formats.",
  },
];

export function ServiceCards({ exclude }) {
  return (
    <div className="grid">
      {services
        .filter((item) => item.slug !== exclude)
        .map(({ slug, title, icon: Icon, text }) => (
          <article key={slug}>
            <Icon size={44} strokeWidth={1.6} />
            <h3>{title}</h3>
            <p>{text}</p>
            <Link
              href={"/services/" + slug}
              aria-label={"Learn more about " + title}
            >
              Learn more <ArrowRight size={18} />
            </Link>
          </article>
        ))}
    </div>
  );
}

export function Banner({ image, title, children }) {
  return (
    <div
      className="banner"
      style={{ "--banner-image": `url(/heroes/${image}.webp)` }}
    >
      <div className="wrap">
        <div className="eyebrow">Gaytri Logistics</div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </div>
  );
}
