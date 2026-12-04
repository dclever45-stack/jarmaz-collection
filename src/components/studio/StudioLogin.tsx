"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function StudioLogin({ invalidLink = false }: { invalidLink?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(
    invalidLink ? "That access link is not valid. Enter the studio code below." : null,
  );
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/studio/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Could not sign in.");
        setBusy(false);
        return;
      }
      router.push("/studio");
      router.refresh();
    } catch {
      setError("Network error. Try again.");
      setBusy(false);
    }
  }

  return (
    <section className="shell grid min-h-[80svh] place-items-center py-32">
      <form
        onSubmit={submit}
        className="w-full max-w-md border border-ink/12 bg-ivory p-8 md:p-10"
      >
        <p className="eyebrow text-gold-deep">Owner access</p>
        <h1 className="mt-4 font-display text-3xl">JARMAZ Studio</h1>
        <p className="mt-3 text-sm leading-relaxed text-stone">
          Orders, enquiries and stock for the shop owner. Enter your studio code to continue.
        </p>

        <label htmlFor="code" className="mt-8 block text-[0.66rem] uppercase tracking-[0.18em] text-stone">
          Studio code
        </label>
        <input
          id="code"
          type="password"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          autoFocus
          className="mt-2 w-full border border-ink/20 bg-cream px-3.5 py-3 text-sm outline-none transition-colors focus:border-gold-deep"
          placeholder="••••••••"
        />
        {error && (
          <p className="mt-3 text-xs text-clay" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className="btn btn-primary mt-7 w-full disabled:opacity-60">
          <span>{busy ? "Signing in…" : "Sign in"}</span>
        </button>
        <p className="mt-5 text-center text-[0.65rem] uppercase tracking-[0.16em] text-stone">
          Default code: jarmaz2026 · stays signed in 12 months
        </p>
      </form>
    </section>
  );
}
