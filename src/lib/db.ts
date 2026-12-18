import "server-only";
import { createClient, type Client } from "@libsql/client";

let client: Client | null = null;
let ready: Promise<void> | null = null;

export function isDatabaseConfigured() {
  return Boolean(process.env.TURSO_DATABASE_URL);
}

function getClient(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL;
    if (!url) throw new Error("TURSO_DATABASE_URL is not set");
    client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  }
  return client;
}

/** Same statements as db/schema.sql — runs once per server instance so a fresh database just works. */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS repair_requests (
    id            TEXT PRIMARY KEY,
    reference     TEXT NOT NULL UNIQUE,
    first_name    TEXT NOT NULL,
    last_name     TEXT NOT NULL,
    email         TEXT NOT NULL,
    phone         TEXT NOT NULL,
    item_slug     TEXT NOT NULL,
    item_name     TEXT NOT NULL,
    model         TEXT NOT NULL,
    year          TEXT,
    description   TEXT NOT NULL,
    status        TEXT NOT NULL DEFAULT 'new',
    created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_repair_requests_created_at ON repair_requests (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_repair_requests_email ON repair_requests (email)`,
];

async function ensureSchema() {
  if (!ready) {
    ready = getClient()
      .batch(SCHEMA, "write")
      .then(() => undefined)
      .catch((err) => {
        ready = null;
        throw err;
      });
  }
  return ready;
}

export type NewRepairRequest = {
  id: string;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  itemSlug: string;
  itemName: string;
  model: string;
  year: string;
  description: string;
};

export async function saveRepairRequest(r: NewRepairRequest) {
  await ensureSchema();
  await getClient().execute({
    sql: `INSERT INTO repair_requests
      (id, reference, first_name, last_name, email, phone, item_slug, item_name, model, year, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      r.id,
      r.reference,
      r.firstName,
      r.lastName,
      r.email,
      r.phone,
      r.itemSlug,
      r.itemName,
      r.model,
      r.year || null,
      r.description,
    ],
  });
}
