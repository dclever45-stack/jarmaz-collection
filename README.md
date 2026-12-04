# JARMAZ COLLECTION

> Premium Abayas, Jalamias & Prayer Mats — Modest elegance crafted with devotion.

![JARMAZ COLLECTION](./public/images/hero-abaya.jpg)

A full-stack Next.js website for JARMAZ COLLECTION — an Islamic fashion boutique based in Kano, Nigeria, selling men's and women's Abayas, Jalamias (Thobes/Jubbas), and luxury prayer mats.

## 🚀 Quick Deploy

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/dclever45-stack/jarmaz-collection)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdclever45-stack%2Fjarmaz-collection&project-name=jarmaz-collection&repository-name=jarmaz-collection)

## ✨ Features

- 🧕 **Women's Abayas** — Premium nida, chiffon, and embroidered designs
- 👳 **Men's Jalamias** — Classic thobes, Moroccan jubbas, and kanduras
- 🕌 **Prayer Mats** — Velvet, padded, and Kaaba-themed sajjadahs
- Elegant gold/cream luxury Islamic boutique aesthetic
- Fully responsive (mobile, tablet, desktop)
- Mobile hamburger navigation
- Product cards with Naira (₦) pricing
- Working contact form
- Built with Next.js 16, TypeScript, React 19, and Tailwind CSS v4

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000

# Production build
npm run build
npm start
```

## 📦 Deploying

This is a standard Next.js App Router project. You can deploy instantly to:

- **Vercel** (recommended) — push to GitHub and import, zero config needed
- **Netlify** — use the Next.js Runtime
- **Any Node host** — run `npm run build && npm start`

## 📁 Project Structure

```
src/
├── app/
│   ├── api/health/     # Health check route
│   ├── globals.css     # Global styles + Tailwind theme
│   ├── layout.tsx      # Root layout (nav + footer + fonts)
│   └── page.tsx        # Full homepage (all sections)
├── components/
│   ├── Navbar.tsx      # Sticky responsive nav
│   ├── Footer.tsx      # Site footer
│   └── ProductCard.tsx # Product display card
├── db/                 # Drizzle ORM / PostgreSQL config
└── lib/products.ts     # Product catalogue data
public/images/          # 9 AI-generated product photos
```

## 🛍️ Catalogue

| # | Product | Category | Price |
|---|---------|----------|-------|
| 1 | Classic Noir Gold Abaya | Women's | ₦35,000 |
| 2 | Emerald Majesty Abaya | Women's | ₦42,000 |
| 3 | Champagne Pearl Kaftan | Women's | ₦48,000 |
| 4 | Classic White Thobe | Men's | ₦22,000 |
| 5 | Desert Sand Kandura | Men's | ₦24,000 |
| 6 | Navy Moroccan Jubba | Men's | ₦28,000 |
| 7 | Royal Mihrab Prayer Mat | Prayer Mat | ₦12,000 |
| 8 | Turquoise Garden Sajjadah | Prayer Mat | ₦13,500 |
| 9 | Kaaba Gate Premium Mat | Prayer Mat | ₦18,000 |

## 📞 Contact

- Phone/WhatsApp: +234 800 000 0000
- Email: info@jarmazcollection.com
- Location: Kano, Nigeria (nationwide delivery)

---

© JARMAZ COLLECTION — *"And establish prayer. Indeed, prayer prohibits immorality and wrongdoing."* — Qur'an 29:45
