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

## Permanent URL — deploy in 60 seconds

The app is server-rendered (`force-dynamic`) and needs a reachable PostgreSQL instance, so it
cannot run on GitHub Pages. Deploy it to any Node host and you get a permanent public URL:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdclever45-stack%2Fjarmaz-collection)

1. **Database** — create a free Postgres at [neon.tech](https://neon.tech) (or Supabase / Railway)
   and copy its connection string.
2. **Deploy** — click the button above (or *Add New → Project* in Vercel and import this repo).
   Add two environment variables:
   * `DATABASE_URL` — the connection string from step 1
   * `ADMIN_CODE` — your studio passcode (defaults to `jarmaz2026`)
3. **Bootstrap once** — open this in a browser, replacing the code with your `ADMIN_CODE`:
   ```
   https://<your-project>.vercel.app/api/setup?code=<ADMIN_CODE>
   ```
   It creates any missing tables and upserts the full 23-piece catalogue. It is idempotent and
   never deletes orders or messages, so you can re-run it after changing `scripts/catalogue.json`.
4. **Done** — the shop is live at `https://<your-project>.vercel.app`, the owner dashboard at
   `/studio`, and the permanent dashboard link is
   `https://<your-project>.vercel.app/api/studio/login?code=<ADMIN_CODE>`.

### Self-hosting instead

```bash
npm run build
DATABASE_URL=postgresql://… ADMIN_CODE=… npm run start
curl "https://your-domain/api/setup?code=<ADMIN_CODE>"   # creates tables + seeds
```

Any Node host works: Railway, Render, Fly.io, a VPS behind nginx, Docker, etc.

## Scripts

| Command                        | Purpose                                             |
| ------------------------------ | --------------------------------------------------- |
| `npm run dev`                  | Development server on `http://localhost:3000`       |
| `npm run build` / `npm start`  | Production build and server                         |
| `npx drizzle-kit push`         | Apply the schema to `DATABASE_URL` (local dev)      |
| `node scripts/seed.mjs`        | Upsert the catalogue from `scripts/catalogue.json`  |
| `GET /api/setup?code=…`        | Same thing over HTTP, for remote/managed databases   |
