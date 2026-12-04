"use client";

import { useEffect, useState } from "react";

export default function PermanentAccessCard({ code }: { code: string }) {
  const [copied, setCopied] = useState<"link" | "code" | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const link = `${origin}/api/studio/login?code=${encodeURIComponent(code)}`;

  async function copy(value: string, kind: "link" | "code") {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 2200);
  }

  return (
    <div className="border border-gold/40 bg-ivory p-6">
      <p className="eyebrow text-gold-deep">Permanent access</p>
      <h2 className="mt-3 font-display text-xl">Never sign in again on this device</h2>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        Opening the link below signs you straight into the studio and keeps you signed in for 12
        months. Bookmark it, or save it as a home-screen shortcut on the shop phone. Anyone with
        this link can see orders, so only share it with staff you trust.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="min-w-0 flex-1 truncate border border-ink/15 bg-cream px-3 py-2.5 text-xs text-ink/80">
          {link || "/api/studio/login?code=…"}
        </code>
        <button
          type="button"
          onClick={() => copy(link, "link")}
          className="btn btn-primary shrink-0"
        >
          <span>{copied === "link" ? "Copied ✓" : "Copy link"}</span>
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4 text-xs text-stone">
        <span>Studio code:</span>
        <code className="border border-ink/15 bg-cream px-2 py-1 tracking-[0.16em] text-ink">
          {code}
        </code>
        <button
          type="button"
          onClick={() => copy(code, "code")}
          className="link-underline text-[0.66rem] uppercase tracking-[0.18em] text-pine"
        >
          {copied === "code" ? "Copied ✓" : "Copy code"}
        </button>
        <span className="ml-auto hidden sm:inline">
          Change it with the <code className="text-ink">ADMIN_CODE</code> environment variable.
        </span>
      </div>
    </div>
  );
}
