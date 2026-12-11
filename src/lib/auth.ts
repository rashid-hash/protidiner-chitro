import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "pc_admin_session";

function signToken(email: string): string {
  const secret = process.env.SESSION_SECRET || "default-secret-change-me";
  const hash = crypto
    .createHmac("sha256", secret)
    .update(email)
    .digest("hex");
  return `${email}|${hash}`;
}

export async function createAdminSession(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, signToken(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // ৭ দিন
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!token || !adminEmail) return false;
  return token === signToken(adminEmail);
}