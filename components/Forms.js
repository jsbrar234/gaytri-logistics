"use client";

import { ArrowUpRight } from "lucide-react";
import { whatsapp } from "./business";
import styles from "./forms.module.css";

function openDraft(event, greeting) {
  event.preventDefault();
  const lines = [greeting];
  for (const [key, value] of new FormData(event.currentTarget)) {
    if (value.trim()) lines.push(key + ": " + value.trim());
  }
  window.open(
    whatsapp + "?text=" + encodeURIComponent(lines.join("\n")),
    "_blank",
    "noopener,noreferrer",
  );
}

function Send() {
  return (
    <>
      <p className={styles.note}>
        You can review and send your message in WhatsApp.
      </p>
      <button className="button">
        Continue to WhatsApp <ArrowUpRight />
      </button>
    </>
  );
}

function Name() {
  return (
    <label>
      Your name
      <input
        required
        name="Name"
        autoComplete="name"
        pattern=".*\S.*"
        maxLength={80}
      />
    </label>
  );
}

export function EnquiryForm() {
  return (
    <form
      onSubmit={(event) =>
        openDraft(event, "Hello Gaytri Logistics, I have an enquiry.")
      }
    >
      <h2>General enquiry</h2>
      <Name />
      <label>
        Email (optional)
        <input name="Email" type="email" autoComplete="email" maxLength={120} />
      </label>
      <label>
        Message
        <textarea
          name="Message"
          required
          rows={4}
          maxLength={750}
          placeholder="How can we help?"
          onChange={(event) =>
            event.target.setCustomValidity(
              event.target.value.trim() ? "" : "Please enter a message.",
            )
          }
        />
      </label>
      <Send />
    </form>
  );
}

export function QuoteForm() {
  return (
    <form
      className={styles.quote}
      onSubmit={(event) =>
        openDraft(
          event,
          "Hello Gaytri Logistics, we would like a proposal for ongoing carrying and forwarding services.",
        )
      }
    >
      <fieldset>
        <legend>1. Your details</legend>
        <div className={styles.grid}>
          <Name />
          <label>
            Business name
            <input
              required
              pattern=".*\S.*"
              name="Company"
              autoComplete="organization"
              maxLength={100}
            />
          </label>
          <label>
            Phone number
            <input
              required
              type="tel"
              name="Phone"
              autoComplete="tel"
              pattern="(?:[+]?\d[ ]*){7,15}"
              title="Enter 7 to 15 digits, with optional spaces and country prefix."
              maxLength={22}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              name="Email"
              autoComplete="email"
              maxLength={120}
            />
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>2. Distribution profile</legend>
        <div className={styles.grid}>
          <label>
            Product type
            <input
              name="Product"
              required
              pattern=".*\S.*"
              placeholder="e.g. Packaged foods"
              maxLength={100}
            />
          </label>
          <label>
            Estimated monthly volume
            <input
              name="Monthly volume"
              required
              pattern=".*\S.*"
              placeholder="e.g. 1,200 cartons per month"
              maxLength={80}
            />
          </label>
          <label>
            Distribution area
            <input
              name="Distribution area"
              required
              pattern=".*\S.*"
              placeholder="Regions or dealer locations"
              maxLength={100}
            />
          </label>
          <label>
            Dispatch frequency
            <select required name="Dispatch frequency" defaultValue="">
              <option value="" disabled>
                Select frequency
              </option>
              {[
                "Daily",
                "Several times a week",
                "Weekly",
                "Fortnightly",
                "Monthly",
                "Seasonal or recurring as needed",
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Additional requirements (optional)
          <textarea name="Notes" rows={3} maxLength={500} />
        </label>
      </fieldset>
      <Send />
    </form>
  );
}
