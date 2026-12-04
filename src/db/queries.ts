import { and, asc, desc, eq, gte, ilike, inArray, lte, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { messages, orderItems, orders, products } from "@/db/schema";
import { makeReference } from "@/lib/format";
import type { CartLine, Category, Gender, Product } from "@/lib/types";

function mapProduct(row: typeof products.$inferSelect): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    category: row.category as Category,
    gender: row.gender as Gender,
    price: row.price,
    compareAtPrice: row.compareAtPrice,
    description: row.description,
    details: row.details ?? [],
    fabric: row.fabric,
    care: row.care,
    image: row.image,
    gallery: row.gallery ?? [],
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    badge: row.badge,
    stock: row.stock,
    isFeatured: row.isFeatured,
    sortOrder: row.sortOrder,
  };
}

export interface ProductFilters {
  category?: Category | "all";
  gender?: Gender | "all";
  search?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "newest";
  featuredOnly?: boolean;
  limit?: number;
  minPrice?: number;
  maxPrice?: number;
}

export async function listProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const {
    category,
    gender,
    search,
    sort = "featured",
    featuredOnly,
    limit,
    minPrice,
    maxPrice,
  } = filters;
  const clauses = [];
  if (category && category !== "all") clauses.push(eq(products.category, category));
  if (gender && gender !== "all") clauses.push(eq(products.gender, gender));
  if (featuredOnly) clauses.push(eq(products.isFeatured, true));
  if (typeof minPrice === "number") clauses.push(gte(products.price, minPrice));
  if (typeof maxPrice === "number") clauses.push(lte(products.price, maxPrice));
  if (search && search.trim()) {
    const term = `%${search.trim()}%`;
    clauses.push(
      or(ilike(products.name, term), ilike(products.tagline, term), ilike(products.description, term))!,
    );
  }

  const orderBy =
    sort === "price-asc"
      ? asc(products.price)
      : sort === "price-desc"
        ? desc(products.price)
        : sort === "newest"
          ? desc(products.createdAt)
          : asc(products.sortOrder);

  try {
    const rows = await db
      .select()
      .from(products)
      .where(clauses.length ? and(...clauses) : undefined)
      .orderBy(orderBy)
      .limit(limit ?? 60);
    return rows.map(mapProduct);
  } catch (error) {
    console.error("listProducts failed", error);
    return [];
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    return rows[0] ? mapProduct(rows[0]) : null;
  } catch (error) {
    console.error("getProduct failed", error);
    return null;
  }
}

export async function getRelated(product: Product, limit = 4): Promise<Product[]> {
  try {
    const sameCategory = await db
      .select()
      .from(products)
      .where(and(eq(products.category, product.category), sql`${products.slug} <> ${product.slug}`))
      .orderBy(asc(products.sortOrder))
      .limit(limit);
    if (sameCategory.length >= limit) return sameCategory.map(mapProduct);

    const others = await db
      .select()
      .from(products)
      .where(sql`${products.category} <> ${product.category}`)
      .orderBy(asc(products.sortOrder))
      .limit(limit - sameCategory.length);
    return [...sameCategory, ...others].map(mapProduct);
  } catch (error) {
    console.error("getRelated failed", error);
    return [];
  }
}

export async function getCatalogueStats() {
  try {
    const [row] = await db
      .select({
        total: sql<number>`count(*)::int`,
        abaya: sql<number>`count(*) filter (where category = 'abaya')::int`,
        jalamia: sql<number>`count(*) filter (where category = 'jalamia')::int`,
        mats: sql<number>`count(*) filter (where category = 'prayer-mat')::int`,
        orderCount: sql<number>`(select count(*)::int from orders)`,
      })
      .from(products);
    return {
      total: row?.total ?? 0,
      abaya: row?.abaya ?? 0,
      jalamia: row?.jalamia ?? 0,
      mats: row?.mats ?? 0,
      orderCount: row?.orderCount ?? 0,
    };
  } catch (error) {
    console.error("getCatalogueStats failed", error);
    return { total: 0, abaya: 0, jalamia: 0, mats: 0, orderCount: 0 };
  }
}

export interface CreatedOrder {
  reference: string;
  total: number;
  subtotal: number;
  deliveryFee: number;
  lines: CartLine[];
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryType: "delivery" | "pickup";
  note: string | null;
  createdAt: Date;
}

