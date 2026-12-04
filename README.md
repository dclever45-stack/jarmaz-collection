# JARMAZ COLLECTION

Modest wear, made with intention. A full storefront for a family-run atelier in Kano, Nigeria —
premium **abayas** (women & men), **jalamias** (men & women) and hand-finished **prayer mats**.

Built with **Next.js 16 (App Router)**, **PostgreSQL**, **Drizzle ORM** and **Tailwind CSS 4**.

---

## Quick start

```bash
# 1. install dependencies
npm install

# 2. point at a PostgreSQL database
echo 'DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db' > .env

# 3. create the tables
npx drizzle-kit push

# 4. load the 23-piece catalogue (idempotent — safe to re-run)
node scripts/seed.mjs

# 5. run
npm run dev        # development  → http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Environment variables

| Variable       | Required | Default            | Purpose                                        |
| -------------- | -------- | ------------------ | ---------------------------------------------- |
| `DATABASE_URL` | yes      | —                  | PostgreSQL connection string                   |
| `ADMIN_CODE`   | no       | `jarmaz2026`       | Passcode for the owner dashboard at `/studio`  |

Never commit `.env` — it is gitignored. Never commit API tokens of any kind.

## Owner dashboard — permanent access

`/studio` holds orders, order statuses and contact-form enquiries.

* **Permanent access link:** `https://<your-domain>/api/studio/login?code=<ADMIN_CODE>`
  Opening it validates the code, sets a **12-month** session cookie and lands you straight in
  the dashboard. Bookmark it, or add it as a home-screen shortcut on the shop phone.
* **Sign-in form:** `/studio` (used when the session has expired).
* **Change the code:** set `ADMIN_CODE` in the environment and restart. The access link above
  updates automatically — anyone holding the old link loses access.
* **Sign out:** the button in the dashboard header clears the cookie immediately.

> The link is a key to your customer data. Only share it with staff you trust, and rotate
> `ADMIN_CODE` whenever someone leaves.

## What's inside

| Route                | What it does                                                              |
| -------------------- | ------------------------------------------------------------------------- |
| `/`                  | Hero, categories, featured pieces, atelier story, stats, reviews, process |
| `/shop`              | Catalogue with category / gender / price filters, search and sorting      |
| `/shop/[slug]`       | Product page: gallery, colours, sizes, size guide, WhatsApp order         |
| `/checkout`          | Reserve an order — prices are re-calculated **server-side**               |
| `/order/[reference]` | Order confirmation with next steps and a WhatsApp hand-off                |
| `/about`             | Founder story, values, timeline, sizing guide, delivery & returns, FAQ    |
| `/contact`           | Contact form (stored in the database), hours, map, bulk-order enquiries   |
| `/studio`            | Passcode-gated owner dashboard: orders, statuses, enquiries               |
| `/api/*`             | `products`, `orders` (GET/POST/PATCH), `messages`, `studio/login|logout`  |

## Data model

* **products** — 23 seeded pieces across abaya / jalamia / prayer-mat, each with price, fabrics,
  colours, sizes, badges and galleries.
* **orders** + **order_items** — reservations with a `JC-XXXXXX` reference and a status lifecycle
  (`pending → confirmed → packed → delivered`, or `cancelled`).
* **messages** — contact-form enquiries.

## Design notes

Emerald / ink / gold / ivory palette, Marcellus + Cormorant Garamond + Jost type. Ken Burns hero,
rotating brass seal, line-mask headline reveals, marquee ribbons, scroll reveals, sticky
two-column layouts, count-up statistics, snap testimonial carousel, cart drawer with a
free-delivery progress bar and film grain. All motion is disabled under `prefers-reduced-motion`.

## Deploying

The app is server-rendered (`force-dynamic`) and needs a reachable PostgreSQL instance — it will
not run on static hosting. Any Node host works (Vercel, Railway, Render, Fly.io, a VPS with
`npm run build && npm run start`). Set `DATABASE_URL` and (optionally) `ADMIN_CODE` in the host's
environment, then run `npx drizzle-kit push && node scripts/seed.mjs` once against the live
database.
