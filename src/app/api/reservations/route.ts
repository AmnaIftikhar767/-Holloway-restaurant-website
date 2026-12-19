// POST /api/reservations — saves a table booking request
import { addOne, makeId, type Reservation } from "@/lib/db";
import { text, isEmail, isPhone, badRequest } from "@/lib/validate";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return badRequest("Invalid request.");

  const name = text(body.name, 80);
  const phone = text(body.phone, 30);
  const email = text(body.email, 120);
  const date = text(body.date, 10);
  const time = text(body.time, 20);
  const guests = Math.floor(Number(body.guests));

  if (!name) return badRequest("Please enter your name.");
  if (!isPhone(phone)) return badRequest("Please enter a valid phone number.");
  if (!isEmail(email)) return badRequest("Please enter a valid email.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return badRequest("Please choose a date.");
  if (date < new Date().toISOString().slice(0, 10)) return badRequest("Please choose a date in the future.");
  if (!time) return badRequest("Please choose a time.");
  if (!(guests >= 1 && guests <= 20)) return badRequest("Guests must be between 1 and 20.");

  const reservation: Reservation = {
    id: makeId("RS"),
    createdAt: new Date().toISOString(),
    status: "pending",
    name,
    phone,
    email,
    date,
    time,
    guests,
    occasion: text(body.occasion, 40),
    notes: text(body.notes, 500),
  };

  await addOne("reservations", reservation);
  return Response.json({ id: reservation.id });
}
