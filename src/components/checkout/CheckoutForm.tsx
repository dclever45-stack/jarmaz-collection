"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import SmartImage from "@/components/SmartImage";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

interface FieldErrors {
  customerName?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
}

const CITIES = [
  "Kano",
  "Kaduna",
  "Abuja (FCT)",
  "Lagos",
  "Zaria",
  "Katsina",
  "Sokoto",
  "Jos",
  "Ibadan",
  "Port Harcourt",
  "Other",
];

export default function CheckoutForm() {
  const { lines, subtotal, clear, ready } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    city: "Kano",
    address: "",
    deliveryType: "delivery" as "delivery" | "pickup",
    note: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = useMemo(() => {
    if (form.deliveryType === "pickup") return 0;
    return subtotal >= site.freeDeliveryThreshold ? 0 : site.deliveryFee;
  }, [form.deliveryType, subtotal]);

  const total = subtotal + deliveryFee;
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate() {
    const next: FieldErrors = {};
    if (form.customerName.trim().length < 3) next.customerName = "Please enter your full name.";
    if (!/^[0-9+\s()-]{7,22}$/.test(form.phone.trim()))
      next.phone = "Enter a reachable phone number, e.g. 0803 123 4567.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "That email address does not look right.";
    if (form.deliveryType === "delivery") {
      if (!form.city) next.city = "Choose your city.";
      if (form.address.trim().length < 5)
        next.address = "Give us a street, landmark or estate name.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lines }),
      });
      const data = (await response.json()) as {
        reference?: string;
        error?: string;
      };
      if (!response.ok || !data.reference) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      clear();
      router.push(`/order/${data.reference}`);
    } catch {
      setServerError("Network error. Please try again or order on WhatsApp.");
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <div className="mt-12 h-64 animate-pulse bg-ivory" />;
  }

  if (lines.length === 0) {
    return (
      <div className="mt-12 max-w-lg border border-ink/10 bg-ivory p-10 text-center">
        <p className="font-display text-2xl">Your bag is empty</p>
        <p className="mt-3 text-sm text-stone">
          Add an abaya, jalamia or prayer mat and come back to reserve it.
        </p>
        <Link href="/shop" className="btn btn-primary mt-8">
          <span>Shop the collection</span>
        </Link>
      </div>
    );
  }

  const field =
    "w-full border border-ink/20 bg-cream px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-stone/60 focus:border-gold-deep";

  return (
    <form onSubmit={handleSubmit} className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8">
        <fieldset>
          <legend className="eyebrow text-gold-deep">01 · Your details</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="customerName" className="text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                Full name
              </label>
              <input
                id="customerName"
                value={form.customerName}
                onChange={(e) => update("customerName", e.target.value)}
                placeholder="e.g. Amina Abdullahi"
                className={`mt-2 ${field}`}
                autoComplete="name"
              />
              {errors.customerName && <FieldError message={errors.customerName} />}
            </div>

            <div>
              <label htmlFor="phone" className="text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                Phone / WhatsApp
              </label>
              <input
                id="phone"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="0803 123 4567"
                className={`mt-2 ${field}`}
                autoComplete="tel"
                inputMode="tel"
              />
              {errors.phone && <FieldError message={errors.phone} />}
            </div>

            <div>
              <label htmlFor="email" className="text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                Email <span className="normal-case tracking-normal text-stone/70">(optional)</span>
              </label>
              <input
                id="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@email.com"
                className={`mt-2 ${field}`}
                autoComplete="email"
              />
              {errors.email && <FieldError message={errors.email} />}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow text-gold-deep">02 · Delivery</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {(
              [
                {
                  value: "delivery",
                  title: "Deliver to me",
                  copy: `${formatPrice(site.deliveryFee)} · free over ${formatPrice(
                    site.freeDeliveryThreshold,
                  )}`,
                },
                {
                  value: "pickup",
                  title: "Collect at the shop",
                  copy: "14 Ahmadu Bello Way, Farm Centre, Kano",
                },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer gap-3 border p-4 transition-all duration-300 ${
                  form.deliveryType === option.value
                    ? "border-ink bg-ivory"
                    : "border-ink/15 hover:border-ink/40"
                }`}
              >
                <input
                  type="radio"
                  name="deliveryType"
                  value={option.value}
                  checked={form.deliveryType === option.value}
                  onChange={() => update("deliveryType", option.value)}
                  className="mt-1 accent-[#14503c]"
                />
                <span>
                  <span className="block text-sm font-medium">{option.title}</span>
                  <span className="mt-1 block text-xs text-stone">{option.copy}</span>
                </span>
              </label>
            ))}
          </div>

          {form.deliveryType === "delivery" && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="city" className="text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                  City / state
                </label>
                <select
                  id="city"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={`mt-2 ${field}`}
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && <FieldError message={errors.city} />}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="address" className="text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                  Delivery address
                </label>
                <textarea
                  id="address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="Street, house number, estate, nearest landmark"
                  className={`mt-2 resize-none ${field}`}
                />
                {errors.address && <FieldError message={errors.address} />}
              </div>
            </div>
          )}

          {form.deliveryType === "pickup" && (
            <p className="mt-5 border border-gold/35 bg-ivory p-4 text-xs leading-relaxed text-ink/80">
              Your pieces will be packed and waiting at the shop. We will message you when they are
              ready — usually the same day. Opening hours: Monday to Saturday, 9am – 7pm.
            </p>
          )}
        </fieldset>

        <fieldset>
          <legend className="eyebrow text-gold-deep">03 · Anything we should know?</legend>
          <textarea
            rows={3}
            value={form.note}
            onChange={(e) => update("note", e.target.value)}
            placeholder="Alterations, gift wrapping, a preferred delivery day…"
            className={`mt-5 resize-none ${field}`}
          />
        </fieldset>

        {serverError && (
          <p className="border border-clay/40 bg-clay/5 px-4 py-3 text-sm text-clay" role="alert">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <span>
            {submitting ? "Reserving your pieces…" : `Reserve order · ${formatPrice(total)}`}
          </span>
        </button>
        <p className="text-xs leading-relaxed text-stone">
          By reserving you agree to be contacted on the number above to confirm your order. No
          payment is taken on this website.
        </p>
      </div>

      {/* summary */}
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="border border-ink/12 bg-ivory">
          <div className="border-b border-ink/10 px-6 py-5">
            <p className="eyebrow text-gold-deep">Order summary</p>
            <p className="mt-2 font-display text-xl">
              {count} {count === 1 ? "piece" : "pieces"}
            </p>
          </div>

          <ul className="divide-y divide-ink/8 px-6">
            {lines.map((line) => (
              <li key={`${line.slug}-${line.size}-${line.color}`} className="flex gap-4 py-4">
                <SmartImage
                  src={line.image}
                  alt={line.name}
                  wrapperClassName="h-20 w-16 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[0.95rem] leading-snug">{line.name}</p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.14em] text-stone">
                    {[line.size, line.color].filter(Boolean).join(" · ") || "One size"}
                  </p>
                  <p className="mt-2 text-xs text-stone">Quantity {line.quantity}</p>
                </div>
                <p className="tabular shrink-0 text-sm font-medium">
                  {formatPrice(line.price * line.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 border-t border-ink/10 px-6 py-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone">Subtotal</dt>
              <dd className="tabular font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">
                {form.deliveryType === "pickup" ? "Collection" : "Delivery"}
              </dt>
              <dd className="tabular font-medium">
                {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-base">
              <dt className="font-display">Total</dt>
              <dd className="tabular font-display">{formatPrice(total)}</dd>
            </div>
          </dl>

          <div className="border-t border-ink/10 px-6 py-5 text-xs leading-relaxed text-stone">
            Payment: cash on delivery (Kano, Kaduna, Abuja) or bank transfer. Account details are
            sent after we confirm your order.
          </div>
        </div>
      </aside>
    </form>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-2 text-xs text-clay" role="alert">
      {message}
    </p>
  );
}
