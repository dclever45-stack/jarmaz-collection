"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";

const CATEGORIES = [
  { value: "all", label: "All pieces" },
  { value: "abaya", label: "Abaya" },
  { value: "jalamia", label: "Jalamia" },
  { value: "prayer-mat", label: "Prayer mats" },
];

const GENDERS = [
  { value: "all", label: "Everyone" },
  { value: "female", label: "Women" },
  { value: "male", label: "Men" },
  { value: "unisex", label: "Unisex" },
];

const PRICES = [
  { value: "all", label: "Any price", min: undefined, max: undefined },
  { value: "under-30", label: `Under ${formatPrice(30000)}`, min: undefined, max: 29999 },
  { value: "30-50", label: `${formatPrice(30000)} – ${formatPrice(50000)}`, min: 30000, max: 50000 },
  { value: "over-50", label: `Above ${formatPrice(50000)}`, min: 50001, max: undefined },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3 py-1.5 text-[0.66rem] uppercase tracking-[0.16em] transition-all duration-300 ${
        active
          ? "border-ink bg-ink text-ivory"
          : "border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export default function ShopFilters({ resultCount }: { resultCount: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [panelOpen, setPanelOpen] = useState(false);

  const category = params.get("category") ?? "all";
  const gender = params.get("gender") ?? "all";
  const price = params.get("price") ?? "all";
  const sort = params.get("sort") ?? "featured";

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([key, value]) => {
      if (!value || value === "all" || value === "") next.delete(key);
      else next.set(key, value);
    });
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  useEffect(() => {
    const id = window.setTimeout(() => {
      if ((params.get("q") ?? "") !== query.trim()) update({ q: query.trim() || null });
    }, 320);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const activeCount = [category, gender, price, params.get("q")].filter(
    (value) => value && value !== "all",
  ).length;

  return (
    <div className="border-y border-ink/10 bg-cream/95 backdrop-blur">
      <div className="shell flex flex-wrap items-center gap-4 py-4">
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="inline-flex items-center gap-2 border border-ink/20 px-3 py-1.5 text-[0.66rem] uppercase tracking-[0.16em] transition-colors hover:border-ink lg:hidden"
          aria-expanded={panelOpen}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 7h16M7 12h10M10 17h4" />
          </svg>
          Filters{activeCount ? ` (${activeCount})` : ""}
        </button>

        <div className="relative order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:max-w-xs">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search abaya, kaftan, mat…"
            aria-label="Search products"
            className="w-full border border-ink/20 bg-transparent py-2 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-stone/70 focus:border-gold-deep"
          />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <p className="hidden text-[0.68rem] uppercase tracking-[0.18em] text-stone sm:block">
            <span className="tabular text-ink">{resultCount}</span>{" "}
            {resultCount === 1 ? "piece" : "pieces"}
          </p>
          <label className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.16em] text-stone">
            <span className="hidden sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="border border-ink/20 bg-cream px-2 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-ink outline-none transition-colors focus:border-gold-deep"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 lg:max-h-96 lg:opacity-100 ${
          panelOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="shell grid gap-6 border-t border-ink/10 py-6 md:grid-cols-3">
          <div>
            <p className="eyebrow text-gold-deep">Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((option) => (
                <Chip
                  key={option.value}
                  active={category === option.value}
                  onClick={() => update({ category: option.value })}
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-gold-deep">Made for</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GENDERS.map((option) => (
                <Chip
                  key={option.value}
                  active={gender === option.value}
                  onClick={() => update({ gender: option.value })}
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-gold-deep">Price</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {PRICES.map((option) => (
                <Chip
                  key={option.value}
                  active={price === option.value}
                  onClick={() => {
                    const found = PRICES.find((p) => p.value === option.value);
                    update({ price: found ? found.value : null });
                  }}
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.replace("/shop", { scroll: false });
              }}
              className="w-fit text-[0.66rem] uppercase tracking-[0.18em] text-clay underline-offset-4 hover:underline md:col-span-3"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
