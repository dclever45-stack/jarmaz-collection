"use client";

import { useState } from "react";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Abaya — women & men", href: "/shop?category=abaya" },
      { label: "Jalamia — men & women", href: "/shop?category=jalamia" },
      { label: "Prayer Mats", href: "/shop?category=prayer-mat" },
      { label: "New arrivals", href: "/shop?sort=newest" },
      { label: "Bestsellers", href: "/shop?sort=featured" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "Our story", href: "/about" },
      { label: "The atelier", href: "/about#atelier" },
      { label: "Sizing guide", href: "/about#sizing" },
      { label: "Delivery & returns", href: "/about#delivery" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  function subscribe(event: React.FormEvent) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setState("error");
      return;
    }
    setState("done");
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #1c6b50 0%, transparent 65%)" }}
      />
      <div className="shell relative py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <p className="eyebrow text-gold">Newsletter</p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
              New drops, restocks and
              <span className="text-gold"> eid edits</span> — first.
            </h2>
            <form onSubmit={subscribe} className="mt-8 max-w-md">
              <div className="flex items-center border-b border-ivory/25 focus-within:border-gold">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state !== "idle") setState("idle");
                  }}
                  placeholder="your@email.com"
                  aria-label="Email address"
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-ivory/40"
                />
                <button
                  type="submit"
                  className="shrink-0 text-[0.68rem] uppercase tracking-[0.24em] text-gold transition-colors hover:text-gold-light"
                >
                  Join
                </button>
              </div>
              <p
                className={`mt-3 min-h-[1.25rem] text-xs transition-opacity ${
                  state === "idle" ? "opacity-0" : "opacity-100"
                } ${state === "error" ? "text-clay" : "text-emerald-light"}`}
                role="status"
              >
                {state === "done"
                  ? "JazakAllah khair — you are on the list."
                  : state === "error"
                    ? "Please enter a valid email address."
                    : ""}
              </p>
            </form>

            <div className="mt-10 flex gap-3">
              {[
                { label: "Instagram", href: site.instagram },
                { label: "TikTok", href: site.tiktok },
                { label: "Facebook", href: site.facebook },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[0.68rem] uppercase tracking-[0.2em] text-ivory/70 hover:text-gold"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="eyebrow text-gold">{column.title}</p>
                <ul className="mt-6 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-sm text-ivory/75 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="eyebrow text-gold">Visit us</p>
              <address className="mt-6 space-y-3 text-sm not-italic text-ivory/75">
                <p>{site.address}</p>
                <p>
                  <a href={`tel:${site.phone}`} className="link-underline hover:text-ivory">
                    {site.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${site.email}`} className="link-underline hover:text-ivory">
                    {site.email}
                  </a>
                </p>
                <p className="pt-2 text-ivory/55">Mon – Sat · 9am – 7pm</p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-16 hairline" />

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.68rem] uppercase tracking-[0.2em] text-ivory/50">
            <span>Pay on delivery</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>Bank transfer</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span>Worldwide shipping</span>
          </div>
          <p className="flex items-center gap-4 text-[0.7rem] text-ivory/45">
            <span>
              © {new Date().getFullYear()} {site.name}. Sewn in Kano, worn everywhere.
            </span>
            <Link
              href="/studio"
              className="link-underline text-[0.62rem] uppercase tracking-[0.2em] text-ivory/35 transition-colors hover:text-gold"
            >
              Studio
            </Link>
          </p>
        </div>
      </div>

      <a
        href={waLink(
          "As-salaam alaykum JARMAZ COLLECTION, I would like to place an order.",
        )}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-pine py-3 pl-3 pr-5 text-ivory shadow-[0_18px_40px_-12px_rgba(12,25,21,.6)] transition-transform duration-300 hover:-translate-y-1"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory/15">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
          </svg>
        </span>
        <span className="text-[0.68rem] uppercase tracking-[0.2em]">WhatsApp us</span>
      </a>
    </footer>
  );
}
