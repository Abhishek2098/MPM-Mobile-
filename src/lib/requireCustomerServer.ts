import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyCustomerToken } from "@/lib/customerAuth";

// Payload is created in createCustomerToken(sub, email)
type CustomerSession = { sub: string; email?: string; exp: number };

export async function getCustomerSession(): Promise<CustomerSession | null> {
  const c = await cookies();
  const token = c.get("customer_session")?.value || null;
  const payload = await verifyCustomerToken(token);
  if (!payload) return null;
  return {
    sub: payload.sub,
    email: payload.phone, // we stored email in 'phone' field earlier
    exp: payload.exp,
  };
}

/** Hard-gate an album page by token. Redirects to login if missing/invalid. */
export async function requireCustomerForToken(token: string) {
  const sess = await getCustomerSession();
  if (!sess || sess.sub == null) {
    redirect(`/customer/login?next=/c/${encodeURIComponent(token)}`);
  }
  if (sess.sub !== (await shareIdForToken(token))) {
    // Session exists but for a different share → force re-login
    redirect(`/customer/login?next=/c/${encodeURIComponent(token)}`);
  }
}

async function shareIdForToken(token: string) {
  // lightweight DB lookup done inline to avoid importing prisma here
  const { prisma } = await import("@/lib/prisma");
  const share = await prisma.share.findFirst({
    where: { token, expiresAt: { gt: new Date() } },
    select: { id: true },
  });
  return share?.id ?? null;
}