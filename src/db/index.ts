import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

export const db = drizzle({
  connection: {
    url: process.env.DB_FILE_NAME ?? "file:dev.db",
    authToken: process.env.DB_AUTH_TOKEN,
  },
  schema,
});