import Link from "next/link";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";

const STEPS = [
  {
    number: "01",
    title: "Cutting",
    copy: "Patterns are drawn by hand on butter paper, then cut with shears — never a laser. Our head cutter, Malam Sani, has 26 years at the table.",
    image: "/images/category-abaya.jpg",
  },
  {
    number: "02",
    title: "Stitching",
    copy: "Every seam is French-seamed and pressed open. Embroidery is worked on a wooden frame, one motif at a time, in metallic zari thread.",
    image: "/images/category-jalamia.jpg",
  },
  {
    number: "03",
    title: "Finishing",
    copy: "Buttons are sewn by hand, hems rolled, and each piece inspected under daylight lamps before it is folded into a cotton garment bag.",
    image: "/images/category-prayermat.jpg",
  },
];

export default function Atelier() {
  return (
    <section id="atelier" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start">
          <Reveal>
            <p className="eyebrow text-gold-deep">Inside the atelier</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] md:text-[3.4rem]">
              Three hands touch every piece before it reaches yours.
            </h2>
            <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-stone">
              We are not a factory. JARMAZ COLLECTION is a twelve-person workshop behind our shop
              on Ahmadu Bello Way, where a cutter, a tailor and a finisher each sign off on the
              piece they worked on.
            </p>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-stone">
              It is slower than mass production and it is the only way we know how to guarantee
              that an abaya bought in Kano and worn in Kaduna falls the same way it did on the
              mannequin.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-primary">
                <span>Read our story</span>
              </Link>
              <Link href="/contact" className="btn btn-outline">
                <span>Book a fitting</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="space-y-6">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <article className="group grid gap-5 border border-ink/10 bg-cream p-4 transition-colors duration-500 hover:border-gold/60 sm:grid-cols-[9rem_1fr] sm:p-5">
                <SmartImage
                  src={step.image}
                  alt={step.title}
                  wrapperClassName="aspect-[4/3] sm:aspect-square sm:h-full"
                  className="transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="flex flex-col justify-center py-1">
                  <span className="font-serif text-4xl italic text-gold-deep/70">{step.number}</span>
                  <h3 className="mt-2 font-display text-2xl tracking-wide">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{step.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
