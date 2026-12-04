"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

const REVIEWS = [
  {
    quote:
      "I ordered two abayas for my sisters' wedding and both fit perfectly without a single adjustment. The crepe does not crease even after eight hours of sitting.",
    name: "Hauwa M.",
    city: "Kaduna",
    item: "Noor Open-Front Abaya",
    rating: 5,
  },
  {
    quote:
      "My husband has worn the Tariq jalamia every Friday for a year now. It still looks new. That is the only review that matters.",
    name: "Aisha B.",
    city: "Abuja",
    item: "Tariq Classic Jalamia",
    rating: 5,
  },
  {
    quote:
      "The memory foam on the Riyadh mat changed my sujud completely. My knees are not the same as they were at twenty and this mat is soft without being squishy.",
    name: "Malam Yusuf K.",
    city: "Kano",
    item: "Riyadh Emerald Prayer Mat",
    rating: 5,
  },
  {
    quote:
      "They made a gandoura for my father in four days, measured over WhatsApp video call. It arrived in Lagos before his 70th birthday. Alhamdulillah.",
    name: "Fatima S.",
    city: "Lagos",
    item: "Mahmud Moroccan Gandoura",
    rating: 5,
  },
  {
    quote:
      "We bought twenty mats for our madrasah. Trade pricing, free delivery, and they embroidered our school name on the corner without charging extra.",
    name: "Ustadh Ibrahim",
    city: "Zaria",
    item: "Masjid Bulk Mat Set",
    rating: 5,
  },
  {
    quote:
      "The Zaynab embroidery is even better in person. I have worn it to two walimas and been asked for the tailor's number both times.",
    name: "Zainab A.",
    city: "Kano",
    item: "Zaynab Embroidered Abaya",
    rating: 5,
  },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = (next + REVIEWS.length) % REVIEWS.length;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    setIndex(clamped);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      scrollTo(index + 1);
    }, 6000);
    return () => window.clearInterval(id);
  }, [index, paused, scrollTo]);

  return (
    <section
      className="bg-cream py-20 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold-deep">Word of mouth</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.1] md:text-5xl">
              What our customers say after the third wash.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo(index - 1)}
              aria-label="Previous review"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTo(index + 1)}
              aria-label="Next review"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        >
          {REVIEWS.map((review, i) => (
            <figure
              key={review.name}
              className="relative w-[86vw] shrink-0 snap-start border border-ink/10 bg-ivory p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_28px_60px_-40px_rgba(12,25,21,.5)] sm:w-[26rem]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute right-6 top-2 font-serif text-7xl text-gold/30"
              >
                ”
              </span>
              <div className="flex gap-1 text-gold-deep" aria-label={`${review.rating} out of 5`}>
                {Array.from({ length: review.rating }).map((_, star) => (
                  <svg key={star} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-[1.25rem] leading-relaxed text-ink/90">
                {review.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-end justify-between border-t border-ink/10 pt-5">
                <div>
                  <p className="font-display text-base tracking-wide">{review.name}</p>
                  <p className="text-xs text-stone">{review.city}</p>
                </div>
                <p className="max-w-[9rem] text-right text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-gold-deep">
                  {review.item}
                </p>
              </figcaption>
              <span className="sr-only">Review {i + 1} of {REVIEWS.length}</span>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {REVIEWS.map((review, i) => (
            <button
              key={review.name}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-gold-deep" : "w-3 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
