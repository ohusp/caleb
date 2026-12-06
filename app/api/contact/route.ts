import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

const LIMITS = { name: 255, email: 255, subject: 255, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = keyof typeof LIMITS;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const values = {} as Record<Field, string>;
  const errors: Partial<Record<Field, string>> = {};

  for (const field of Object.keys(LIMITS) as Field[]) {
    const value = typeof body[field] === "string" ? (body[field] as string).trim() : "";
    if (!value) errors[field] = "This field is required.";
    else if (value.length > LIMITS[field]) errors[field] = `Must be ${LIMITS[field]} characters or fewer.`;
    values[field] = value;
  }
  if (!errors.email && !EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the form and try again.", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || null;

  try {
    await db.execute(
      "INSERT INTO contact_us (name, email, subject, message, ip_address, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())",
      [values.name, values.email, values.subject, values.message, ip?.slice(0, 45) ?? null],
    );
  } catch (error) {
    console.error("Failed to save contact message", error);
    const code = (error as { code?: string })?.code ?? "UNKNOWN";
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again later.", code },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "Your message has been received." }, { status: 201 });
}
