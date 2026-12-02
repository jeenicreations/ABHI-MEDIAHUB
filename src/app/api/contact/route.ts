import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const service = (body.service ?? "").trim();
    const message = (body.message ?? "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = "Please enter a valid phone / WhatsApp number.";
    }

    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid business email address.";
    }

    if (!service) {
      errors.service = "Please choose the service you are interested in.";
    }

    if (message.length < 10) {
      errors.message =
        "Please share a few details about your goals (min 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, errors, message: "Validation failed." },
        { status: 400 }
      );
    }

    const referenceId = `AMH-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: { name, phone, email, service },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
