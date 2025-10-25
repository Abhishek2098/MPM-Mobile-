// src/emails/sendInvite.ts
import { Resend } from "resend";

type Args = {
  to: string;
  albumName: string;
  url: string; // link the recipient should click
};

const FROM =
  process.env.FROM_EMAIL?.trim() ||
  `MPM Studios <noreply@mpmstudio.in>`; // safe default

const resend =
  process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/**
 * Sends an invite email via Resend. In dev (no API key), it just logs.
 */
export async function sendInviteEmail({ to, albumName, url }: Args) {
  const subject = `You're invited to view "${albumName}" on MPM Studios`;

  // very small, inline HTML so it renders everywhere
  const html = `
  <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;line-height:1.5;color:#e5e7eb;background:#0b0b0b;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#111214;border:1px solid #1f2937;border-radius:12px;padding:20px">
      <h1 style="margin:0 0 8px;font-size:18px;color:#fff">${escapeHtml(subject)}</h1>
      <p style="margin:0 0 16px;color:#cbd5e1">
        You've been invited to view this album. Click the button below to open it.
        You'll use your own email plus a one-time passcode (OTP) to access.
      </p>
      <p style="margin:0 0 20px">
        <a href="${url}"
           style="display:inline-block;background:#ffffff;color:#000000;text-decoration:none;
                  padding:10px 16px;border-radius:8px;font-weight:600">
          View album
        </a>
      </p>
      <p style="margin:0;color:#94a3b8;font-size:12px">
        If the button doesn't work, copy & paste this link:<br/>
        <span style="word-break:break-all;color:#9ca3af">${escapeHtml(url)}</span>
      </p>
    </div>
  </div>`;

  const text =
    `You're invited to view "${albumName}" on MPM Studios.\n\n` +
    `Open: ${url}\n\n` +
    `You'll use your own email + a one-time passcode (OTP) to access.`;

  if (!resend) {
    // Dev fallback so the app doesn't crash without an API key
    console.log("[sendInviteEmail:dev]", { to, subject, url });
    return { ok: true, id: "dev-log" };
  }

  const { data, error } = await resend.emails.send({
    from: FROM,
    to,
    subject,
    html,
    text,
  });

  if (error) {
    throw new Error(error.message || "Resend send failed");
  }
  return { ok: true, id: data?.id || null };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}