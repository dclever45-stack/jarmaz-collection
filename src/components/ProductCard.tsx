"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import SmartImage from "@/components/SmartImage";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductCard({
  product,
  index = 0,
  compact = false,
}: {
  product: Product;
  index?: number;
  compact?: boolean;
}) {
  const { add, openCart } = useCart();
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  return (
    <article
      className="group relative flex flex-col"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="card-zoom relative block overflow-hidden bg-ink/5"
        aria-label={product.name}
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          wrapperClassName={`w-full ${compact ? "aspect-[4/5]" : "aspect-[3/4]"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span className="bg-ink/85 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-clay px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-cream">
              −{discount}%
            </span>
          )}
        </div>

        <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 text-center text-[0.62rem] uppercase tracking-[0.22em] text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View piece
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.05rem] leading-snug tracking-wide">
            <Link href={`/shop/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <div className="shrink-0 text-right">
            <p className="tabular text-sm font-medium">{formatPrice(product.price)}</p>
            {product.compareAtPrice && (
              <p className="tabular text-xs text-stone/70 line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            )}
          </div>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-stone">{product.tagline}</p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                title={color}
                className="h-3 w-3 rounded-full border border-ink/15"
                style={{ background: colorSwatch(color) }}
              />
            ))}
            <span className="ml-1 text-[0.65rem] text-stone/80">
              {product.colors.length} {product.colors.length === 1 ? "shade" : "shades"}
            </span>
          </div>

          <div className="flex items-center gap-2 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <button
              type="button"
              onClick={() => add({ ...baseLine(product) })}
              className="border border-ink/25 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              Add to bag
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open bag"
              className="hidden border border-ink/25 p-1.5 transition-colors hover:border-ink hover:bg-ink hover:text-ivory sm:grid"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function baseLine(product: Product) {
  return {
    slug: product.slug,
    name: product.name,
    image: product.image,
    price: product.price,
    size: product.sizes[0] ?? null,
    color: product.colors[0] ?? null,
  };
}

const SWATCHES: Record<string, string> = {
  "Midnight Black": "#101314",
  Black: "#131313",
  "Jet Black": "#0b0b0c",
  Charcoal: "#3a3d40",
  "Slate Grey": "#5c6670",
  "Bottle Green": "#14503c",
  Emerald: "#1c6b50",
  "Forest Green": "#1f4d34",
  "Deep Maroon": "#5d1f24",
  Maroon: "#6b2730",
  Plum: "#5a3550",
  Lavender: "#b6a9cf",
  Ivory: "#f3ecdc",
  Cream: "#efe6d2",
  "Pearl White": "#f7f5f0",
  White: "#fbfbf9",
  "Sky Blue": "#a8c8e0",
  Sand: "#d8c6a4",
  Stone: "#b6ab97",
  Olive: "#6f6a45",
  "Olive Stripe": "#8a8556",
  "Sand Stripe": "#d6c6a4",
  Blush: "#e2c3bb",
  Navy: "#22304a",
  "Royal Blue": "#27408b",
  "Black & Gold": "#141414",
  "Ivory & Gold": "#efe6cf",
  "Deep Red": "#7b1f22",
  Clay: "#a85b3c",
};

export function colorSwatch(name: string) {
  return SWATCHES[name] ?? "#c9bda3";
}
