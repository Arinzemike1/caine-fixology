// Applies db/schema.sql to the Turso database in .env.local
// Usage: npm run db:migrate
import { readFile } from "node:fs/promises";
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL;
if (!url) {
  console.error("TURSO_DATABASE_URL is not set. Add it to .env.local first.");
  process.exit(1);
}

const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
const sql = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
await db.executeMultiple(sql);
console.log("✓ Schema applied to", url);
