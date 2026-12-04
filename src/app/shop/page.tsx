import Link from "next/link";
import { Suspense } from "react";
import { listProducts } from "@/db/queries";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ShopFilters from "@/components/shop/ShopFilters";
import { CATEGORY_META, type Category, type Gender } from "@/lib/types";

export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

const PRICE_BANDS: Record<string, { min?: number; max?: number }> = {
  all: {},
  "under-30": { max: 29999 },
  "30-50": { min: 30000, max: 50000 },
  "over-50": { min: 50001 },
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const category = first(sp.category) as (Category | "all") | undefined;
  const meta = category && category !== "all" ? CATEGORY_META[category] : null;
  return {
    title: meta ? `${meta.label} — Shop` : "Shop the collection",
    description: meta
      ? meta.blurb
      : "Browse every abaya, jalamia and prayer mat in the JARMAZ COLLECTION atelier.",
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const category = (first(sp.category) ?? "all") as Category | "all";
  const gender = (first(sp.gender) ?? "all") as Gender | "all";
  const search = first(sp.q) ?? "";
  const sort = (first(sp.sort) ?? "featured") as
    | "featured"
    | "price-asc"
    | "price-desc"
    | "newest";
  const band = PRICE_BANDS[first(sp.price) ?? "all"] ?? {};

  const items = await listProducts({
    category,
    gender,
    search,
    sort,
    minPrice: band.min,
    maxPrice: band.max,
    limit: 60,
  });

  const meta = category !== "all" ? CATEGORY_META[category] : null;

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-32 text-ivory md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(70% 90% at 20% 0%, rgba(28,107,80,.6) 0%, transparent 60%), radial-gradient(50% 70% at 90% 100%, rgba(200,164,92,.25) 0%, transparent 60%)",
          }}
        />
        <div className="shell relative pb-12 md:pb-16">
          <nav className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/50">
            <Link href="/" className="transition-colors hover:text-gold-light">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold-light">{meta ? meta.short : "Shop"}</span>
          </nav>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-gold-light">
                {meta ? `${items.length} pieces` : "The full collection"}
              </p>
              <h1 className="mt-4 font-display text-[2.6rem] leading-[1.05] md:text-6xl">
                {meta ? meta.label : "Shop everything we make"}
              </h1>
            </div>
            {meta && <p className="max-w-sm text-sm leading-relaxed text-ivory/70">{meta.blurb}</p>}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {(["all", "abaya", "jalamia", "prayer-mat"] as const).map((value) => {
              const label =
                value === "all" ? "Everything" : CATEGORY_META[value as Category].short;
              const active = category === value;
              return (
                <Link
                  key={value}
                  href={value === "all" ? "/shop" : `/shop?category=${value}`}
                  className={`border px-4 py-2 text-[0.66rem] uppercase tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? "border-gold bg-gold text-ink"
                      : "border-ivory/25 text-ivory/75 hover:border-gold-light hover:text-gold-light"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="h-16 border-b border-ink/10 bg-cream" />}>
        <ShopFilters resultCount={items.length} />
      </Suspense>

      <section className="shell py-14 md:py-20">
        {items.length === 0 ? (
          <div className="mx-auto max-w-lg py-20 text-center">
            <p className="font-display text-3xl">Nothing matches that yet.</p>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              We may still have it in the workshop, or we can make it for you. Send us a photo of
              what you have in mind on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                <span>Clear filters</span>
              </Link>
              <a
                href="https://wa.me/2348031234567"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 70}>
                <ProductCard product={product} index={index} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {items.length > 0 && (
        <section className="border-t border-ink/10 bg-ivory py-14">
          <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl md:text-3xl">
                Cannot find your size or shade?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">
                Every piece in the collection can be made to measure. Send your measurements and
                we will cut it for you in 7–10 days.
              </p>
            </div>
            <Link href="/contact" className="btn btn-outline shrink-0">
              <span>Request made-to-measure</span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
