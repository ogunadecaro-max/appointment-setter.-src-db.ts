import { Pool } from "pg";
import { env } from "./config.js";

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  // Supabase/most hosted PG require SSL; relax only for local dev.
  ssl: env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30_000,
});

pool.on("error", (err) => {
  // A dropped idle connection shouldn't crash the whole process.
  console.error("Unexpected Postgres pool error", err);
});
