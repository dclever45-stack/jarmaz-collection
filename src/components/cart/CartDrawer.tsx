"use client";

import Link from "next/link";
import { useCart, lineKey } from "@/components/cart/CartProvider";
import SmartImage from "@/components/SmartImage";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export default function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, count, setQuantity, remove, clear } = useCart();

  const remaining = Math.max(0, site.freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, (subtotal / site.freeDeliveryThreshold) * 100);

  return (
    <div
      className={`fixed inset-0 z-[70] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/60 backdrop-blur-[3px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[27rem] flex-col bg-cream shadow-2xl transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <p className="eyebrow text-gold-deep">Your bag</p>
            <h2 className="mt-1 font-display text-xl tracking-wide">
              {count} {count === 1 ? "piece" : "pieces"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 rounded-full border border-gold/40 spin-slow border-dashed" />
              <div className="absolute inset-3 grid place-items-center rounded-full bg-ink text-gold">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </div>
            </div>
            <div>
              <p className="font-display text-lg">Your bag is empty</p>
              <p className="mt-2 text-sm text-stone">
                Browse the collection and add something you will wear for years.
              </p>
            </div>
            <Link href="/shop" onClick={closeCart} className="btn btn-primary">
              <span>Shop the collection</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-ink/10 bg-ivory px-6 py-4">
              <p className="text-xs text-ink/80">
                {remaining > 0 ? (
                  <>
                    Add <strong className="font-medium">{formatPrice(remaining)}</strong> more for
                    free nationwide delivery.
                  </>
                ) : (
                  <span className="text-emerald">You have unlocked free delivery. MashaAllah.</span>
                )}
              </p>
              <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-deep to-gold transition-[width] duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-ink/8 overflow-y-auto px-6">
              {lines.map((line) => {
                const key = lineKey(line);
                return (
                  <li key={key} className="flex gap-4 py-5">
                    <Link
                      href={`/shop/${line.slug}`}
                      onClick={closeCart}
                      className="shrink-0"
                      aria-label={line.name}
                    >
                      <SmartImage
                        src={line.image}
                        alt={line.name}
                        wrapperClassName="h-24 w-[4.6rem]"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[0.95rem] leading-snug">{line.name}</h3>
                        <button
                          type="button"
                          onClick={() => remove(key)}
                          aria-label={`Remove ${line.name}`}
                          className="shrink-0 text-stone/60 transition-colors hover:text-clay"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13" />
                          </svg>
                        </button>
                      </div>
                      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.14em] text-stone">
                        {[line.size, line.color].filter(Boolean).join(" · ") || "One size"}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-ink/20">
                          <button
                            type="button"
                            onClick={() => setQuantity(key, line.quantity - 1)}
                            className="px-2.5 py-1 text-stone transition-colors hover:bg-ink hover:text-ivory"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="tabular min-w-8 text-center text-sm">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(key, line.quantity + 1)}
                            className="px-2.5 py-1 text-stone transition-colors hover:bg-ink hover:text-ivory"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <p className="tabular text-sm font-medium">
                          {formatPrice(line.price * line.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-ink/10 px-6 py-5">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-stone">Subtotal</dt>
                  <dd className="tabular font-medium">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone">Delivery</dt>
                  <dd className="text-stone">
                    {remaining > 0 ? formatPrice(site.deliveryFee) : "Free"}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2">
                <Link href="/checkout" onClick={closeCart} className="btn btn-gold w-full">
                  <span>Checkout · {formatPrice(subtotal)}</span>
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    `As-salaam alaykum, I would like to order:\n${lines
                      .map(
                        (l) =>
                          `• ${l.quantity} × ${l.name}${l.size ? ` (${l.size})` : ""}${
                            l.color ? ` – ${l.color}` : ""
                          }`,
                      )
                      .join("\n")}\nTotal: ${formatPrice(subtotal)}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline w-full"
                >
                  <span>Order via WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={clear}
                className="mt-3 w-full text-center text-[0.65rem] uppercase tracking-[0.2em] text-stone/70 transition-colors hover:text-clay"
              >
                Clear bag
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
