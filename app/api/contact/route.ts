import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const LIMITS = { name: 255, email: 255, subject: 255, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FAILED = "We couldn't send your message. Please try again later.";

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

  const clean = (value?: string) => value?.trim().replace(/^["']|["']$/g, "");
  const apiUrl = clean(process.env.CALEB_API_URL);
  const secret = clean(process.env.CONTACT_US_SECRET);
  if (!apiUrl || !secret) {
    console.error("CALEB_API_URL or CONTACT_US_SECRET is not set");
    return NextResponse.json({ error: FAILED, code: "MISSING_CONFIG" }, { status: 500 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || null;

  let response: Response;
  try {
    response = await fetch(new URL("contact-us", apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Contact-Secret": secret,
      },
      body: JSON.stringify({ ...values, ip_address: ip }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Could not reach caleb-api", error);
    return NextResponse.json({ error: FAILED, code: "API_UNREACHABLE" }, { status: 500 });
  }

  if (response.status === 422) {
    const result = await response.json().catch(() => ({}));
    const apiErrors: Record<string, string> = {};
    for (const [field, messages] of Object.entries(result.errors ?? {})) {
      if (field !== "ip_address") apiErrors[field] = Array.isArray(messages) ? String(messages[0]) : String(messages);
    }
    return NextResponse.json({ error: "Please check the form and try again.", errors: apiErrors }, { status: 422 });
  }

  if (!response.ok) {
    console.error("caleb-api rejected contact message", response.status, await response.text().catch(() => ""));
    return NextResponse.json({ error: FAILED, code: `API_${response.status}` }, { status: 500 });
  }

  return NextResponse.json({ message: "Your message has been received." }, { status: 201 });
}
