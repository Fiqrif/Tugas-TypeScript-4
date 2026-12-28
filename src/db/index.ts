import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

export const db = drizzle({
  connection: {
    url:
      process.env.TURSO_DATABASE_URL ??
      process.env.DB_FILE_NAME ??
      "file:dev.db",
    authToken: process.env.TURSO_AUTH_TOKEN ?? process.env.DB_AUTH_TOKEN,
  },
  schema,
});