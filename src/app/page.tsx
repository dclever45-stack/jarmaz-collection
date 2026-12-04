import Link from "next/link";
import { getCatalogueStats, listProducts } from "@/db/queries";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import Atelier from "@/components/home/Atelier";
import CategoryGrid from "@/components/home/CategoryGrid";
import EidCta from "@/components/home/EidCta";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Process from "@/components/home/Process";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, stats] = await Promise.all([
    listProducts({ featuredOnly: true, limit: 8 }),
    getCatalogueStats(),
  ]);

  return (
    <>
      <Hero />
      <Marquee />

      {/* editorial intro */}
      <section className="shell py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="relative">
            <span
              aria-hidden
              className="absolute -left-4 -top-4 hidden h-full w-full border border-gold/50 sm:block"
            />
            <SmartImage
              src="/images/category-prayermat.jpg"
              alt="Folded prayer mats in the JARMAZ atelier"
              wrapperClassName="relative aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-6 right-4 hidden bg-ink px-5 py-4 text-ivory sm:block md:right-8">
              <p className="eyebrow text-gold-light">Est. 2016</p>
              <p className="mt-2 font-display text-lg">Kano, Nigeria</p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="eyebrow text-gold-deep">The house</p>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.14] md:text-[3rem]">
              We started with one sewing machine, one abaya, and a promise to our mother that
              nothing leaves the workshop half-finished.
            </h2>
            <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-stone">
              JARMAZ COLLECTION is a family business. I cut the first pattern on our sitting-room
              floor in 2016 after I could not find an abaya in Kano that fit properly and did not
              cost a month's salary. Today we are twelve tailors, one cutter and two drivers — and
              we still check every hem by hand.
            </p>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-stone">
              Alongside our women's abayas and men's jalamia we make prayer mats with real foam
              backing, because the same care you take in how you dress should extend to how you
              stand before your Lord.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <p className="font-serif text-2xl italic text-pine">Hajia Amina Jarma</p>
              <span className="hidden h-8 w-px bg-gold/50 sm:block" />
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-stone">
                Founder &amp; creative director
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CategoryGrid
        counts={{
          abaya: stats.abaya,
          jalamia: stats.jalamia,
          "prayer-mat": stats.mats,
        }}
      />

      {/* featured pieces */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="shell">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">Loved most</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.1] md:text-5xl">
                The pieces our customers reorder for their sisters.
              </h2>
            </div>
            <Link
              href="/shop"
              className="link-underline w-fit text-[0.7rem] uppercase tracking-[0.22em] text-ink/70"
            >
              All {stats.total} pieces →
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 90}>
                <ProductCard product={product} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Atelier />

      <Stats
        stats={[
          { value: stats.total, suffix: "", label: "Pieces in the current collection" },
          { value: 4800, suffix: "+", label: "Orders delivered nationwide" },
          { value: 31, suffix: "", label: "States we ship to" },
          { value: 12, suffix: "", label: "Tailors at the cutting table" },
        ]}
      />

      <Testimonials />
      <Process />
      <EidCta />
    </>
  );
}
