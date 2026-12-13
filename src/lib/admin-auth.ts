import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_SESSION_SECONDS,
  createAdminToken,
  verifyAdminToken,
} from "./admin-cookie";

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}

export function checkAdminPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected) return false;

  const a = new TextEncoder().encode(input);
  const b = new TextEncoder().encode(expected);
  let diff = a.length ^ b.length;
  const length = Math.max(a.length, b.length);

  for (let i = 0; i < length; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }

  return diff === 0;
}

export async function isAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (!secret) return false;

  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!token) return false;

  return verifyAdminToken(token, secret);
}

export async function startAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");

  const token = await createAdminToken(secret);
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_SECONDS,
  });
}

export async function endAdminSession() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

/** Returns a Response instead of throwing so route handlers stay short. */
export async function guardAdminApi(): Promise<Response | null> {
  if (await isAdminSession()) return null;
  return Response.json({ error: "Not signed in." }, { status: 401 });
}
