import { eq } from "drizzle-orm";
import { db } from "@/db";
import { waitlistEmails } from "@/db/schema";

export type WaitlistSubmission = {
  email: string;
  source?: string;
};

export type WaitlistResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Persist an early-access email to Neon Postgres.
 * Call only from server code (Route Handlers / Server Actions).
 */
export async function submitWaitlistEmail(
  submission: WaitlistSubmission,
): Promise<WaitlistResult> {
  const email = submission.email.trim().toLowerCase();
  const source = submission.source?.trim() || "website";

  if (!EMAIL_RE.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  try {
    const existing = await db
      .select({ id: waitlistEmails.id })
      .from(waitlistEmails)
      .where(eq(waitlistEmails.email, email))
      .limit(1);

    if (existing.length > 0) {
      return {
        ok: true,
        message: "You're already on the list. We'll be in touch.",
      };
    }

    await db.insert(waitlistEmails).values({ email, source });

    return {
      ok: true,
      message: "You're on the list. We'll email you when early access opens.",
    };
  } catch (error) {
    console.error("Waitlist signup failed:", error);
    return {
      ok: false,
      message: "Something went wrong. Please try again in a moment.",
    };
  }
}

export function isWaitlistEnabled() {
  return Boolean(process.env.DATABASE_URL);
}
