// GET /api/admin/data — everything the admin dashboard shows
import { isAdmin } from "@/lib/auth";
import { getAll, storageMode } from "@/lib/db";

export async function GET() {
  if (!(await isAdmin())) return Response.json({ error: "Not logged in." }, { status: 401 });

  const [orders, reservations, messages] = await Promise.all([getAll("orders"), getAll("reservations"), getAll("messages")]);
  return Response.json({ orders, reservations, messages, storage: storageMode() });
}
