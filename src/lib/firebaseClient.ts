// src/lib/firebaseClient.ts
// Single place to init the web SDK (modular)
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type Auth,
} from "firebase/auth";

const cfg = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
};

const app = getApps().length ? getApp() : initializeApp(cfg);

export const getFirebaseAuth = () => getAuth(app);
export { RecaptchaVerifier, signInWithPhoneNumber };

/**
 * Ensure an invisible reCAPTCHA exists and return it.
 * This tries BOTH constructor signatures (modular first, then compat)
 * to avoid auth/argument-error across SDK versions.
 */
export function ensureInvisibleRecaptcha(auth: Auth, anchorId = "recaptcha-container") {
  if (typeof window === "undefined") return null;

  // reuse if we already made one
  const key = "__recaptchaVerifier";
  const existing = (window as any)[key] as RecaptchaVerifier | undefined;
  if (existing) return existing;

  let verifier: RecaptchaVerifier;
  try {
    // Modular signature
    verifier = new RecaptchaVerifier(auth, anchorId, { size: "invisible" });
  } catch {
    // Compat signature
    // @ts-ignore – allow compat ctor shape
    verifier = new RecaptchaVerifier(anchorId, { size: "invisible" }, auth);
  }

  // Render once so it’s ready (especially in invisible mode)
  // If already rendered, this is a no-op.
  // @ts-ignore: types don’t expose render() return sometimes
  if (typeof (verifier as any).render === "function") {
    (verifier as any).render().catch(() => {});
  }

  (window as any)[key] = verifier;
  return verifier;
}