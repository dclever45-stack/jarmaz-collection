import { NextRequest } from "next/server";
import { createMessage } from "@/db/queries";

export const dynamic = "force-dynamic";

interface RawBody {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  subject?: unknown;
  body?: unknown;
}

const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: NextRequest) {
  let payload: RawBody;
  try {
    payload = (await request.json()) as RawBody;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = str(payload.name);
  const phone = str(payload.phone);
  const email = str(payload.email);
  const subject = str(payload.subject) || "General enquiry";
  const body = str(payload.body);

  if (name.length < 3) {
    return Response.json({ error: "Please tell us your name." }, { status: 400 });
  }
  if (!/^[0-9+\s()-]{7,22}$/.test(phone)) {
    return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (body.length < 10) {
    return Response.json(
      { error: "Please write a little more so we can help properly." },
      { status: 400 },
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "That email address does not look right." }, { status: 400 });
  }

  const saved = await createMessage({ name, phone, email: email || null, subject, body });
  if (!saved) {
    return Response.json(
      { error: "We could not send your message. Please WhatsApp us instead." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, id: saved.id }, { status: 201 });
}
