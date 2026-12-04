"use client";

import { useState } from "react";
import SmartImage from "@/components/SmartImage";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : ["/images/category-abaya.jpg"];

  function step(direction: number) {
    setActive((current) => (current + direction + list.length) % list.length);
  }

  return (
    <div className="lg:sticky lg:top-28">
      <div className="group relative overflow-hidden bg-ink/5">
        <SmartImage
          key={list[active]}
          src={list[active]}
          alt={`${name} — view ${active + 1}`}
          wrapperClassName="aspect-[3/4] w-full"
          className="fade-in transition-transform duration-[1400ms] group-hover:scale-[1.06]"
          priority={active === 0}
        />

        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/40 bg-ink/35 text-ivory backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-ink"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/40 bg-ink/35 text-ivory backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-ink"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </>
        )}

        <span className="absolute bottom-3 right-3 bg-ink/70 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
          {active + 1} / {list.length}
        </span>
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex gap-3">
          {list.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active}
              className={`relative w-20 shrink-0 overflow-hidden border transition-all duration-300 ${
                index === active
                  ? "border-gold-deep opacity-100"
                  : "border-transparent opacity-55 hover:opacity-90"
              }`}
            >
              <SmartImage src={image} alt="" wrapperClassName="aspect-[3/4] w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
