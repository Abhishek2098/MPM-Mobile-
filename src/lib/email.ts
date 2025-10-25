import { Resend } from "resend";

const RESEND_KEY = process.env.RESEND_API_KEY!;
const FROM = process.env.FROM_EMAIL || "MPM Studios <onboarding@resend.dev>";

let resend: Resend | null = null;
function getResend() {
  if (!resend) resend = new Resend(RESEND_KEY);
  return resend;
}

export async function sendCustomerInviteEmail(opts: {
  to: string;
  inviterEmail: string;
  albumName: string;
  link: string;
}) {
  const { to, inviterEmail, albumName, link } = opts;
  const subject = `${inviterEmail} invited you to view “${albumName}”`;
  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu">
      <h2 style="margin:0 0 12px">You're invited to view <em>${albumName}</em></h2>
      <p>${inviterEmail} has invited you to view an album.</p>
      <p>
        <a href="${link}" style="display:inline-block;padding:10px 16px;background:#111;color:#fff;text-decoration:none;border-radius:8px">
          Open album
        </a>
      </p>
      <p>If prompted, enter your email and the one-time code to access.</p>
    </div>
  `;

  const r = getResend();
  const { error } = await r.emails.send({ from: FROM, to, subject, html });
  if (error) throw new Error((error as any)?.message || "Resend send failed");
}