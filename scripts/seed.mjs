/**
 * Local / one-off seeder. Reads the shared catalogue from scripts/catalogue.json
 * — the same file the /api/setup bootstrap route uses — and upserts every product.
 *
 *   DATABASE_URL=postgresql://... node scripts/seed.mjs
 *
 * Featured flags and the home-page ordering live in the JSON itself, so this
 * script and /api/setup always produce identical results.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const here = path.dirname(fileURLToPath(import.meta.url));
const products = JSON.parse(fs.readFileSync(path.join(here, "catalogue.json"), "utf8"));

const DATABASE_URL =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

async function main() {
  const pool = new Pool({ connectionString: DATABASE_URL });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    for (const p of products) {
      await client.query(
        `INSERT INTO products
          (slug, name, tagline, category, gender, price, compare_at_price,
           description, details, fabric, care, image, gallery, colors, sizes,
           badge, stock, is_featured, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name, tagline = EXCLUDED.tagline,
           category = EXCLUDED.category, gender = EXCLUDED.gender,
           price = EXCLUDED.price, compare_at_price = EXCLUDED.compare_at_price,
           description = EXCLUDED.description, details = EXCLUDED.details,
           fabric = EXCLUDED.fabric, care = EXCLUDED.care, image = EXCLUDED.image,
           gallery = EXCLUDED.gallery, colors = EXCLUDED.colors, sizes = EXCLUDED.sizes,
           badge = EXCLUDED.badge, stock = EXCLUDED.stock,
           is_featured = EXCLUDED.is_featured, sort_order = EXCLUDED.sort_order`,
        [
          p.slug, p.name, p.tagline, p.category, p.gender, p.price,
          p.compareAtPrice ?? null, p.description, p.details ?? [], p.fabric ?? "",
          p.care ?? "", p.image, p.gallery ?? [], p.colors ?? [], p.sizes ?? [],
          p.badge ?? null, 14, Boolean(p.isFeatured), p.sortOrder ?? 100,
        ],
      );
    }

    await client.query("COMMIT");
    const { rows } = await client.query(
      "SELECT count(*)::int AS n, count(*) filter (where is_featured)::int AS f FROM products",
    );
    console.log(`Seeded ${rows[0].n} products (${rows[0].f} featured).`);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error(error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

main();
