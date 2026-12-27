import { CertificationBadge } from "./Certification";
import {
  ArrowUp,
  ArrowUpRight,
  Truck,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { address, call, email, links, map, phone } from "./business";
import { services } from "./Services";

const shortcuts = [
  "/",
  "/about",
  "/services",
  "/why-us",
  "/#clients",
  "/contact",
];

export default function Footer() {
  return (
    <footer id="footer">
      <div className="wrap">
        <div className="footer-head">
          <div>
            <Link href="/" className="footer-brand">
              <Image src="/logo.jpeg" alt="" width={70} height={70} />
              <span>
                Gaytri <span>Logistics</span>
              </span>
            </Link>
            <CertificationBadge compact />
          </div>
          <div className="footer-route" aria-hidden="true">
            <Truck size={30} strokeWidth={1.6} />
          </div>
          <Link href="/get-a-quote" className="button">
            C&amp;F Enquiry <ArrowUpRight />
          </Link>
        </div>
        <div className="footer-grid">
          <div>
            <h2>Get in touch</h2>
            <address>
              <a href={call}>
                <Phone size={19} />
                {phone}
              </a>
              <a href={"mailto:" + email}>
                <Mail size={19} />
                {email}
              </a>
              <a href={map}>
                <MapPin size={19} />
                {address}
              </a>
            </address>
          </div>
          <div>
            <h2>Useful Links</h2>
            <ul>
              {shortcuts.map((href) => (
                <li key={href}>
                  <Link href={href}>
                    {href === "/#clients" ? "Our Clients" : links[href]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Our Services</h2>
            <ul>
              {services.map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={"/services/" + slug}>{title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Gaytri Logistics. All rights reserved.
          </span>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
