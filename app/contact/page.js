import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { EnquiryForm } from "../../components/Forms";
import Link from "next/link";
import {
  address,
  call,
  email,
  map,
  officeMapEmbed,
  phone,
  whatsapp,
} from "../../components/business";
export const metadata = { title: "Contact Us | Gaytri Logistics" };
export default function Contact() {
  return (
    <>
      <section id="contact">
        <div className="wrap split section">
          <div>
            <div className="eyebrow">Contact us</div>
            <h1>Talk to Suresh Kumar</h1>
            <p>
              We handle ongoing carrying and forwarding arrangements for
              businesses. We don’t take one-time transport bookings.
            </p>
            <a href={call}>
              <Phone />
              {phone}
            </a>
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <a href={whatsapp}>
              <MessageCircle /> Chat on WhatsApp
            </a>
            <a href={map}>
              <MapPin />
              {address}
            </a>
            <Link href="/get-a-quote">
              Discuss a C&amp;F partnership <ArrowUpRight />
            </Link>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="wrap section" aria-labelledby="office-title">
        <div className="eyebrow">Visit us</div>
        <h2 id="office-title">Gaytri Logistics, Hisar</h2>
        <iframe
          title="Gaytri Logistics office on Sirsa Road, Hisar"
          src={officeMapEmbed}
          width="100%"
          height="420"
          style={{ display: "block", border: 0, borderRadius: 16 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          className="button"
          href={map}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps <ArrowUpRight />
        </a>
      </section>
    </>
  );
}
