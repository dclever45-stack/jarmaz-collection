"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-ivory md:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 80% at 15% 20%, rgba(28,107,80,.55) 0%, transparent 60%), radial-gradient(50% 70% at 85% 80%, rgba(200,164,92,.22) 0%, transparent 60%)",
        }}
      />
      <div className="shell relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 90}>
            <Counter value={stat.value} suffix={stat.suffix} label={stat.label} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Counter({ value, suffix, label }: Stat) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        const duration = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="border-l border-gold/30 pl-5">
      <span ref={ref} className="tabular block font-display text-4xl text-gold-light md:text-5xl">
        {display.toLocaleString("en-NG")}
        {suffix}
      </span>
      <span className="mt-3 block text-[0.68rem] uppercase tracking-[0.22em] text-ivory/60">
        {label}
      </span>
    </div>
  );
}
