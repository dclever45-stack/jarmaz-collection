import { NextRequest, NextResponse } from "next/server";
import { getOrderByReference, updateOrderStatus } from "@/db/queries";
import { isStudioAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

const STATUSES = new Set(["pending", "confirmed", "packed", "delivered", "cancelled"]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  const { reference } = await params;
  const found = await getOrderByReference(reference.toUpperCase());
  if (!found) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return NextResponse.json({ order: found.order, items: found.items });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ reference: string }> },
) {
  if (!(await isStudioAuthed())) {
    return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  }

  const { reference } = await params;
  let status = "";
  try {
    const body = (await request.json()) as { status?: unknown };
    status = typeof body.status === "string" ? body.status : "";
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!STATUSES.has(status)) {
    return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  }

  const updated = await updateOrderStatus(reference.toUpperCase(), status);
  if (!updated) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, order: updated });
}
