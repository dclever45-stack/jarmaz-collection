"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="A woman wearing a black JARMAZ abaya in our Kano atelier"
          className="kenburns h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/35" />
      </div>

      {/* rotating seal */}
      <div className="pointer-events-none absolute right-6 top-28 hidden md:block lg:right-16">
        <div className="relative h-36 w-36 lg:h-44 lg:w-44">
          <svg viewBox="0 0 100 100" className="spin-slow h-full w-full text-gold-light/80">
            <defs>
              <path
                id="seal-circle"
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                fill="none"
              />
            </defs>
            <text
              fontSize="7.4"
              letterSpacing="2.6"
              fill="currentColor"
              fontFamily="Jost, sans-serif"
            >
              <textPath href="#seal-circle">
                JARMAZ COLLECTION · KANO · NIGERIA · EST 2016 ·
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 lg:h-20 lg:w-20">
              <span className="font-display text-2xl text-gold lg:text-3xl">J</span>
            </div>
          </div>
        </div>
      </div>

      <div className="shell relative z-10 w-full pb-14 pt-40 md:pb-20">
        <p
          className={`eyebrow text-gold-light transition-all duration-1000 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Modest wear · Abaya · Jalamia · Prayer mats
        </p>

        <h1 className="mt-6 max-w-4xl font-display text-[2.6rem] leading-[1.05] text-ivory sm:text-6xl lg:text-[5.2rem]">
          {["Dignity you can", "wear every single", "day — sewn by hand."].map((line, i) => (
            <span key={line} className="line-mask">
              <span
                className={i === 2 ? "font-serif italic text-gold-light" : undefined}
                style={{
                  transitionDelay: `${240 + i * 130}ms`,
                  transform: mounted ? "translateY(0)" : "translateY(105%)",
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          className={`mt-9 flex flex-col gap-4 transition-all duration-1000 sm:flex-row sm:items-center ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "760ms" }}
        >
          <Link href="/shop" className="btn btn-gold w-fit">
            <span>Shop the collection</span>
          </Link>
          <Link href="/about" className="btn btn-outline-light w-fit">
            <span>Inside the atelier</span>
          </Link>
        </div>

        <div
          className={`mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ivory/15 pt-6 text-[0.66rem] uppercase tracking-[0.2em] text-ivory/70 transition-all duration-1000 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "920ms" }}
        >
          <span>Free delivery over ₦150,000</span>
          <span className="hidden h-3 w-px bg-ivory/25 sm:block" />
          <span>Pay on delivery nationwide</span>
          <span className="hidden h-3 w-px bg-ivory/25 sm:block" />
          <span>Made-to-measure in 10 days</span>
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-ivory/60">Scroll</span>
        <span className="scroll-cue relative block h-16 w-px overflow-hidden bg-ivory/20" />
      </div>
    </section>
  );
}
