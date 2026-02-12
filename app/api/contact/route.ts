import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json()) as ContactPayload;

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !company || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid contact payload" },
      { status: 400 },
    );
  }

  console.log("Contact form submission:", { name, email, company, message });

  return NextResponse.json({ ok: true });
}
