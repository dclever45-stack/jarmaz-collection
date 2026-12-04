import Link from "next/link";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";

export default function EidCta() {
  return (
    <section className="relative overflow-hidden bg-pine">
      <div className="grid lg:grid-cols-2">
        <Reveal className="relative min-h-[22rem] lg:min-h-[32rem]">
          <SmartImage
            src="/images/p-zaynab-abaya.jpg"
            alt="Zaynab embroidered abaya in bottle green"
            wrapperClassName="h-full w-full"
            className="scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-pine/70" />
        </Reveal>

        <div className="relative flex flex-col justify-center px-6 py-16 text-ivory md:px-14 lg:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #c8a45c 0%, transparent 65%)" }}
          />
          <Reveal delay={120}>
            <p className="eyebrow text-gold-light">The Eid edit · pre-order open</p>
            <h2 className="mt-5 max-w-lg font-display text-4xl leading-[1.08] md:text-[3.2rem]">
              Hand embroidery takes three days per piece. Pre-order early.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/75">
              Our embroidered abayas and grand jubbahs are cut only after you order, which is why
              they fit so well — and why we stop taking orders two weeks before Eid. Reserve your
              size now and pay a 50% deposit to hold your slot.
            </p>
            <ul className="mt-8 grid gap-3 text-sm text-ivory/85 sm:grid-cols-2">
              {[
                "Deposit holds your cutting slot",
                "Free alterations for 30 days",
                "Gift wrapping on request",
                "Group orders: 5+ at trade price",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/shop?category=abaya" className="btn btn-gold">
                <span>Shop abayas</span>
              </Link>
              <Link href="/shop?category=jalamia" className="btn btn-outline-light">
                <span>Shop jalamia</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
