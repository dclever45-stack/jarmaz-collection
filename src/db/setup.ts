import { sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import catalogue from "../../scripts/catalogue.json";

/**
 * Idempotent database bootstrap: creates the tables if they are missing and
 * upserts the full catalogue. Used by `/api/setup` so a freshly provisioned
 * database (Vercel + Neon, Railway, a VPS…) can be brought up with one request
 * instead of running drizzle-kit by hand.
 */

const DDL = `
create table if not exists products (
  id serial primary key,
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  category text not null,
  gender text not null,
  price integer not null,
  compare_at_price integer,
  description text not null,
  details text[] not null default '{}',
  fabric text not null default '',
  care text not null default '',
  image text not null,
  gallery text[] not null default '{}',
  colors text[] not null default '{}',
  sizes text[] not null default '{}',
  badge text,
  stock integer not null default 12,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamp not null default now()
);
create table if not exists orders (
  id serial primary key,
  reference text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  city text not null,
  address text not null,
  delivery_type text not null default 'delivery',
  note text,
  subtotal integer not null,
  delivery_fee integer not null default 0,
  total integer not null,
  status text not null default 'pending',
  created_at timestamp not null default now()
);
create table if not exists order_items (
  id serial primary key,
  order_id integer not null references orders(id) on delete cascade,
  product_id integer references products(id) on delete set null,
  name text not null,
  slug text not null,
  image text not null,
  size text,
  color text,
  quantity integer not null,
  unit_price integer not null
);
create table if not exists messages (
  id serial primary key,
  name text not null,
  phone text not null,
  email text,
  subject text not null default 'General enquiry',
  body text not null,
  created_at timestamp not null default now()
);
create index if not exists order_items_order_id_idx on order_items (order_id);
create index if not exists products_category_idx on products (category);
`;

interface CatalogueItem {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  gender: string;
  price: number;
  compareAtPrice: number | null;
  description: string;
  details: string[];
  fabric: string;
  care: string;
  image: string;
  gallery: string[];
  colors: string[];
  sizes: string[];
  badge: string | null;
  isFeatured: boolean;
  sortOrder: number;
}

const items = catalogue as CatalogueItem[];

export async function setupDatabase() {
  await db.execute(sql.raw(DDL));

  for (const item of items) {
    const values = {
      slug: item.slug,
      name: item.name,
      tagline: item.tagline,
      category: item.category,
      gender: item.gender,
      price: item.price,
      compareAtPrice: item.compareAtPrice ?? null,
      description: item.description,
      details: item.details ?? [],
      fabric: item.fabric ?? "",
      care: item.care ?? "",
      image: item.image,
      gallery: item.gallery ?? [],
      colors: item.colors ?? [],
      sizes: item.sizes ?? [],
      badge: item.badge ?? null,
      stock: 14,
      isFeatured: item.isFeatured ?? false,
      sortOrder: item.sortOrder ?? 0,
    };

    await db
      .insert(products)
      .values(values)
      .onConflictDoUpdate({
        target: products.slug,
        set: { ...values, slug: undefined },
      });
  }

  const [row] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products);

  return { products: row?.count ?? 0, tables: 4 };
}
