import Link from "next/link";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import Marquee from "@/components/home/Marquee";
import { site } from "@/lib/site";

export const metadata = {
  title: "Our story",
  description:
    "How JARMAZ COLLECTION grew from one sewing machine in a Kano sitting room to a twelve-tailor atelier making abayas, jalamias and prayer mats.",
};

const VALUES = [
  {
    title: "Modesty without compromise",
    copy: "Every silhouette is drafted for full coverage first, then styled. Nothing in the collection is see-through, clingy or short.",
  },
  {
    title: "Honest prices",
    copy: "We buy fabric directly from importers in Kano and cut in-house, so you pay for cloth and skill — not a showroom in Lekki.",
  },
  {
    title: "Made by hand, checked twice",
    copy: "A cutter, a tailor and a finisher each sign the label inside your piece. If one of them is not proud of it, it does not ship.",
  },
  {
    title: "Every tenth mat is given",
    copy: "For every ten prayer mats we sell, one goes to a madrasah or a new Muslim who cannot afford one. 212 donated so far.",
  },
];

const TIMELINE = [
  {
    year: "2016",
    title: "One machine, one abaya",
    copy: "Hajia Amina cuts her first pattern on the sitting-room floor and sells twelve abayas at Farm Centre market in a single Saturday.",
  },
  {
    year: "2018",
    title: "The shop on Ahmadu Bello Way",
    copy: "We open a two-room shop and add men's jalamia after customers keep asking whether we can dress their husbands too.",
  },
  {
    year: "2020",
    title: "Nationwide, by force of necessity",
    copy: "During the lockdown we start delivering by courier to every state and pass our thousandth order — mostly abayas for Ramadan.",
  },
  {
    year: "2022",
    title: "The prayer mat line",
    copy: "Tired of thin, slippery mats, we design our own with a memory-foam core. The first bulk order comes from a madrasah in Zaria.",
  },
  {
    year: "2024",
    title: "Embroidery comes in-house",
    copy: "We move zari embroidery onto wooden frames in the workshop, cut waiting times in half, and ship our first order to Dubai.",
  },
  {
    year: "2026",
    title: "This website",
    copy: "Twelve tailors, two drivers, one cutter — and now a shop you can browse at 2am and reserve a piece before we wake up.",
  },
];

