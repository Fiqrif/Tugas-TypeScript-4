import { createClient } from "@libsql/client/web";
import { drizzle } from "drizzle-orm/libsql/web";
import * as schema from "./schema";

const client = createClient({
  url:
    process.env.TURSO_DATABASE_URL ??
    process.env.DB_FILE_NAME ??
    "file:dev.db",
  authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DB_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });