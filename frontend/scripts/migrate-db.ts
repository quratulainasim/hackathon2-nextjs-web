/**
 * Better Auth Database Migration Script
 *
 * This script creates the required tables for Better Auth in the database.
 * Run with: npx tsx scripts/migrate-db.ts
 */

import { auth } from "../src/lib/auth";

async function migrate() {
  console.log("Starting Better Auth database migration...");

  try {
    // Better Auth provides a migrate function through the API
    // This will create all necessary tables
    const result = await auth.api.createAuthTables();

    console.log("Migration completed successfully!");
    console.log("Tables created:", result);
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

migrate();
