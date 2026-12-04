"use client";

import { useCart } from "@/components/cart/CartProvider";
import SmartImage from "@/components/SmartImage";

export default function Toaster() {
  const { toasts, dismissToast, openCart } = useCart();

  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex flex-col items-center gap-2 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="toast-in pointer-events-auto flex w-full max-w-sm items-center gap-4 border border-gold/30 bg-ink/95 px-4 py-3 text-ivory shadow-2xl backdrop-blur"
        >
          {toast.image && (
            <SmartImage
              src={toast.image}
              alt=""
              wrapperClassName="h-14 w-12 shrink-0 border border-ivory/15"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-display text-[0.95rem] tracking-wide text-gold-light">
              {toast.title}
            </p>
            {toast.body && <p className="truncate text-xs text-ivory/70">{toast.body}</p>}
          </div>
          <button
            type="button"
            onClick={() => {
              dismissToast(toast.id);
              openCart();
            }}
            className="shrink-0 border border-ivory/30 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.18em] transition-colors hover:bg-gold hover:text-ink"
          >
            View bag
          </button>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss"
            className="shrink-0 text-ivory/50 transition-colors hover:text-ivory"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
