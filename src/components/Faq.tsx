"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Do you deliver outside Kano?",
    a: "Yes — we deliver to all 36 states and the FCT in 2–5 working days through GIG Logistics, and same-day by rider inside Kano. International orders go by DHL and take 7–14 days.",
  },
  {
    q: "How do I know my abaya size?",
    a: "Use the size guide on each product page. If you are between sizes, take the larger one. You can also send us your height, bust and shoulder measurements on WhatsApp and we will recommend a size — no charge, no obligation.",
  },
  {
    q: "Can you make a design from a photo I found online?",
    a: "Usually, yes. Send us the photo on WhatsApp and we will tell you honestly whether we can recreate it, what it will cost, and how long it will take. Some embroidery patterns are simply not reproducible by hand and we will say so.",
  },
  {
    q: "How do I pay?",
    a: "Cash on delivery inside Kano, Kaduna and Abuja. Bank transfer everywhere else — we send account details after confirming your order. We never ask for card details on this website.",
  },
  {
    q: "Do you take group or masjid orders?",
    a: "We do. Five or more jalamias for a wedding party get trade pricing, and masjid committees ordering ten or more mats get free delivery anywhere in Nigeria plus optional embroidered naming on the corner.",
  },
  {
    q: "How long does made-to-measure take?",
    a: "Seven to ten working days from the day we receive your measurements and deposit, depending on the embroidery. During Ramadan and the two weeks before Eid we close made-to-measure slots early, so book ahead.",
  },
  {
    q: "What if it does not fit?",
    a: "Message us within 30 days. Alterations are free, and if the piece simply cannot work we will exchange it — unworn and in its garment bag. We cover the return courier inside Kano.",
  },
];

export default function Faq({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : index)}
              aria-expanded={expanded}
              className="group flex w-full items-start justify-between gap-6 py-5 text-left"
            >
              <span className="flex gap-4">
                <span className="mt-1 font-serif text-lg italic text-gold-deep/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[1.08rem] leading-snug tracking-wide transition-colors group-hover:text-pine md:text-lg">
                  {item.q}
                </span>
              </span>
              <span
                className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/20 transition-transform duration-500 ${
                  expanded ? "rotate-45 border-gold-deep text-gold-deep" : ""
                }`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows,opacity] duration-500"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr", opacity: expanded ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pl-10 text-sm leading-relaxed text-stone">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
