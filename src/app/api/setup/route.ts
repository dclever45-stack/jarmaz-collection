import { NextRequest, NextResponse } from "next/server";
import { ADMIN_CODE } from "@/lib/auth";
import { setupDatabase } from "@/db/setup";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * GET|POST /api/setup?code=<ADMIN_CODE>
 *
 * One-shot database bootstrap for a fresh deployment: creates any missing
 * tables and upserts the full 23-piece catalogue. Safe to call repeatedly —
 * it never deletes orders, messages or existing products.
 */
async function run(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code") ?? "";
  if (code.trim() !== ADMIN_CODE) {
    return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  }

  try {
    const result = await setupDatabase();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { ok: false, error: message, hint: "Is DATABASE_URL reachable from this host?" },
      { status: 500 },
    );
  }
}

export { run as GET, run as POST };
