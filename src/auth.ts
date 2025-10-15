// src/auth.ts (v4)
import type { NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  // ⬇⬇ Switch to JWT so middleware can read it
  session: { strategy: "jwt" },

  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    // Put the user's role into the JWT at login
    async jwt({ token, user }) {
      if (user) {
        // requires a `role` field on your Prisma User model (default 'user')
        token.role = (user as any).role ?? "user";
      }
      return token;
    },
    // Expose role on the session for server/components
    async session({ session, token }) {
      (session.user as any).role = (token as any).role ?? "user";
      return session;
    },
  },
  // optional: a custom sign-in page later
  // pages: { signIn: "/auth/signin" },
};