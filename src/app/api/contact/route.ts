import { NextResponse } from "next/server";
import type { ContactPayload } from "@/lib/contact/mailto";
import { sendViaFormSubmit } from "@/lib/contact/formSubmit";
import { isContactEmailConfigured, sendContactEmail } from "@/lib/contact/sendContactEmail";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function parseBody(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return null;
  }
  const trimmed = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };
  if (!trimmed.name || !trimmed.email || !trimmed.message) return null;
  if (!isValidEmail(trimmed.email)) return null;
  if (trimmed.message.length > 5000 || trimmed.name.length > 120) return null;
  return trimmed;
}

export async function POST(req: Request) {
  try {
    const payload = parseBody(await req.json());
    if (!payload) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    if (isContactEmailConfigured()) {
      await sendContactEmail(payload);
      return NextResponse.json({
        ok: true,
        message: "Message sent successfully.",
      });
    }

    await sendViaFormSubmit(payload);

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("[contact] send failed:", error);
    return NextResponse.json(
      {
        error: `Could not send right now. Please email ${siteConfig.email} directly.`,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    resendConfigured: isContactEmailConfigured(),
    formSubmitEnabled: true,
    to: siteConfig.email,
  });
}
