import type { NextAuthConfig } from "next-auth";

// Minimal config for middleware (no DB/Prisma)
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      if (pathname.startsWith("/admin")) {
        if (!isLoggedIn) return false;
        const role = (auth?.user as { role?: string })?.role;
        return role === "ADMIN";
      }
      if (pathname.startsWith("/distributor")) {
        if (!isLoggedIn) return false;
        const role = (auth?.user as { role?: string })?.role;
        return ["DISTRIBUTOR", "ADMIN"].includes(role ?? "");
      }
      if (pathname.startsWith("/retailer")) {
        if (!isLoggedIn) return false;
        const role = (auth?.user as { role?: string })?.role;
        return ["RETAILER", "ADMIN"].includes(role ?? "");
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (token) {
        (session.user as { role?: string; id?: string }).role = token.role as string;
        (session.user as { role?: string; id?: string }).id = token.id as string;
      }
      return session;
    },
  },
  providers: [], // filled in auth.ts
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET ?? "fallback-secret-change-in-production",
};
