"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";

function TestimonialContent({ company, logo, quote }) {
  return (
    <>
      <Quote size={34} aria-hidden="true" />
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span className="client-logo">
          <Image src={`/clients/${logo}`} alt="" width={76} height={52} />
        </span>
        <strong>{company}</strong>
      </figcaption>
    </>
  );
}

function TestimonialTitle() {
  return (
    <>
      <div className="eyebrow">TESTIMONIALS</div>
      <h2 id="testimonials-title">What Our Clients Say</h2>
    </>
  );
}

export function TestimonialGrid({ testimonials }) {
  return (
    <section className="wrap section testimonials" aria-labelledby="testimonials-title">
      <TestimonialTitle />
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.company}>
            <TestimonialContent {...testimonial} />
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function Testimonials({ testimonials }) {
  // Keep keys continuous across the last-to-first boundary.
  const [position, setPosition] = useState(0);
  const current =
    ((position % testimonials.length) + testimonials.length) % testimonials.length;
  const start = useRef(null);
  const [paused, setPaused] = useState(true);
  const [reading, setReading] = useState(false);
  const playing = !paused && !reading && testimonials.length > 1;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPosition((value) => value + 1), 3000);
    return () => window.clearTimeout(timer);
  }, [playing, position]);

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
        if (event.key.startsWith("Arrow")) setPaused(true);
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <TestimonialTitle />
      <div
        className="slides"
        aria-live={playing ? "off" : "polite"}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setReading(true);
        }}
        onPointerLeave={() => setReading(false)}
        aria-atomic="true"
        onTouchStart={(event) => {
          setReading(true);
          start.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchCancel={() => setReading(false)}
        onTouchEnd={(event) => {
          setReading(false);
          if (!start.current) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.current.clientX;
          const dy = end.clientY - start.current.clientY;
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}
      >
        {[-2, -1, 0, 1, 2].map((offset) => {
          const testimonial =
            testimonials[(current + offset + testimonials.length) % testimonials.length];
          return (
            <figure
              key={position + offset}
              style={{ "--offset": offset }}
              className={offset === 0 ? "is-current" : undefined}
              aria-hidden={offset !== 0}
            >
              <TestimonialContent {...testimonial} />
            </figure>
          );
        })}
      </div>
      <div
        className="slide-controls"
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) setPaused(true);
        }}
      >
        <button
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
        <button aria-label="Previous testimonial" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        {testimonials.map(({ company }, index) => (
          <button
            className="slide-dot"
            key={company}
            aria-label={"Show testimonial " + (index + 1)}
            aria-current={index === current ? "true" : undefined}
            onClick={() => {
              const distance = index - current;
              move(
                Math.abs(distance) > testimonials.length / 2
                  ? distance - Math.sign(distance) * testimonials.length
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
