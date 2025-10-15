// src/lib/email.ts
import { Resend } from "resend";
import EnquiryEmail from "@/emails/EnquiryEmail";

export const resend = new Resend(process.env.RESEND_API_KEY ?? "");

const TO = (process.env.ADMIN_NOTIFY_TO || process.env.ADMIN_EMAILS || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

type Payload = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  date?: string;
  preferredDate?: string;
};

export async function sendEnquiryEmail(p: Payload) {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY missing");
  if (!TO.length) throw new Error("No recipients: set ADMIN_NOTIFY_TO or ADMIN_EMAILS");

  const from = process.env.FROM_EMAIL || "MPM Studios <onboarding@resend.dev>";
  const when = p.preferredDate ?? p.date ?? "";

  const { data, error } = await resend.emails.send({
    from,
    to: TO,
    subject: `New enquiry from ${p.name}${p.service ? ` · ${p.service}` : ""}`,
    react: EnquiryEmail({
      name: p.name,
      email: p.email,
      phone: p.phone,
      service: p.service,
      date: when,
      message: p.message,
    }),
  });

  if (error) {
    const msg = String((error as any)?.message || error);
    // Don’t throw on Resend sandbox restriction during dev
    if (process.env.NODE_ENV !== "production" && msg.includes("only send testing emails")) {
      console.warn("Resend sandbox: email restricted to account email. Set ADMIN_NOTIFY_TO to your own email or verify a domain.");
      return null;
    }
    throw new Error(msg);
  }
  return data;
}