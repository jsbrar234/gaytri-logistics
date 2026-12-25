"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { Phone, ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { phone, call, email, links, map } from "./business";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
      <div className="strip">
        <div className="wrap row">
          <a href={call}>
            <Phone size={15} />
            {phone}
          </a>
          <a href={"mailto:" + email}>
            <Mail size={16} />
            {email}
          </a>
          <a href={map}>
            <MapPin size={16} />
            Hisar, Haryana
          </a>
        </div>
      </div>
      <header onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <div className="wrap row">
          <Link className="brand" href="/" onClick={() => setOpen(false)}>
            {/* Fade the pale JPEG background using only alpha, keeping the original RGB channels. */}
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
              <defs>
                <filter id="navbar-logo-alpha" colorInterpolationFilters="sRGB">
                  <feColorMatrix type="matrix" values="
                    1  0 0 0 0
                    0  1 0 0 0
                    0  0 1 0 0
                    0 -4 0 0 3.5
                  " />
                </filter>
              </defs>
            </svg>
            <Image
              src="/logo.jpeg"
              unoptimized
              width={196}
              height={196}
              alt="Gaytri Logistics"
              priority
            />
          </Link>
          <nav id="navigation" className={open ? "open" : ""}>
            {Object.entries(links).map(([id, title]) => (
              <Link
                key={id}
                href={id}
                aria-current={
                  path === id
                    ? "page"
                    : path.startsWith(id + "/")
                      ? "location"
                      : undefined
                }
                onClick={() => setOpen(false)}
              >
                {title}
              </Link>
            ))}
          </nav>
          <Link
            className="button"
            href="/get-a-quote"
            onClick={() => setOpen(false)}
          >
            C&amp;F Enquiry <ArrowUpRight />
          </Link>
          <button
            className="toggle"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
