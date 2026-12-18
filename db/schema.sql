-- Caine Fixology database schema (Turso / libSQL)
-- The app also creates this table automatically on the first request,
-- so running this file is optional: `npm run db:migrate`

CREATE TABLE IF NOT EXISTS repair_requests (
  id            TEXT PRIMARY KEY,
  reference     TEXT NOT NULL UNIQUE,          -- e.g. CF-7K3Q9P, shown to the customer
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  item_slug     TEXT NOT NULL,                 -- matches src/config/categories.ts
  item_name     TEXT NOT NULL,
  model         TEXT NOT NULL,
  year          TEXT,
  description   TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'new',   -- new | contacted | in_progress | completed | cancelled
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_repair_requests_created_at ON repair_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_repair_requests_email ON repair_requests (email);
