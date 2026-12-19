// POST /api/orders — saves a new online order
import { addOne, makeId, type Order } from "@/lib/db";
import { text, isEmail, isPhone, badRequest } from "@/lib/validate";
import { findItem } from "@/data/menu";
import { SITE } from "@/data/site";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return badRequest("Invalid request.");

  const type = body.type === "delivery" ? "delivery" : "pickup";
  const name = text(body.name, 80);
  const phone = text(body.phone, 30);
  const email = text(body.email, 120);
  const address = text(body.address, 200);

  if (!name) return badRequest("Please enter your name.");
  if (!isPhone(phone)) return badRequest("Please enter a valid phone number.");
  if (!isEmail(email)) return badRequest("Please enter a valid email.");
  if (type === "delivery" && address.length < 6) return badRequest("Please enter your delivery address.");

  // Prices are always taken from the menu on the server (never trusted from the browser)
  const lines: unknown[] = Array.isArray(body.items) ? body.items : [];
  const items = lines
    .map((line) => {
      const row = line as { id?: string; qty?: number };
      const item = findItem(String(row.id));
      const qty = Math.min(50, Math.max(0, Math.floor(Number(row.qty) || 0)));
      return item && qty > 0 ? { id: item.id, name: item.name, price: item.price, qty } : null;
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  if (items.length === 0) return badRequest("Your basket is empty.");

  const subtotal = Math.round(items.reduce((sum, i) => sum + i.price * i.qty, 0) * 100) / 100;
  const tax = Math.round(subtotal * SITE.taxRate * 100) / 100;
  const delivery = type === "delivery" && subtotal < SITE.freeDeliveryOver ? SITE.deliveryFee : 0;

  const order: Order = {
    id: makeId("HG"),
    createdAt: new Date().toISOString(),
    status: "new",
    type,
    customer: { name, phone, email, address: type === "delivery" ? address : undefined },
    time: text(body.time, 40) || "ASAP",
    notes: text(body.notes, 500),
    items,
    subtotal,
    tax,
    delivery,
    total: Math.round((subtotal + tax + delivery) * 100) / 100,
  };

  await addOne("orders", order);
  return Response.json({ id: order.id });
}
