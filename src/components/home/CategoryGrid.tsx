import Link from "next/link";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { CATEGORY_META, type Category } from "@/lib/types";

const ORDER: Category[] = ["abaya", "jalamia", "prayer-mat"];

export default function CategoryGrid({ counts }: { counts: Record<string, number> }) {
  return (
    <section className="shell py-20 md:py-28">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-gold-deep">The three houses</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.1] md:text-5xl">
            Everything we make, in three rooms of the atelier.
          </h2>
        </div>
        <Link
          href="/shop"
          className="link-underline w-fit text-[0.7rem] uppercase tracking-[0.22em] text-ink/70"
        >
          View all pieces →
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-12 md:grid-rows-2">
        {ORDER.map((category, index) => {
          const meta = CATEGORY_META[category];
          const wide = index === 0;
          return (
            <Reveal
              key={category}
              delay={index * 110}
              className={
                wide
                  ? "md:col-span-7 md:row-span-2"
                  : index === 1
                    ? "md:col-span-5"
                    : "md:col-span-5"
              }
            >
              <Link
                href={`/shop?category=${category}`}
                className="card-zoom group relative block h-full overflow-hidden bg-ink"
              >
                <SmartImage
                  src={meta.image}
                  alt={meta.label}
                  wrapperClassName={`w-full ${wide ? "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[34rem]" : "aspect-[16/10] md:aspect-auto md:h-full md:min-h-[16.5rem]"}`}
                  className="brightness-[0.86] transition-[transform,filter] duration-1000 group-hover:brightness-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.28em] text-gold-light">
                      {String(counts[category] ?? 0).padStart(2, "0")} pieces · {meta.audience}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-ivory md:text-3xl">
                      {meta.label}
                    </h3>
                    {wide && (
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/75">
                        {meta.blurb}
                      </p>
                    )}
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/40 text-ivory transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
