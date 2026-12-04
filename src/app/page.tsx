import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

export default function HomePage() {
  const featured = products.slice(0, 6);

  return (
    <main>
      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#fdfaf5] via-gold-50 to-[#f5ecd8]"
      >
        <div className="absolute inset-0 bg-pattern opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-700 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              Modest Elegance Since 2020
            </span>
            <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.05] text-stone-900 text-balance md:text-6xl lg:text-7xl">
              Timeless Grace in{" "}
              <span className="bg-gradient-to-r from-gold-500 via-gold-600 to-gold-800 bg-clip-text italic text-transparent">
                Every Thread
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700">
              Welcome to <strong>JARMAZ COLLECTION</strong> — your home for
              premium male and female Abayas, Jalamias, and luxurious prayer
              mats. Crafted with devotion, designed for life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#collections"
                className="rounded-full bg-stone-900 px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-stone-900/20 transition hover:bg-gold-700"
              >
                Shop Collections
              </Link>
              <Link
                href="#about"
                className="rounded-full border border-stone-900/20 bg-white/70 px-7 py-3.5 text-sm font-medium text-stone-900 backdrop-blur transition hover:border-gold-600 hover:text-gold-700"
              >
                Our Story
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-8 text-sm text-stone-600">
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">
                  500+
                </div>
                <div className="text-xs uppercase tracking-wider">
                  Happy Customers
                </div>
              </div>
              <div className="h-8 w-px bg-stone-300" />
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">
                  Premium
                </div>
                <div className="text-xs uppercase tracking-wider">
                  Quality Fabric
                </div>
              </div>
              <div className="h-8 w-px bg-stone-300" />
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">
                  Nationwide
                </div>
                <div className="text-xs uppercase tracking-wider">Delivery</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-gold-200/60 blur-3xl" />
            <div className="absolute -bottom-8 -right-4 h-48 w-48 rounded-full bg-gold-300/40 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl">
              <img
                src="/images/hero-abaya.jpg"
                alt="JARMAZ Collection Abayas"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-2xl">
                ✨
              </div>
              <div>
                <div className="text-sm font-semibold text-stone-900">
                  Handcrafted
                </div>
                <div className="text-xs text-stone-500">
                  With love & attention
                </div>
              </div>
            </div>
            <div className="absolute -right-4 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl">
                🕌
              </div>
              <div>
                <div className="text-sm font-semibold text-stone-900">
                  Barakah
                </div>
                <div className="text-xs text-stone-500">In every stitch</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTIONS CATEGORIES */}
      <section id="collections" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              Our Collections
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-stone-900 md:text-5xl">
              Curated for Faith & Fashion
            </h2>
            <p className="mt-4 text-stone-600">
              Explore our three signature lines — each crafted to bring
              elegance, comfort, and devotion to your everyday.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Women's Abayas",
                emoji: "🧕",
                desc: "Flowing, elegant abayas and kaftans — from classic black to modern designs with rich embroidery and premium fabrics.",
                img: "/images/female-abaya-2.jpg",
                count: "20+ Designs",
              },
              {
                title: "Men's Jalamias",
                emoji: "👳",
                desc: "Refined jalamias, thobes, and jubbas for men — crisp whites, rich colours, and traditional cuts with modern tailoring.",
                img: "/images/male-jalamia-3.jpg",
                count: "15+ Designs",
              },
              {
                title: "Prayer Mats",
                emoji: "🕌",
                desc: "Luxuriously soft prayer rugs in vibrant and classic designs. Thick, durable, and perfect for your daily salah.",
                img: "/images/prayer-mat-3.jpg",
                count: "10+ Designs",
              },
            ].map((cat) => (
              <div
                key={cat.title}
                className="group relative overflow-hidden rounded-3xl border border-gold-100 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-gold-50">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                  <div className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-br-2xl bg-gold-500 text-2xl text-white">
                    {cat.emoji}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span className="text-xs uppercase tracking-widest text-gold-300">
                      {cat.count}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-bold">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone-200">{cat.desc}</p>
                    <a
                      href="#featured"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition hover:text-white"
                    >
                      Browse →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section
        id="featured"
        className="bg-gradient-to-b from-[#fdfaf5] to-white py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
                Featured
              </span>
              <h2 className="mt-3 font-serif text-4xl font-bold text-stone-900 md:text-5xl">
                Our Bestsellers
              </h2>
              <p className="mt-3 max-w-xl text-stone-600">
                Handpicked favourites loved by our customers. Premium quality at
                fair prices.
              </p>
            </div>
            <a
              href="#contact"
              className="rounded-full border border-stone-900/20 px-5 py-2.5 text-sm font-medium text-stone-900 transition hover:border-gold-600 hover:text-gold-700"
            >
              View Full Catalogue →
            </a>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-stone-900 py-20 text-stone-300">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
              Why Jarmaz
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">
              A Brand You Can Trust
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              {
                icon: "🧵",
                title: "Premium Materials",
                desc: "Only the finest nida, cotton, chiffon, and velvet — sourced for comfort and durability.",
              },
              {
                icon: "✨",
                title: "Handcrafted Details",
                desc: "Every stitch, every embroidery is done with care by skilled artisans.",
              },
              {
                icon: "🚚",
                title: "Fast Delivery",
                desc: "Nationwide delivery across Nigeria within 2–5 business days.",
              },
              {
                icon: "🤝",
                title: "Customer First",
                desc: "We stand behind every product. 100% satisfaction guarantee on every order.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-stone-800 bg-stone-950/50 p-6 text-center transition hover:border-gold-500/60"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/10 text-3xl">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#fdfaf5] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              About Us
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-stone-900 md:text-5xl">
              A Family Passion for Modest Fashion
            </h2>
            <p className="mt-5 leading-relaxed text-stone-700">
              JARMAZ COLLECTION was born from a simple desire: to provide the
              Ummah with high-quality, beautifully designed Islamic wear that
              honours both tradition and contemporary taste.
            </p>
            <p className="mt-4 leading-relaxed text-stone-700">
              Based in Kano, Nigeria — a historic centre of West African textile
              craftsmanship — we work directly with tailors and artisans who
              have spent generations perfecting their craft. Each abaya, each
              jalamia, each prayer mat carries a story of dedication, faith,
              and pride.
            </p>
            <p className="mt-4 italic leading-relaxed text-gold-800">
              "Dress well, for Allah is beautiful and loves beauty."
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-gold-200 bg-white p-4">
                <div className="font-serif text-xl font-bold text-stone-900">
                  Since 2020
                </div>
                <div className="text-xs text-stone-500">Serving the Ummah</div>
              </div>
              <div className="rounded-xl border border-gold-200 bg-white p-4">
                <div className="font-serif text-xl font-bold text-stone-900">
                  Made in Nigeria
                </div>
                <div className="text-xs text-stone-500">
                  Supporting local artisans
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 grid grid-cols-2 gap-4 md:order-2">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/female-abaya-1.jpg"
                  alt="Abaya"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/prayer-mat-1.jpg"
                  alt="Prayer Mat"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/male-jalamia-1.jpg"
                  alt="Jalamia"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/female-abaya-3.jpg"
                  alt="Kaftan"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-stone-900 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
              Get In Touch
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              Place Your Order Today
            </h2>
            <p className="mt-5 text-stone-300">
              Ready to own a piece from JARMAZ? Reach out to us via WhatsApp,
              call, email, or send us a message. We also welcome bulk and
              custom orders for families, events, and masjids.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-xl text-gold-400">
                  📞
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gold-400">
                    Phone / WhatsApp
                  </div>
                  <a
                    href="tel:+2348000000000"
                    className="mt-0.5 block text-lg font-medium hover:text-gold-400"
                  >
                    +234 800 000 0000
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-xl text-gold-400">
                  ✉️
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gold-400">
                    Email
                  </div>
                  <a
                    href="mailto:info@jarmazcollection.com"
                    className="mt-0.5 block text-lg font-medium hover:text-gold-400"
                  >
                    info@jarmazcollection.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-xl text-gold-400">
                  📍
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gold-400">
                    Location
                  </div>
                  <div className="mt-0.5 text-lg font-medium">
                    Kano, Nigeria — Nationwide Delivery
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-xl text-gold-400">
                  ⏰
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gold-400">
                    Hours
                  </div>
                  <div className="mt-0.5 text-lg font-medium">
                    Mon–Sat, 8am – 7pm
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form
            action="mailto:info@jarmazcollection.com"
            method="post"
            encType="text/plain"
            className="rounded-3xl border border-stone-800 bg-stone-950/60 p-8 shadow-xl"
          >
            <h3 className="font-serif text-2xl font-bold text-white">
              Send us a message
            </h3>
            <p className="mt-1 text-sm text-stone-400">
              Tell us what you're looking for and we'll get back to you
              insha'Allah.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-stone-400">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-wider text-stone-400">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@email.com"
                    className="mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-stone-400">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+234..."
                    className="mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-stone-400">
                  I'm interested in
                </label>
                <select
                  name="interest"
                  className="mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                >
                  <option>Women's Abayas</option>
                  <option>Men's Jalamias</option>
                  <option>Prayer Mats</option>
                  <option>Bulk / Custom Order</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-stone-400">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Tell us about sizes, colours, quantity..."
                  className="mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-gold-500 to-gold-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gold-900/30 transition hover:from-gold-400 hover:to-gold-600"
              >
                Send Message ✨
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
