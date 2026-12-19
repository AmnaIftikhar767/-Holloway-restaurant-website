// ORDER CONFIRMATION — shows the saved order and its current status

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { getOne } from "@/lib/db";
import { money } from "@/data/site";

export const dynamic = "force-dynamic";

const STEPS = ["new", "preparing", "ready", "completed"];
const STEP_LABELS: Record<string, string> = { new: "Received", preparing: "Preparing", ready: "Ready", completed: "Completed" };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOne("orders", id);

  if (!order) {
    return (
      <>
        <PageHeader eyebrow="Order" title="Order not found" background="/images/chef.jpg" />
        <div className="py-24 text-center">
          <Link href="/menu" className="btn-primary">Back to Menu</Link>
        </div>
      </>
    );
  }

  const current = STEPS.indexOf(order.status);

  return (
    <>
      <PageHeader eyebrow={`Order ${order.id}`} title="Thank you!" text={`We've received your ${order.type} order, ${order.customer.name.split(" ")[0]}. Keep this page to check its status.`} background="/images/chef.jpg" photos={["/images/menu/ribeye.jpg", "/images/menu/apple-pie.jpg"]} />

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-14 space-y-8">
        {order.status === "cancelled" ? (
          <p className="rounded-2xl border border-red-400/40 bg-red-900/20 p-5 text-center">This order was cancelled. Please call us if you have questions.</p>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((step, i) => (
              <div key={step} className="text-center">
                <div className={`h-1.5 rounded-full ${i <= current ? "bg-brass" : "bg-brass/15"}`} />
                <p className={`mt-2 text-[11px] uppercase tracking-widest ${i <= current ? "text-brass" : "text-cream/40"}`}>{STEP_LABELS[step]}</p>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-2xl bg-char border border-brass/20 p-6">
          <div className="flex items-center gap-3 mb-5">
            <CheckCircle2 className="w-6 h-6 text-brass" />
            <p className="font-display text-2xl">
              {order.type === "pickup" ? "Pickup" : "Delivery"} · {order.time}
            </p>
          </div>
          <ul className="space-y-2 text-sm">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span className="text-cream/80">{item.qty} × {item.name}</span>
                <span>{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-brass/15 mt-5 pt-4 space-y-1 text-sm">
            <p className="flex justify-between text-cream/60"><span>Subtotal</span><span>{money(order.subtotal)}</span></p>
            <p className="flex justify-between text-cream/60"><span>Tax</span><span>{money(order.tax)}</span></p>
            {order.type === "delivery" && <p className="flex justify-between text-cream/60"><span>Delivery</span><span>{money(order.delivery)}</span></p>}
            <p className="flex justify-between font-display text-xl pt-2"><span>Total</span><span className="text-brass">{money(order.total)}</span></p>
          </div>
          {order.customer.address && <p className="mt-5 text-sm text-cream/60">Delivering to: {order.customer.address}</p>}
        </div>

        <div className="text-center">
          <Link href="/menu" className="btn-outline">Order Something Else</Link>
        </div>
      </section>
    </>
  );
}
