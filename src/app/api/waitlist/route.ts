import { NextResponse } from "next/server";
import { submitWaitlistEmail } from "@/lib/waitlist";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    typeof (body as { email?: unknown }).email !== "string"
  ) {
    return NextResponse.json(
      { ok: false, message: "Email is required." },
      { status: 400 },
    );
  }

  const { email, source } = body as { email: string; source?: unknown };
  const result = await submitWaitlistEmail({
    email,
    source: typeof source === "string" ? source : undefined,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