const SIZE_TABLES = [
  {
    title: "Women's abaya",
    head: ["Size", "Bust", "Waist", "Length"],
    rows: [
      ["52", '42"', '40"', "135cm"],
      ["54", '44"', '42"', "138cm"],
      ["56", '46"', '44"', "140cm"],
      ["58", '48"', '46"', "142cm"],
      ["60", '50"', '48"', "144cm"],
    ],
  },
  {
    title: "Men's jalamia",
    head: ["Size", "Chest", "Shoulder", "Length"],
    rows: [
      ["M", '42"', '18"', "130cm"],
      ["L", '44"', '18.5"', "134cm"],
      ["XL", '46"', '19"', "138cm"],
      ["XXL", '48"', '19.5"', "142cm"],
    ],
  },
  {
    title: "Prayer mats",
    head: ["Size", "Width", "Length", "Weight"],
    rows: [
      ["Compact", "65cm", "100cm", "0.3kg"],
      ["Standard", "80cm", "120cm", "1.4kg"],
      ["Grand", "100cm", "150cm", "2.1kg"],
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-32 text-ivory md:pt-40">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/category-jalamia.jpg"
            alt=""
            aria-hidden
            className="kenburns h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />
        </div>
        <div className="shell relative pb-16 md:pb-24">
          <p className="eyebrow text-gold-light">Our story · since 2016</p>
          <h1 className="mt-6 max-w-3xl font-display text-[2.6rem] leading-[1.05] md:text-[4.4rem]">
            A family atelier in Kano, sewing dignity one hem at a time.
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
            JARMAZ COLLECTION began because our founder could not find an abaya in Kano that both
            fit properly and cost less than a month's salary. Ten years later we still cut every
            pattern by hand.
          </p>
        </div>
      </section>

      <Marquee reverse />

      {/* founder */}
      <section className="shell py-20 md:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative">
              <SmartImage
                src="/images/hero.jpg"
                alt="Hajia Amina Jarma, founder of JARMAZ COLLECTION, in the atelier"
                wrapperClassName="aspect-[4/5] w-full"
              />
              <span
                aria-hidden
                className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold/50 sm:block"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow text-gold-deep">From the founder</p>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.15] md:text-[2.8rem]">
                “I wanted my mother to be able to buy something beautiful without apologising for
                the price.”
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-stone">
                <p>
                  My name is Amina Jarma. I learned to sew from my grandmother, who made all our
                  Eid clothes, and I studied garment technology at Kano State Polytechnic before
                  working three years in a Lagos fashion house that taught me how a proper pattern
                  is drafted.
                </p>
                <p>
                  When I came home, every abaya I could find was either imported and expensive, or
                  cheaply cut and badly finished. So I made my own — and then my sisters wanted
                  one, and then their friends, and then their husbands asked whether we could make
                  them jalamias too.
                </p>
                <p>
                  Today we are twelve tailors, one cutter and two drivers. We still argue about
                  hems. We still refuse to ship a piece that any of us would not wear ourselves.
                  And we still keep the prices honest, because the women who first trusted us are
                  still our customers.
                </p>
              </div>

              <div className="mt-9 flex items-center gap-5">
                <p className="font-serif text-2xl italic text-pine">Amina Jarma</p>
                <span className="h-8 w-px bg-gold/50" />
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-stone">
                  Founder &amp; creative director
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-deep">What we refuse to compromise on</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-5xl">
              Four rules we have never broken.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {VALUES.map((value, index) => (
              <Reveal
                key={value.title}
                delay={index * 90}
                className="group bg-cream p-8 transition-colors duration-500 hover:bg-ink hover:text-ivory"
              >
                <span className="font-serif text-4xl italic text-gold-deep/60 transition-colors duration-500 group-hover:text-gold-light">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-xl tracking-wide md:text-2xl">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone transition-colors duration-500 group-hover:text-ivory/70">
                  {value.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="shell py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold-deep">Ten years, six turning points</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-5xl">
            From the sitting-room floor to twelve tailors.
          </h2>
        </Reveal>

        <ol className="relative mt-14 space-y-10 border-l border-gold/40 pl-8 md:pl-12">
          {TIMELINE.map((entry, index) => (
            <Reveal as="li" key={entry.year} delay={index * 70} className="relative">
              <span
                aria-hidden
                className="absolute -left-[2.42rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-gold bg-cream md:-left-[3.42rem]"
              >
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
              </span>
              <p className="font-display text-2xl text-pine">{entry.year}</p>
              <h3 className="mt-2 font-display text-xl tracking-wide">{entry.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">{entry.copy}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* sizing */}
      <section id="sizing" className="scroll-mt-28 bg-ivory py-20 md:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-deep">Sizing guide</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-5xl">
              Measure once, wear for years.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-stone">
              Use a soft tape. For abayas, measure around the fullest part of the bust with the
              tape flat but not tight, and from the high point of the shoulder to where you want the
              hem to fall. Between two sizes? Take the larger.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SIZE_TABLES.map((table, index) => (
              <Reveal key={table.title} delay={index * 90}>
                <div className="border border-ink/12 bg-cream">
                  <div className="border-b border-ink/10 px-5 py-4">
                    <h3 className="font-display text-lg tracking-wide">{table.title}</h3>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink/8">
                        {table.head.map((cell) => (
                          <th
                            key={cell}
                            className="px-5 py-3 text-[0.6rem] uppercase tracking-[0.16em] text-stone"
                          >
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-ink/6 last:border-0">
                          {row.map((cell, i) => (
                            <td
                              key={`${row[0]}-${cell}`}
                              className={`px-5 py-3 ${i === 0 ? "font-medium" : "text-stone"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* delivery */}
      <section id="delivery" className="shell scroll-mt-28 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-deep">Delivery &amp; returns</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-[2.8rem]">
              Packed properly, sent quickly, exchanged without a fight.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-stone">
              {site.deliveryNote} Every piece travels folded in a reusable cotton garment bag with
              a care card, pressed and checked the morning it leaves.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              {[
                "Kano: same-day rider delivery, ₦1,500",
                "Nationwide: 2–5 working days by GIG, ₦3,500",
                "International: 7–14 days by DHL, quoted per order",
                "Free delivery on orders above ₦150,000",
              ].map((line) => (
                <li key={line} className="flex gap-3 border-b border-ink/8 pb-4">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={130}>
            <div className="border border-ink/12 bg-ivory p-8">
              <h3 className="font-display text-2xl">Returns &amp; exchanges</h3>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                If the size is wrong, message us within 14 days and we will exchange it — unworn,
                with the garment bag and care card. Inside Kano we collect it ourselves at no cost.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Alterations are free for 30 days after delivery: hems shortened, waists taken in,
                sleeves adjusted. Made-to-measure pieces are final sale unless we made an error,
                which we will fix at our cost.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  <span>Start a return</span>
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* faq */}
      <section className="bg-cream py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-deep">Questions we hear daily</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-[2.8rem]">
              Everything else you wanted to ask.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-stone">
              Still unsure? Message us — a real person in the workshop answers, usually within ten
              minutes during opening hours.
            </p>
            <Link href="/contact" className="btn btn-outline mt-8">
              <span>Contact the atelier</span>
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-pine py-20 text-ivory md:py-28">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl font-display text-4xl leading-[1.08] md:text-[3rem]">
              Come and see the cloth before you buy it.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ivory/75">
              The shop is open Monday to Saturday. Tea is always on, and the tailors are usually
              happy to show you how a hem is rolled.
            </p>
          </div>
          <Link href="/shop" className="btn btn-gold shrink-0">
            <span>Shop the collection</span>
          </Link>
        </div>
      </section>
    </>
  );
}
