import { cookies } from "next/headers";

export const ADMIN_COOKIE = "jarmaz_studio";
export const ADMIN_CODE = process.env.ADMIN_CODE ?? "jarmaz2026";

/** Permanent access: the studio session lasts 12 months before it asks again. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 365;

export async function isStudioAuthed() {
  try {
    const store = await cookies();
    return store.get(ADMIN_COOKIE)?.value === ADMIN_CODE;
  } catch {
    return false;
  }
}

/** Relative one-click sign-in link — opens the dashboard with a permanent session. */
export function studioAccessPath(code = ADMIN_CODE) {
  return `/api/studio/login?code=${encodeURIComponent(code)}`;
}