export async function createOrder(input: {
  customerName: string;
  phone: string;
  email?: string | null;
  city: string;
  address: string;
  deliveryType: "delivery" | "pickup";
  note?: string | null;
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}): Promise<CreatedOrder | null> {
  const reference = makeReference();
  try {
    const [order] = await db
      .insert(orders)
      .values({
        reference,
        customerName: input.customerName,
        phone: input.phone,
        email: input.email ?? null,
        city: input.city,
        address: input.address,
        deliveryType: input.deliveryType,
        note: input.note ?? null,
        subtotal: input.subtotal,
        deliveryFee: input.deliveryFee,
        total: input.total,
      })
      .returning();

    await db.insert(orderItems).values(
      input.lines.map((line) => ({
        orderId: order.id,
        productId: undefined,
        name: line.name,
        slug: line.slug,
        image: line.image,
        size: line.size,
        color: line.color,
        quantity: line.quantity,
        unitPrice: line.price,
      })),
    );

    return {
      reference: order.reference,
      total: order.total,
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      lines: input.lines,
      customerName: order.customerName,
      phone: order.phone,
      city: order.city,
      address: order.address,
      deliveryType: order.deliveryType as "delivery" | "pickup",
      note: order.note,
      createdAt: order.createdAt,
    };
  } catch (error) {
    console.error("createOrder failed", error);
    return null;
  }
}

export async function getOrderByReference(reference: string) {
  try {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.reference, reference))
      .limit(1);
    if (!order) return null;
    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, order.id));
    return { order, items };
  } catch (error) {
    console.error("getOrderByReference failed", error);
    return null;
  }
}

export async function getRecentOrders(limit = 6) {
  try {
    return await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
  } catch (error) {
    console.error("getRecentOrders failed", error);
    return [];
  }
}

export async function createMessage(input: {
  name: string;
  phone: string;
  email?: string | null;
  subject: string;
  body: string;
}) {
  try {
    const [row] = await db
      .insert(messages)
      .values({
        name: input.name,
        phone: input.phone,
        email: input.email ?? null,
        subject: input.subject,
        body: input.body,
      })
      .returning();
    return row;
  } catch (error) {
    console.error("createMessage failed", error);
    return null;
  }
}

export async function getMessages(limit = 40) {
  try {
    return await db
      .select()
      .from(messages)
      .orderBy(desc(messages.createdAt))
      .limit(limit);
  } catch (error) {
    console.error("getMessages failed", error);
    return [];
  }
}

export async function updateOrderStatus(reference: string, status: string) {
  try {
    const [row] = await db
      .update(orders)
      .set({ status })
      .where(eq(orders.reference, reference))
      .returning();
    return row ?? null;
  } catch (error) {
    console.error("updateOrderStatus failed", error);
    return null;
  }
}

export async function getStudioStats() {
  try {
    const [row] = await db
      .select({
        orders: sql<number>`(select count(*)::int from orders)`,
        pending: sql<number>`(select count(*)::int from orders where status = 'pending')`,
        revenue: sql<number>`coalesce((select sum(total) from orders), 0)::int`,
        messages: sql<number>`(select count(*)::int from messages)`,
        pieces: sql<number>`(select count(*)::int from products)`,
      })
      .from(sql`orders`)
      .limit(1);
    return {
      orders: row?.orders ?? 0,
      pending: row?.pending ?? 0,
      revenue: row?.revenue ?? 0,
      messages: row?.messages ?? 0,
      pieces: row?.pieces ?? 0,
    };
  } catch (error) {
    console.error("getStudioStats failed", error);
    return { orders: 0, pending: 0, revenue: 0, messages: 0, pieces: 0 };
  }
}

export async function getItemsForOrders(orderIds: number[]) {
  if (!orderIds.length) return [];
  try {
    return await db
      .select()
      .from(orderItems)
      .where(inArray(orderItems.orderId, orderIds));
  } catch (error) {
    console.error("getItemsForOrders failed", error);
    return [];
  }
}

export async function getSlugs(): Promise<string[]> {
  try {
    const rows = await db.select({ slug: products.slug }).from(products);
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}

export async function getProductsByIds(ids: number[]) {
  if (!ids.length) return [];
  try {
    const rows = await db.select().from(products).where(inArray(products.id, ids));
    return rows.map(mapProduct);
  } catch {
    return [];
  }
}
