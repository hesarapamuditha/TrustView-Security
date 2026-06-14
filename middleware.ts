import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Apply middleware protection, but skip static assets and standard API routes
  matcher: ["/admin/:path*"],
};
