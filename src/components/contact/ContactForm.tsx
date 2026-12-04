"use client";

import { useState } from "react";

const SUBJECTS = [
  "Order enquiry",
  "Made-to-measure request",
  "Bulk / masjid order",
  "Alteration or return",
  "Wholesale partnership",
  "Something else",
];

interface Errors {
  name?: string;
  phone?: string;
  email?: string;
  body?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: SUBJECTS[0],
    body: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status !== "idle") setStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 3) next.name = "Please tell us your name.";
    if (!/^[0-9+\s()-]{7,22}$/.test(form.phone.trim()))
      next.phone = "Enter a reachable phone number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "That email address does not look right.";
    if (form.body.trim().length < 10)
      next.body = "Please write a little more so we can help properly.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setServerError(data.error ?? "We could not send your message.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setForm({ name: "", phone: "", email: "", subject: SUBJECTS[0], body: "" });
    } catch {
      setServerError("Network error. Please WhatsApp us instead.");
      setStatus("error");
    }
  }

  const field =
    "mt-2 w-full border border-ink/20 bg-cream px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-stone/60 focus:border-gold-deep";

  if (status === "sent") {
    return (
      <div className="border border-emerald/30 bg-emerald/5 p-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald/40">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1c6b50" strokeWidth="1.4">
            <path d="m5 13 4.5 4.5L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-2xl">Message received</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-stone">
          JazakAllah khair — someone from the workshop will reply to {form.phone || "your number"}{" "}
          within a few hours. If it is urgent, WhatsApp is always faster.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-outline mt-8"
        >
          <span>Send another message</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-ink/12 bg-ivory p-6 md:p-8">
      <p className="eyebrow text-gold-deep">Send us a message</p>
      <h2 className="mt-3 font-display text-2xl md:text-3xl">We reply the same day.</h2>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-[0.66rem] uppercase tracking-[0.18em] text-stone">
            Full name
          </label>
          <input
            id="c-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Amina Abdullahi"
            className={field}
            autoComplete="name"
          />
          {errors.name && <p className="mt-2 text-xs text-clay">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="text-[0.66rem] uppercase tracking-[0.18em] text-stone">
            Phone / WhatsApp
          </label>
          <input
            id="c-phone"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="0803 123 4567"
            className={field}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone && <p className="mt-2 text-xs text-clay">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="text-[0.66rem] uppercase tracking-[0.18em] text-stone">
            Email <span className="normal-case tracking-normal text-stone/70">(optional)</span>
          </label>
          <input
            id="c-email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@email.com"
            className={field}
            autoComplete="email"
          />
          {errors.email && <p className="mt-2 text-xs text-clay">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="c-subject" className="text-[0.66rem] uppercase tracking-[0.18em] text-stone">
            What is it about?
          </label>
          <select
            id="c-subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={field}
          >
            {SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-body" className="text-[0.66rem] uppercase tracking-[0.18em] text-stone">
            Message
          </label>
          <textarea
            id="c-body"
            rows={5}
            value={form.body}
            onChange={(e) => update("body", e.target.value)}
            placeholder="Tell us what you need — a size, a date, a design you saw…"
            className={`${field} resize-none`}
          />
          {errors.body && <p className="mt-2 text-xs text-clay">{errors.body}</p>}
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 border border-clay/40 bg-clay/5 px-4 py-3 text-sm text-clay" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary mt-7 w-full disabled:opacity-60 sm:w-auto"
      >
        <span>{status === "sending" ? "Sending…" : "Send message"}</span>
      </button>
    </form>
  );
}
