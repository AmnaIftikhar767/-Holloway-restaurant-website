// POST /api/contact — saves a message from the contact form
import { addOne, makeId } from "@/lib/db";
import { text, isEmail, badRequest } from "@/lib/validate";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return badRequest("Invalid request.");

  const name = text(body.name, 80);
  const email = text(body.email, 120);
  const message = text(body.message, 2000);

  if (!name) return badRequest("Please enter your name.");
  if (!isEmail(email)) return badRequest("Please enter a valid email.");
  if (message.length < 5) return badRequest("Please write a message.");

  await addOne("messages", {
    id: makeId("MS"),
    createdAt: new Date().toISOString(),
    name,
    email,
    subject: text(body.subject, 120) || "General",
    message,
    read: false,
  });
  return Response.json({ ok: true });
}
