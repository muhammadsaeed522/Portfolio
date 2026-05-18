import { siteConfig } from "@/data/site";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export function buildMailtoUrl(payload: ContactPayload): string {
  const subject = encodeURIComponent(`Portfolio - ${payload.name}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
  );
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}
