import { NextRequest, NextResponse } from "next/server";
import { ADMIN_CODE, ADMIN_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

export const dynamic = "force-dynamic";

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

/**
 * GET /api/studio/login?code=XXXX
 * Permanent access link: validates the code, sets a 12-month session cookie
 * and redirects straight into the dashboard. Bookmark it on the shop phone.
 */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code") ?? "";
  const target = request.nextUrl.searchParams.get("next") ?? "/studio";

  if (code.trim() !== ADMIN_CODE) {
    const login = new URL("/studio", request.url);
    login.searchParams.set("error", "1");
    return NextResponse.redirect(login);
  }

  const response = NextResponse.redirect(new URL(target, request.url));
  response.cookies.set(ADMIN_COOKIE, ADMIN_CODE, cookieOptions());
  return response;
}

/** POST /api/studio/login  { code } — used by the sign-in form. */
export async function POST(request: NextRequest) {
  let code = "";
  try {
    const body = (await request.json()) as { code?: unknown };
    code = typeof body.code === "string" ? body.code.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (code !== ADMIN_CODE) {
    return NextResponse.json({ error: "That code is not correct." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, ADMIN_CODE, cookieOptions());
  return response;
}
