"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

type EarlyAccessFormProps = {
  source?: string;
  className?: string;
};

type WaitlistApiResult = {
  ok: boolean;
  message: string;
};

export function EarlyAccessForm({
  source = "website",
  className,
}: EarlyAccessFormProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const enabled = siteConfig.earlyAccess.enabled;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!enabled) {
      setMessage(siteConfig.earlyAccess.comingSoonMessage);
      return;
    }

    setPending(true);
    setMessage(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const result = (await response.json()) as WaitlistApiResult;
      setMessage(result.message);
      if (result.ok) {
        setEmail("");
      }
    } catch {
      setMessage("Something went wrong. Please try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={className}>
      <form
        onSubmit={onSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row"
        noValidate
      >
        <label className="sr-only" htmlFor={`early-access-email-${source}`}>
          Email address
        </label>
        <input
          id={`early-access-email-${source}`}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@email.com"
          disabled={!enabled || pending}
          className="h-12 w-full flex-1 rounded-md border border-ink/15 bg-white px-4 text-ink placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-70"
        />
        <Button type="submit" size="lg" disabled={!enabled || pending}>
          {enabled ? (pending ? "Submitting…" : "Get early access") : "Coming soon"}
        </Button>
      </form>
      <p className="mt-3 text-sm text-ink-soft" role="status" aria-live="polite">
        {message ??
          (enabled
            ? "Join the waitlist. No spam — just launch updates."
            : siteConfig.earlyAccess.comingSoonMessage)}
      </p>
    </div>
  );
}
