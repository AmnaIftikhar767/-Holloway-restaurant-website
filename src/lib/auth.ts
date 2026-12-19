// =====================================================================
// ADMIN LOGIN — password comes from the ADMIN_PASSWORD setting on Vercel.
// =====================================================================

import { createHash } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "holloway_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "holloway-admin";
}

// The cookie stores a fingerprint of the password, never the password itself
export function adminToken() {
  return createHash("sha256").update(`holloway::${adminPassword()}`).digest("hex");
}

export async function isAdmin() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminToken();
}
