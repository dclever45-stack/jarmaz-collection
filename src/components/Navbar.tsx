"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#collections", label: "Collections" },
    { href: "#featured", label: "Featured" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gold-200/60 bg-[#fdfaf5]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-500 to-gold-700 text-white shadow-md">
            <span className="font-serif text-lg font-bold">J</span>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-lg font-bold tracking-wider text-stone-900">
              JARMAZ
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold-600">
              Collection
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-stone-700 transition hover:text-gold-600"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="hidden rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gold-600 md:inline-block"
        >
          Order Now
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Menu"
        >
          <span
            className={`h-0.5 w-6 bg-stone-900 transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-stone-900 transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-stone-900 transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-gold-200/60 bg-[#fdfaf5] md:hidden">
          <nav className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-stone-700 transition hover:text-gold-600"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-stone-900 px-5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-gold-600"
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
