import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getRelated } from "@/db/queries";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ProductGallery from "@/components/shop/ProductGallery";
import ProductPurchase from "@/components/shop/ProductPurchase";
import { CATEGORY_META } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.tagline || product.description.slice(0, 160),
    openGraph: { title: product.name, description: product.tagline, images: [product.image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelated(product, 4);
  const meta = CATEGORY_META[product.category];

  return (
    <>
      <section className="shell pb-16 pt-28 md:pb-24 md:pt-36">
        <nav className="flex flex-wrap items-center gap-2 text-[0.63rem] uppercase tracking-[0.2em] text-stone">
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="transition-colors hover:text-ink">
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="transition-colors hover:text-ink"
          >
            {meta.short}
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <ProductGallery
            images={product.gallery.length ? product.gallery : [product.image]}
            name={product.name}
          />
          <ProductPurchase product={product} />
        </div>
      </section>

      {/* trust strip */}
      <section className="border-y border-ink/10 bg-ivory">
        <div className="shell grid gap-6 py-8 sm:grid-cols-3">
          {[
            {
              title: "Sewn to order",
              copy: "Cut in our Kano workshop, inspected under daylight lamps.",
            },
            {
              title: "Nationwide delivery",
              copy: "2–5 working days. Same-day rider dispatch inside Kano.",
            },
            {
              title: "Alterations included",
              copy: "Free fit adjustments for 30 days after delivery.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="mt-1 h-8 w-8 shrink-0 rounded-full border border-gold/50 grid place-items-center">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
              </span>
              <div>
                <p className="font-display text-base tracking-wide">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="shell py-16 md:py-24">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">Complete the look</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">You may also like</h2>
            </div>
            <Link
              href="/shop"
              className="link-underline w-fit text-[0.7rem] uppercase tracking-[0.22em] text-ink/70"
            >
              Shop everything →
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ProductCard product={item} index={index} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
