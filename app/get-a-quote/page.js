import { pageMetadata } from "../seo";
import { Phone } from "lucide-react";
import { call, phone } from "../../components/business";
import { QuoteForm } from "../../components/Forms";
import styles from "../../components/forms.module.css";

export const metadata = pageMetadata(
  "/get-a-quote",
  "Request a C&F Quote in Hisar | Gaytri Logistics",
  "Discuss ongoing carrying and forwarding support for your business with Gaytri Logistics in Hisar.",
);

export default function GetQuote() {
  return (
    <div className={styles.page}>
      <div className={`wrap section ${styles.layout}`}>
        <div className={styles.intro}>
          <div className="eyebrow">Gaytri Logistics</div>
          <h1>C&amp;F Enquiry</h1>
          <p>
            Our C&amp;F service includes warehousing, inventory management,
            order fulfilment, transport coordination, dispatch and
            documentation. Tell us about your business so we can prepare a
            proposal.
          </p>
          <h3>Talk to our team</h3>
          <a href={call}>
            <Phone size={20} />
            {phone}
          </a>
        </div>
        <QuoteForm />
      </div>
    </div>
  );
}
