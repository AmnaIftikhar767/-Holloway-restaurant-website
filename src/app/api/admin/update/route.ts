// POST /api/admin/update — change an order / reservation status, or mark a message read
import { isAdmin } from "@/lib/auth";
import { updateOne, type OrderStatus, type ReservationStatus } from "@/lib/db";

const ORDER_STATUSES: OrderStatus[] = ["new", "preparing", "ready", "completed", "cancelled"];
const BOOKING_STATUSES: ReservationStatus[] = ["pending", "confirmed", "cancelled"];

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Not logged in." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const id = String(body.id || "");

  let updated = null;
  if (body.type === "order" && ORDER_STATUSES.includes(body.status)) {
    updated = await updateOne("orders", id, { status: body.status });
  } else if (body.type === "reservation" && BOOKING_STATUSES.includes(body.status)) {
    updated = await updateOne("reservations", id, { status: body.status });
  } else if (body.type === "message") {
    updated = await updateOne("messages", id, { read: true });
  }

  if (!updated) return Response.json({ error: "Not found." }, { status: 404 });
  return Response.json({ ok: true });
}
