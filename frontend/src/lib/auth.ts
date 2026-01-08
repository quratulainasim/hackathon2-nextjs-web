import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { Kysely } from "kysely";
import { PostgresJSDialect } from "kysely-postgres-js";
import postgres from "postgres";

/**
 * Better Auth Server Configuration
 *
 * CRITICAL REQUIREMENTS:
 * 1. nextCookies() plugin is REQUIRED for Next.js 15 App Router
 * 2. jwt() plugin is REQUIRED for cross-stack API authentication
 * 3. Database tables are created automatically on first request
 * 4. BETTER_AUTH_SECRET must be a cryptographically secure random string
 * 5. DATABASE_URL must include ?sslmode=require for Neon
 */

// Create postgres-js client (works great with Neon)
const sql = postgres(process.env.DATABASE_URL || "");

// Create Kysely instance
const db = new Kysely({
  dialect: new PostgresJSDialect({ postgres: sql }),
});

export const auth = betterAuth({
  database: {
    provider: "pg",
    db: db as any,
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Disabled for development/testing
  },
  secret: process.env.BETTER_AUTH_SECRET || "fallback_secret_for_dev",

  // CRITICAL: nextCookies plugin enables session management in Next.js App Router
  // CRITICAL: jwt plugin enables cross-stack JWT token generation
  plugins: [
    nextCookies(),
    jwt()
  ],

  // Session optimization for Next.js App Router
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes cache
    }
  },

  // Enable debug mode in development
  debug: process.env.NODE_ENV === "development",
});
