"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const STATUSES = ["pending", "confirmed", "packed", "delivered", "cancelled"];

export default function OrderStatusSelect({
  reference,
  status,
}: {
  reference: string;
  status: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [busy, setBusy] = useState(false);

  async function update(next: string) {
    setValue(next);
    setBusy(true);
    try {
      await fetch(`/api/orders/${reference}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <select
      value={value}
      disabled={busy}
      onChange={(e) => update(e.target.value)}
      aria-label={`Status for order ${reference}`}
      className={`border px-2 py-1.5 text-[0.66rem] uppercase tracking-[0.14em] outline-none transition-colors disabled:opacity-50 ${
        value === "delivered"
          ? "border-emerald/40 bg-emerald/10 text-emerald"
          : value === "cancelled"
            ? "border-clay/40 bg-clay/10 text-clay"
            : "border-gold-deep/40 bg-gold/10 text-gold-deep"
      }`}
    >
      {STATUSES.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
