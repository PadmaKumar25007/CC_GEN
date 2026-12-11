import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const backendDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/**
 * Resolve the SQLite file path.
 * - DATABASE_PATH env var wins (relative paths resolve from backend/).
 * - Default: <repo>/storage/database/cc_gen.db
 * The API never accepts a filesystem path from clients; this is server config only.
 */
export function resolveDatabasePath() {
  const configured = process.env.DATABASE_PATH;
  if (configured) {
    return path.isAbsolute(configured) ? configured : path.join(backendDir, configured);
  }
  return path.join(backendDir, '..', 'storage', 'database', 'cc_gen.db');
}

let db = null;

/** Open (creating if needed) the SQLite database and apply the schema. */
export function getDatabase() {
  if (db) return db;
  const dbPath = resolveDatabasePath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  db = new Database(dbPath);
  db.pragma('foreign_keys = ON');
  db.pragma('journal_mode = WAL');
  return db;
}

export function closeDatabase() {
  if (db) {
    db.close();
    db = null;
  }
}
