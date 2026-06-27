import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../server/env";
import * as schema from "./schema";

// HMR (dev rejimida) qayta-qayta Pool yaratilmasligi uchun global keshlash.
const globalForDb = globalThis as unknown as { pool?: Pool };

const pool = globalForDb.pool ?? new Pool({ connectionString: env.DATABASE_URL });
if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export const db = drizzle(pool, { schema });
export { schema };
