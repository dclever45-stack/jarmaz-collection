import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold-200/60 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-md">
                <span className="font-serif text-lg font-bold">J</span>
              </div>
              <div className="leading-tight">
                <div className="font-serif text-lg font-bold tracking-wider text-white">
                  JARMAZ
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
                  Collection
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Premium Islamic fashion and prayer essentials. Elegantly crafted
              Abayas, Jalamias, and luxury prayer mats for the modern believer.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              Shop
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="#collections" className="hover:text-gold-400">
                  Women's Abayas
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-gold-400">
                  Men's Jalamias
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-gold-400">
                  Prayer Mats
                </Link>
              </li>
              <li>
                <Link href="#featured" className="hover:text-gold-400">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="#about" className="hover:text-gold-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-gold-400">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-gold-400">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-gold-400">
                  Custom Orders
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              Connect
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>📞 +234 800 000 0000</li>
              <li>✉️ info@jarmazcollection.com</li>
              <li>📍 Kano, Nigeria</li>
              <li className="flex gap-3 pt-2">
                <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-700 transition hover:border-gold-400 hover:text-gold-400">
                  f
                </span>
                <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-700 transition hover:border-gold-400 hover:text-gold-400">
                  ig
                </span>
                <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-700 transition hover:border-gold-400 hover:text-gold-400">
                  tw
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} JARMAZ COLLECTION. All rights reserved.
          </p>
          <p className="italic">
            "And establish prayer. Indeed, prayer prohibits immorality and
            wrongdoing." — Qur'an 29:45
          </p>
        </div>
      </div>
    </footer>
  );
}
