"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop?category=abaya", label: "Abaya" },
  { href: "/shop?category=jalamia", label: "Jalamia" },
  { href: "/shop?category=prayer-mat", label: "Prayer Mats" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

function Icon({ name }: { name: "bag" | "menu" | "close" | "search" }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "bag")
    return (
      <svg {...common}>
        <path d="M6 8h12l-1 12H7L6 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    );
  if (name === "search")
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-3.6-3.6" />
      </svg>
    );
  if (name === "menu")
    return (
      <svg {...common}>
        <path d="M3 7h18M3 12h18M3 17h12" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export default function Header() {
  const { count, openCart, ready } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!ready || count === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 420);
    return () => window.clearTimeout(t);
  }, [count, ready]);

  const dark = pathname === "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "bg-cream/95 backdrop-blur-md border-b border-ink/10 text-ink"
            : dark
              ? "bg-transparent text-ivory"
              : "bg-cream/80 backdrop-blur-sm text-ink border-b border-ink/5"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6 py-4 md:py-5">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden -ml-2 p-2 transition-opacity hover:opacity-60"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>

          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-[1.15rem] md:text-[1.4rem] tracking-[0.28em]">
              JARMAZ
            </span>
            <span
              className={`mt-1 text-[0.55rem] tracking-[0.52em] uppercase ${
                scrolled || !dark ? "text-gold-deep" : "text-gold-light"
              }`}
            >
              Collection
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-[0.7rem] uppercase tracking-[0.22em] opacity-80 transition-opacity hover:opacity-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <Link
              href="/shop"
              aria-label="Search the collection"
              className="hidden md:inline-flex p-2 transition-opacity hover:opacity-60"
            >
              <Icon name="search" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className={`relative inline-flex items-center gap-2 p-2 transition-transform duration-300 hover:opacity-70 ${
                bump ? "scale-110" : "scale-100"
              }`}
              aria-label={`Open bag, ${count} items`}
            >
              <Icon name="bag" />
              <span
                className={`absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-medium text-ink transition-all duration-300 ${
                  ready && count > 0 ? "scale-100 opacity-100" : "scale-0 opacity-0"
                } ${bump ? "pulse-ring" : ""}`}
              >
                {count}
              </span>
            </button>
          </div>
        </div>

        <div
          className={`h-px origin-left bg-gold transition-transform duration-700 ${
            scrolled ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-500 ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-ink/95 backdrop-blur-sm" />
        <nav className="relative flex h-full flex-col justify-center gap-2 px-8">
          {NAV.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-baseline gap-4 border-b border-ivory/10 py-4 text-ivory"
              style={{
                transitionDelay: `${index * 60}ms`,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
                transition: "transform .7s cubic-bezier(.16,1,.3,1), opacity .7s ease",
              }}
            >
              <span className="font-body text-[0.6rem] tracking-[0.3em] text-gold">
                0{index + 1}
              </span>
              <span className="font-display text-2xl tracking-[0.12em]">{item.label}</span>
            </Link>
          ))}
          <a
            href="https://wa.me/2348031234567"
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold mt-8 w-fit"
          >
            <span>Order on WhatsApp</span>
          </a>
        </nav>
      </div>
    </>
  );
}
