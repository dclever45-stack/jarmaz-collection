import { NextRequest } from "next/server";
import { createOrder, getProduct } from "@/db/queries";
import { site } from "@/lib/site";
import type { CartLine } from "@/lib/types";

export const dynamic = "force-dynamic";

interface RawLine {
  slug?: unknown;
  quantity?: unknown;
  size?: unknown;
  color?: unknown;
}

interface RawBody {
  customerName?: unknown;
  phone?: unknown;
  email?: unknown;
  city?: unknown;
  address?: unknown;
  deliveryType?: unknown;
  note?: unknown;
  lines?: unknown;
}

const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const int = (value: unknown, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export async function POST(request: NextRequest) {
  let body: RawBody;
  try {
    body = (await request.json()) as RawBody;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const customerName = str(body.customerName);
  const phone = str(body.phone);
  const email = str(body.email);
  const city = str(body.city);
  const address = str(body.address);
  const deliveryType = str(body.deliveryType) === "pickup" ? "pickup" : "delivery";
  const note = str(body.note);

  if (customerName.length < 3) {
    return Response.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!/^[0-9+\s()-]{7,22}$/.test(phone)) {
    return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (deliveryType === "delivery" && city.length < 2) {
    return Response.json({ error: "Please tell us your city or town." }, { status: 400 });
  }
  if (deliveryType === "delivery" && address.length < 5) {
    return Response.json({ error: "Please enter a delivery address." }, { status: 400 });
  }
  if (!Array.isArray(body.lines) || body.lines.length === 0) {
    return Response.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const lines: CartLine[] = [];
  for (const raw of body.lines as RawLine[]) {
    const slug = str(raw?.slug);
    if (!slug) continue;
    const product = await getProduct(slug);
    if (!product) {
      return Response.json(
        { error: "One of the pieces in your bag is no longer available." },
        { status: 409 },
      );
    }
    const quantity = Math.max(1, Math.min(20, Math.round(int(raw?.quantity, 1))));
    const size = str(raw?.size) || product.sizes[0] || null;
    const color = str(raw?.color) || product.colors[0] || null;
    lines.push({
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      size,
      color,
      quantity,
    });
  }

  if (lines.length === 0) {
    return Response.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const deliveryFee =
    deliveryType === "pickup" || subtotal >= site.freeDeliveryThreshold ? 0 : site.deliveryFee;
  const total = subtotal + deliveryFee;

  const order = await createOrder({
    customerName,
    phone,
    email: email || null,
    city: city || "Kano (in-store pickup)",
    address: address || "JARMAZ COLLECTION, 14 Ahmadu Bello Way, Farm Centre, Kano",
    deliveryType,
    note: note || null,
    lines,
    subtotal,
    deliveryFee,
    total,
  });

  if (!order) {
    return Response.json(
      { error: "We could not save your order. Please order on WhatsApp instead." },
      { status: 500 },
    );
  }

  return Response.json(
    { reference: order.reference, total, subtotal, deliveryFee },
    { status: 201 },
  );
}
