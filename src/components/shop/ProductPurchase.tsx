"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { colorSwatch } from "@/components/ProductCard";
import { formatPrice } from "@/lib/format";
import { site, waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

const SIZE_GUIDES: Record<string, { head: string[]; rows: string[][] }> = {
  abaya: {
    head: ["Size", "Bust", "Waist", "Length"],
    rows: [
      ["52", "42\"", "40\"", "135cm"],
      ["54", "44\"", "42\"", "138cm"],
      ["56", "46\"", "44\"", "140cm"],
      ["58", "48\"", "46\"", "142cm"],
      ["60", "50\"", "48\"", "144cm"],
      ["62", "52\"", "50\"", "146cm"],
    ],
  },
  jalamia: {
    head: ["Size", "Chest", "Shoulder", "Length"],
    rows: [
      ["M", "42\"", "18\"", "130cm"],
      ["L", "44\"", "18.5\"", "134cm"],
      ["XL", "46\"", "19\"", "138cm"],
      ["XXL", "48\"", "19.5\"", "142cm"],
    ],
  },
  "prayer-mat": {
    head: ["Size", "Width", "Length", "Weight"],
    rows: [
      ["Compact", "65cm", "100cm", "0.3kg"],
      ["Standard", "80cm", "120cm", "1.4kg"],
      ["Grand", "100cm", "150cm", "2.1kg"],
    ],
  },
};

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-ink/12">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="font-display text-[1.02rem] tracking-wide">{title}</span>
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/20 transition-transform duration-500 ${
            open ? "rotate-45 border-gold-deep text-gold-deep" : ""
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows,opacity] duration-500"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="pb-6 text-sm leading-relaxed text-stone">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPurchase({ product }: { product: Product }) {
  const { add, openCart } = useCart();
  const [size, setSize] = useState<string | null>(product.sizes[0] ?? null);
  const [color, setColor] = useState<string | null>(product.colors[0] ?? null);
  const [quantity, setQuantity] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const guide = SIZE_GUIDES[product.category];
  const discount = useMemo(() => {
    if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0;
    return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100);
  }, [product.price, product.compareAtPrice]);

  const whatsappMessage = `As-salaam alaykum, I would like to order ${quantity} × ${product.name}${
    size ? ` (size ${size})` : ""
  }${color ? ` in ${color}` : ""}. Price ${formatPrice(product.price * quantity)}.`;

  function handleAdd() {
    add(
      {
        slug: product.slug,
        name: product.name,
        image: product.image,
        price: product.price,
        size,
        color,
      },
      quantity,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2">
        {product.badge && (
          <span className="bg-ink px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-gold-light">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="bg-clay px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-cream">
            Save {discount}%
          </span>
        )}
        <span className="text-[0.62rem] uppercase tracking-[0.2em] text-emerald">
          {product.stock > 4 ? "In stock · ships today" : `Only ${product.stock} left`}
        </span>
      </div>

      <h1 className="mt-5 font-display text-[2.2rem] leading-[1.08] md:text-[2.9rem]">
        {product.name}
      </h1>
      <p className="mt-3 font-serif text-xl italic text-pine">{product.tagline}</p>

      <div className="mt-6 flex items-baseline gap-3">
        <span className="tabular font-display text-3xl">{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <span className="tabular text-sm text-stone line-through">
            {formatPrice(product.compareAtPrice)}
          </span>
        )}
      </div>

      {/* colours */}
      {product.colors.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-[0.66rem] uppercase tracking-[0.2em] text-stone">
              Shade — <span className="text-ink">{color ?? product.colors[0]}</span>
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {product.colors.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setColor(option)}
                aria-label={option}
                aria-pressed={color === option}
                className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 ${
                  color === option
                    ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-cream"
                    : "border-ink/20 hover:border-ink/60"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-ink/10"
                  style={{ background: colorSwatch(option) }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* sizes */}
      {product.sizes.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-[0.66rem] uppercase tracking-[0.2em] text-stone">
              Size — <span className="text-ink">{size ?? "select"}</span>
            </p>
            {guide && (
              <button
                type="button"
                onClick={() => setGuideOpen((v) => !v)}
                className="link-underline text-[0.66rem] uppercase tracking-[0.18em] text-gold-deep"
              >
                Size guide
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                aria-pressed={size === option}
                className={`min-w-[3.4rem] border px-3 py-2 text-[0.72rem] uppercase tracking-[0.14em] transition-all duration-300 ${
                  size === option
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/20 text-ink/75 hover:border-ink"
                }`}
              >
                {option.length > 12 ? option.split(" ")[0] : option}
              </button>
            ))}
          </div>

          {guide && (
            <div
              className="grid transition-[grid-template-rows,opacity] duration-500"
              style={{ gridTemplateRows: guideOpen ? "1fr" : "0fr", opacity: guideOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <div className="mt-5 overflow-x-auto border border-ink/12 bg-ivory">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-ink/12">
                        {guide.head.map((cell) => (
                          <th
                            key={cell}
                            className="px-3 py-2.5 text-[0.6rem] uppercase tracking-[0.16em] text-stone"
                          >
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-ink/6 last:border-0">
                          {row.map((cell, i) => (
                            <td
                              key={`${row[0]}-${cell}`}
                              className={`px-3 py-2.5 ${i === 0 ? "font-medium" : "text-stone"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-ink/10 px-3 py-2.5 text-[0.68rem] text-stone">
                    Between two sizes? Take the larger — modest wear should never pull at the
                    shoulder.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* quantity + actions */}
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center border border-ink/20">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-3.5 text-stone transition-colors hover:bg-ink hover:text-ivory"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="tabular min-w-10 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="px-4 py-3.5 text-stone transition-colors hover:bg-ink hover:text-ivory"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`btn flex-1 min-w-[12rem] ${added ? "btn-gold" : "btn-primary"}`}
        >
          <span>{added ? "Added ✓" : `Add to bag · ${formatPrice(product.price * quantity)}`}</span>
        </button>

        <button
          type="button"
          onClick={openCart}
          className="border border-ink/20 px-4 py-3.5 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          aria-label="View bag"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M6 8h12l-1 12H7L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </button>
      </div>

      <a href={waLink(whatsappMessage)} target="_blank" rel="noreferrer" className="btn btn-outline mt-3 w-full">
        <span>Order this on WhatsApp</span>
      </a>

      {/* delivery box */}
      <div className="mt-8 border border-gold/35 bg-ivory p-5">
        <ul className="space-y-3 text-sm text-ink/85">
          {[
            site.deliveryNote,
            "Pay on delivery in Kano, Kaduna and Abuja. Bank transfer elsewhere.",
            "Free alterations within 30 days of delivery.",
          ].map((line) => (
            <li key={line} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* accordions */}
      <div className="mt-10 border-b border-ink/12">
        <Accordion title="Description" defaultOpen>
          <p>{product.description}</p>
        </Accordion>
        <Accordion title="Details & fit">
          <ul className="space-y-2">
            {product.details.map((detail) => (
              <li key={detail} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-deep" />
                {detail}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Fabric & care">
          <p>
            <span className="font-medium text-ink">Fabric:</span> {product.fabric}
          </p>
          <p className="mt-2">
            <span className="font-medium text-ink">Care:</span> {product.care}
          </p>
        </Accordion>
        <Accordion title="Delivery & returns">
          <p>
            Orders placed before 2pm are dispatched the same working day from Kano. Delivery takes
            2–5 working days nationwide and 7–14 days internationally.
          </p>
          <p className="mt-2">
            If the size is wrong, exchange it within 14 days — unworn, with the garment bag. We
            cover the return courier inside Kano.
          </p>
        </Accordion>
      </div>
    </div>
  );
}
