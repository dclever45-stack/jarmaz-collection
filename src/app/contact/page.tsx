import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { site, waLink } from "@/lib/site";

export const metadata = {
  title: "Contact the atelier",
  description:
    "Visit, call or WhatsApp JARMAZ COLLECTION in Kano. Fittings, made-to-measure, bulk and masjid orders welcome.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-32 text-ivory md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(60% 80% at 80% 10%, rgba(200,164,92,.28) 0%, transparent 60%), radial-gradient(60% 80% at 10% 90%, rgba(28,107,80,.6) 0%, transparent 60%)",
          }}
        />
        <div className="shell relative pb-16 md:pb-20">
          <p className="eyebrow text-gold-light">Talk to a human</p>
          <h1 className="mt-5 max-w-3xl font-display text-[2.5rem] leading-[1.05] md:text-[4.2rem]">
            Ask us anything — sizing, cloth, dates, bulk orders.
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
            We answer WhatsApp fastest, usually within ten minutes during opening hours. The form
            below reaches the same people, just a little slower.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={waLink("As-salaam alaykum, I have a question about your collection.")} target="_blank" rel="noreferrer" className="btn btn-gold">
              <span>WhatsApp us</span>
            </a>
            <a href={`tel:${site.phone}`} className="btn btn-outline-light">
              <span>Call {site.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="shell grid gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 md:py-24">
        {/* info column */}
        <div className="space-y-8">
          <Reveal className="border border-ink/12 bg-ivory p-7">
            <p className="eyebrow text-gold-deep">Visit the shop</p>
            <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-ink/85">
              <p className="font-display text-lg">{site.address}</p>
              <p className="text-stone">
                Behind Farm Centre junction, second gate — look for the green sign.
              </p>
            </address>

            <div className="mt-6 space-y-2">
              {site.hours.map((slot) => (
                <div
                  key={slot.day}
                  className="flex items-center justify-between border-b border-ink/8 pb-2 text-xs last:border-0"
                >
                  <span className="text-stone">{slot.day}</span>
                  <span className="tabular font-medium">{slot.time}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* stylised map */}
          <Reveal delay={90} className="relative overflow-hidden border border-ink/12 bg-pine">
            <div
              aria-hidden
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(232,211,163,.28) 1px, transparent 1px), linear-gradient(90deg, rgba(232,211,163,.28) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
              }}
            />
            <svg
              aria-hidden
              viewBox="0 0 400 240"
              className="absolute inset-0 h-full w-full opacity-45"
              preserveAspectRatio="none"
            >
              <path d="M0 150 C 90 130, 140 190, 230 150 S 360 90, 400 110" stroke="#e8d3a3" strokeWidth="2" fill="none" />
              <path d="M60 0 C 90 70, 40 140, 110 240" stroke="#e8d3a3" strokeWidth="1.4" fill="none" />
              <path d="M300 0 C 280 90, 340 150, 320 240" stroke="#e8d3a3" strokeWidth="1.4" fill="none" />
            </svg>
            <div className="relative flex h-56 flex-col items-center justify-center gap-3 text-ivory">
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-gold text-ink pulse-ring">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
                </svg>
              </span>
              <p className="text-center font-display text-lg tracking-wide">Farm Centre, Kano</p>
              <a
                href="https://maps.google.com/?q=Farm+Centre+Kano+Nigeria"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-[0.66rem] uppercase tracking-[0.2em] text-gold-light"
              >
                Open in Google Maps →
              </a>
            </div>
          </Reveal>

          <Reveal delay={140} className="border border-gold/35 bg-ivory p-7">
            <p className="eyebrow text-gold-deep">Bulk &amp; masjid orders</p>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Weddings, aqiqah, madrasahs and masjid committees: five or more pieces get trade
              pricing, and ten or more mats ship free anywhere in Nigeria. Tell us the date and the
              number of people and we will build a quote the same day.
            </p>
            <Link href="/shop?category=prayer-mat" className="link-underline mt-5 inline-block text-[0.68rem] uppercase tracking-[0.2em] text-pine">
              See prayer mats →
            </Link>
          </Reveal>
        </div>

        {/* form column */}
        <Reveal>
          <ContactForm />
          <div className="mt-8 flex flex-wrap items-center gap-4 text-[0.68rem] uppercase tracking-[0.18em] text-stone">
            <span>Or find us on</span>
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
                className="link-underline text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-deep">Quick answers</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] md:text-[2.8rem]">
              Before you write to us, check here.
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <Faq limit={4} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
