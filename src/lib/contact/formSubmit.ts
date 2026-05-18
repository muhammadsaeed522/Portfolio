import { siteConfig } from "@/data/site";
import type { ContactPayload } from "./mailto";

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.email)}`;

/** Sends contact form via FormSubmit (free). First use requires one-time email activation link. */
export async function sendViaFormSubmit(payload: ContactPayload): Promise<void> {
  const res = await fetch(FORMSUBMIT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      _subject: `Portfolio contact from ${payload.name}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  if (!res.ok) {
    throw new Error(`FormSubmit HTTP ${res.status}`);
  }

  const data = (await res.json()) as { success?: string; message?: string };
  if (data.success !== "true") {
    throw new Error(data.message ?? "FormSubmit failed");
  }
}
