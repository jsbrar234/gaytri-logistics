"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const samples = [
  {
    name: "Neha Bansal",
    role: "Distribution Manager",
    company: "Grainora Foods",
    quote:
      "Two of our distributors changed their orders just before loading. The team in Hisar called to check the revised quantities with me, and both shops got the right cartons.",
  },
  {
    name: "Amit Dahiya",
    role: "Operations Head",
    company: "Stackwell Packaging",
    quote:
      "I used to spend Monday mornings working out what was still in the warehouse. Now I can see what went out over the weekend before I commit stock to a customer.",
  },
  {
    name: "Kavita Mehta",
    role: "Accounts Manager",
    company: "Leafmere Agro",
    quote:
      "A dealer queried an invoice from the previous month. I gave Gaytri the dispatch number and they sent me the matching packing list while I was still on the call.",
  },
];

export default function Testimonials() {
  // Keep keys continuous across the last-to-first boundary.
  const [position, setPosition] = useState(1);
  const current =
    ((position % samples.length) + samples.length) % samples.length;
  const start = useRef(null);
  function move(step) {
    setPosition((value) => value + step);
  }

  return (
    <section
      id="testimonials"
      className="wrap section testimonials"
      aria-roledescription="carousel"
      aria-labelledby="testimonials-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="eyebrow">Sample testimonials</div>
      <h2 id="testimonials-title">What Our Clients Say</h2>
      <div
        className="slides"
        aria-live="polite"
        aria-atomic="true"
        onTouchStart={(event) => {
          start.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.current.clientX;
          const dy = end.clientY - start.current.clientY;
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}
      >
        {[-2, -1, 0, 1, 2].map((offset) => {
          const { name, role, company, quote } =
            samples[(current + offset + samples.length) % samples.length];
          return (
            <figure
              key={position + offset}
              style={{ "--offset": offset }}
              className={offset === 0 ? "is-current" : undefined}
              aria-hidden={offset !== 0}
            >
              <Quote size={34} aria-hidden="true" />
              <blockquote>{quote}</blockquote>
              <figcaption>
                <strong>{name}</strong>
                {role} · {company}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="slide-controls">
        <button aria-label="Previous testimonial" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        {samples.map(({ company }, index) => (
          <button
            className="slide-dot"
            key={company}
            aria-label={"Show testimonial " + (index + 1)}
            aria-current={index === current ? "true" : undefined}
            onClick={() => {
              const distance = index - current;
              move(
                Math.abs(distance) > samples.length / 2
                  ? distance - Math.sign(distance) * samples.length
                  : distance,
              );
            }}
          />
        ))}
        <button aria-label="Next testimonial" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
