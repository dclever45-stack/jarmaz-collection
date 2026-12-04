import { NextRequest } from "next/server";
import { listProducts } from "@/db/queries";
import type { Category, Gender } from "@/lib/types";

export const dynamic = "force-dynamic";

const CATEGORIES = new Set(["abaya", "jalamia", "prayer-mat"]);
const GENDERS = new Set(["female", "male", "unisex"]);
const SORTS = new Set(["featured", "price-asc", "price-desc", "newest"]);

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const category = sp.get("category") ?? "all";
  const gender = sp.get("gender") ?? "all";
  const sort = sp.get("sort") ?? "featured";
  const search = sp.get("q") ?? "";
  const limit = Math.min(60, Number(sp.get("limit") ?? 60) || 60);

  const items = await listProducts({
    category: CATEGORIES.has(category) ? (category as Category) : "all",
    gender: GENDERS.has(gender) ? (gender as Gender) : "all",
    sort: SORTS.has(sort)
      ? (sort as "featured" | "price-asc" | "price-desc" | "newest")
      : "featured",
    search,
    limit,
  });

  return Response.json({ count: items.length, items });
}
