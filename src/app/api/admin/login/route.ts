// POST /api/admin/login — checks the password and sets a login cookie
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminPassword, adminToken } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (body.password !== adminPassword()) {
    return Response.json({ error: "Wrong password." }, { status: 401 });
  }
  const store = await cookies();
  store.set(ADMIN_COOKIE, adminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12, // 12 hours
  });
  return Response.json({ ok: true });
}
