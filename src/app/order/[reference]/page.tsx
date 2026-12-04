import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByReference } from "@/db/queries";
import SmartImage from "@/components/SmartImage";
import { formatDate, formatPrice } from "@/lib/format";
import { site, waLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  return { title: `Order ${reference.toUpperCase()}` };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const found = await getOrderByReference(reference.toUpperCase());
  if (!found) notFound();

  const { order, items } = found;
  const message = `As-salaam alaykum, I just placed order ${order.reference} on the website for ${formatPrice(
    order.total,
  )}. Please confirm.`;

  return (
    <section className="shell pb-20 pt-28 md:pt-36">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-gold bg-ivory">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#9c7c36" strokeWidth="1.4">
            <path d="m5 13 4.5 4.5L19 7" className="fade-in" />
          </svg>
        </div>
        <p className="eyebrow mt-8 text-gold-deep">Order received</p>
        <h1 className="mt-4 font-display text-[2.3rem] leading-tight md:text-5xl">
          JazakAllah khair, {order.customerName.split(" ")[0]}.
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-stone">
          Your reservation is with our team. We will call or WhatsApp{" "}
          <span className="text-ink">{order.phone}</span> within 30 minutes during opening hours to
          confirm sizes and delivery.
        </p>
        <p className="mt-8 inline-block border border-dashed border-gold-deep/50 bg-ivory px-6 py-3">
          <span className="block text-[0.6rem] uppercase tracking-[0.24em] text-stone">
            Order reference
          </span>
          <span className="mt-1 block font-display text-2xl tracking-[0.16em] text-pine">
            {order.reference}
          </span>
        </p>
      </div>

      {/* next steps */}
      <ol className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-3">
        {[
          { title: "Confirmation", copy: "We confirm your order and payment method by call or WhatsApp." },
          { title: "Packing", copy: "Your pieces are pressed, folded and sealed in a cotton garment bag." },
          {
            title: order.deliveryType === "pickup" ? "Collection" : "Delivery",
            copy:
              order.deliveryType === "pickup"
                ? "Collect at 14 Ahmadu Bello Way, Farm Centre, Kano."
                : `Dispatched to ${order.city} in 2–5 working days.`,
          },
        ].map((step, index) => (
          <li key={step.title} className="border border-ink/10 bg-ivory p-5">
            <span className="font-serif text-3xl italic text-gold-deep/70">0{index + 1}</span>
            <p className="mt-3 font-display text-lg">{step.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-stone">{step.copy}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-16 grid max-w-4xl gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="border border-ink/12 bg-cream">
          <div className="border-b border-ink/10 px-6 py-4">
            <p className="eyebrow text-gold-deep">Your pieces</p>
          </div>
          <ul className="divide-y divide-ink/8 px-6">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-4">
                <SmartImage src={item.image} alt={item.name} wrapperClassName="h-20 w-16 shrink-0" />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/shop/${item.slug}`}
                    className="link-underline font-display text-[0.98rem]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.14em] text-stone">
                    {[item.size, item.color].filter(Boolean).join(" · ") || "One size"} · Qty{" "}
                    {item.quantity}
                  </p>
                </div>
                <p className="tabular shrink-0 text-sm font-medium">
                  {formatPrice(item.unitPrice * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-t border-ink/10 px-6 py-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone">Subtotal</dt>
              <dd className="tabular">{formatPrice(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">
                {order.deliveryType === "pickup" ? "Collection" : "Delivery"}
              </dt>
              <dd className="tabular">
                {order.deliveryFee === 0 ? "Free" : formatPrice(order.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-base">
              <dt className="font-display">Total</dt>
              <dd className="tabular font-display">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6">
          <div className="border border-ink/12 bg-ivory p-6 text-sm">
            <p className="eyebrow text-gold-deep">Delivering to</p>
            <p className="mt-4 font-medium">{order.customerName}</p>
            <p className="mt-1 text-stone">{order.phone}</p>
            {order.email && <p className="text-stone">{order.email}</p>}
            <p className="mt-4 text-stone">
              {order.address}
              <br />
              {order.city}
            </p>
            {order.note && (
              <p className="mt-4 border-t border-ink/10 pt-4 text-xs italic text-stone">
                “{order.note}”
              </p>
            )}
            <p className="mt-4 text-[0.65rem] uppercase tracking-[0.16em] text-stone">
              Placed {formatDate(order.createdAt)} · Status: {order.status}
            </p>
          </div>

          <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
            <span>Confirm on WhatsApp</span>
          </a>
          <Link href="/shop" className="btn btn-outline w-full">
            <span>Continue shopping</span>
          </Link>
          <p className="text-center text-xs leading-relaxed text-stone">
            Need to change something? Message us within the hour and we will adjust it before
            packing.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl border border-gold/30 bg-pine px-8 py-8 text-center text-ivory">
        <p className="font-display text-xl md:text-2xl">
          While you wait — did you need a prayer mat to go with it?
        </p>
        <p className="mt-3 text-sm text-ivory/75">{site.deliveryNote}</p>
        <Link href="/shop?category=prayer-mat" className="btn btn-gold mt-7">
          <span>Shop prayer mats</span>
        </Link>
      </div>
    </section>
  );
}
