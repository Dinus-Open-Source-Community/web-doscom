import "server-only";

import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema";

// Statically scoped so the bundler traces this directory instead of the project.
const dbFile = join(process.cwd(), "data", "doscom.db");
const migrationsFolder = join(process.cwd(), "drizzle");

type Db = ReturnType<typeof drizzle<typeof schema>>;

// Cached on globalThis so dev hot reloads reuse one connection instead of
// opening a new handle per module instance.
const globalForDb = globalThis as unknown as { __doscomDb?: Db };

// Lazy: importing this module during a build must not touch the filesystem.
export function getDb(): Db {
  if (!globalForDb.__doscomDb) {
    mkdirSync(dirname(dbFile), { recursive: true });
    const sqlite = new Database(dbFile);
    sqlite.pragma("journal_mode = WAL");
    sqlite.pragma("foreign_keys = ON");
    const db = drizzle(sqlite, { schema });
    migrate(db, { migrationsFolder });
    globalForDb.__doscomDb = db;
  }
  return globalForDb.__doscomDb;
}
