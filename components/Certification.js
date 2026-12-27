import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight, Download } from "lucide-react";
import styles from "./Certification.module.css";

const pdf = "/gaytri-iso-9001.pdf";

export function CertificationBadge({ compact = false }) {
  return (
    <Link
      href="/about#certification"
      className={compact ? styles.compact : styles.badge}
    >
      <ShieldCheck size={compact ? 21 : 36} aria-hidden="true" />
      <span>
        <strong>ISO 9001:2015 Certified</strong>
        {!compact && <small>Quality Management System</small>}
      </span>
      {!compact && <span>View Certificate</span>}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function Certification() {
  return (
    <section
      id="certification"
      className={styles.section}
      aria-labelledby="iso-title"
    >
      <div className={`wrap section ${styles.content}`}>
        <a href={pdf} target="_blank" rel="noopener">
          <Image
            src="/gaytri-iso-9001.jpg"
            width={720}
            height={960}
            alt="Open the Gaytri Logistics ISO 9001:2015 certificate (PDF)"
          />
        </a>
        <div>
          <div className="eyebrow">Quality management</div>
          <h2 id="iso-title">ISO 9001:2015</h2>
          <p>
            Extreme Certification Solutions certified our quality management
            system for transport and carrying &amp; forwarding services in
            Hisar.
          </p>
          <dl>
            <dt>Certificate number</dt>
            <dd>6202260837Q</dd>
            <dt>Issued</dt>
            <dd>26 August 2026</dd>
            <dt>Expires</dt>
            <dd>25 August 2029</dd>
          </dl>
          <p>
            Continued validity depends on successful annual surveillance audits.
          </p>
          <div className={styles.links}>
            <a href={pdf} target="_blank" rel="noopener">
              View Certificate <ArrowUpRight />
            </a>
            <a href={pdf} download>
              Download PDF <Download />
            </a>
            <a
              href="https://extremecert.com/certificate-verification/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify Certificate <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
