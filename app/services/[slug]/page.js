import { serviceSearch } from "../../serviceSearch";
import { business, origin, pageMetadata, StructuredData } from "../../seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Banner, services, forwarding } from "../../../components/Services";

import { ArrowRight, ArrowLeft, ChevronDown, Phone } from "lucide-react";
import { details } from "../details";
import { Volume, Checklist } from "../Tools";

import { call, phone } from "../../../components/business";
import styles from "../detail.module.css";

const pages = [...services, forwarding];

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }));
}
async function findService(params) {
  const { slug } = await params;
  const service = pages.find((item) => item.slug === slug);
  if (!service) notFound();
  return service;
}
export async function generateMetadata({ params }) {
  const service = await findService(params);
  return pageMetadata(
    "/services/" + service.slug,
    service.title + " in Hisar | Gaytri Logistics",
    serviceSearch[service.slug].summary,
    serviceSearch[service.slug].phrases,
    service.slug,
  );
}
export default async function Detail({ params }) {
  const service = await findService(params);
  const info = details[service.slug];
  return (
    <>
      <StructuredData data={[
        {
          "@type": "Service",
          name: service.title,
          description: serviceSearch[service.slug].summary,
          serviceType: service.title,
          url: origin + "/services/" + service.slug,
          provider: business,
          areaServed: "India",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
            { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
            { "@type": "ListItem", position: 3, name: service.title },
          ],
        },
      ]} />
      <Banner image={service.slug} title={service.title}>
        {service.text}
      </Banner>
      <section className={`wrap section split ${styles.overview}`}>
        <div>
          <Link href="/services">
            <ArrowLeft size={18} /> All services
          </Link>
          <h2>{info.heading}</h2>
          <p>{info.intro}</p>
          <Link className="button" href="/get-a-quote">
            C&amp;F Enquiry <ArrowRight />
          </Link>
        </div>
        <div className={styles.panel}>
          <service.icon size={44} aria-hidden="true" />
          <h3>{info.focus}</h3>
          {info.points.map(([label, text]) => (
            <div key={label}>
              <h4>{label}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.steps}>
        <div className="wrap section">
          <div className="eyebrow">Our process</div>
          <h2>{info.process}</h2>
          <ol className="grid">
            {service.steps.map(([name, text], index) => (
              <li key={name}>
                <span>0{index + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`wrap section split ${styles.example}`}>
        <div>
          <div className="eyebrow">
            {info.rows ? "Practical example" : "Planning tool"}
          </div>
          <h2 id="example-title">{info.example}</h2>
          <p>{info.context}</p>
        </div>
        <div className={styles.sheet}>
          {info.rows && (
            <table aria-labelledby="example-title">
              <thead>
                <tr>
                  {info.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {info.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {service.slug === "warehousing" && <Volume />}
          {info.checklist && <Checklist items={info.checklist} />}
        </div>
      </section>
      <section className={`wrap section split ${styles.questions}`}>
        <div>
          <div className="eyebrow">Common questions</div>
          <h2>Working with us</h2>
          {info.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronDown size={20} />
              </summary>
              <div className="answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
        <aside>
          <h3>Related services</h3>
          {info.related.map((slug) => (
            <Link key={slug} href={"/services/" + slug}>
              {pages.find((item) => item.slug === slug).title}
              <ArrowRight size={18} />
            </Link>
          ))}
        </aside>
      </section>
      <section className={styles.enquiry}>
        <div className="wrap split section">
          <div>
            <div className="eyebrow">C&amp;F partnerships</div>
            <h2>{service.title}</h2>
            <p>{service.request}</p>
            <a href={call}>
              <Phone size={20} />
              {phone}
            </a>
          </div>
          <div>
            <Link href="/get-a-quote" className="button">
              C&amp;F Enquiry <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
