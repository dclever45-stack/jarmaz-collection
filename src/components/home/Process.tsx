import Link from "next/link";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    title: "Choose your piece",
    copy: "Pick the abaya, jalamia or prayer mat, then select your size and shade. Unsure between two sizes? Message us — we will measure you over video call.",
  },
  {
    title: "Checkout or WhatsApp",
    copy: "Reserve through the site in under two minutes, or send your list straight to our WhatsApp line. Both routes land with the same team.",
  },
  {
    title: "We confirm in 30 minutes",
    copy: "A tailor confirms stock, size and delivery address, then texts you a payment summary. Bank transfer or pay on delivery — your choice.",
  },
  {
    title: "Delivered in 2–5 days",
    copy: "Dispatched from Kano with GIG or a rider for same-day city delivery. Each piece arrives folded in a reusable cotton garment bag.",
  },
];

export default function Process() {
  return (
    <section className="shell py-20 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-gold-deep">How ordering works</p>
        <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-5xl">
          Four steps, and one of them is ours to handle.
        </h2>
      </Reveal>

      <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
        <span
          aria-hidden
          className="absolute left-0 right-0 top-6 hidden h-px border-t border-dashed border-gold/50 md:block"
        />
        {STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 110} className="relative">
            <div className="group">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-gold bg-cream font-display text-sm text-gold-deep transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                0{index + 1}
              </span>
              <h3 className="mt-6 font-display text-xl tracking-wide">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">{step.copy}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border border-ink/10 bg-ivory p-7 sm:flex-row sm:items-center md:p-9">
        <div>
          <h3 className="font-display text-2xl">Need it before Eid or a wedding?</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">
            Made-to-measure pieces take 7–10 days. Tell us the date and we will tell you honestly
            whether we can make it — and if we cannot, we will say so instead of taking your money.
          </p>
        </div>
        <Link href="/contact" className="btn btn-primary shrink-0">
          <span>Book a fitting</span>
        </Link>
      </Reveal>
    </section>
  );
}
