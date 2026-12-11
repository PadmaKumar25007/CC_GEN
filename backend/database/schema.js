/**
 * Initial SQLite schema (Phase 1 foundation).
 *
 * These tables define the data model the later phases will use:
 * one project = one original video + many subtitle tracks;
 * a track = many timestamped segments; jobs track long-running
 * processing (audio extraction, transcription, export) for SSE progress.
 * Upload/transcription features that populate these tables arrive in Phase 2+.
 */
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  video_path TEXT NOT NULL,
  duration_seconds REAL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS subtitle_tracks (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('original','romanized','native_script','english','manual')),
  language_code TEXT NOT NULL,
  is_edited INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS subtitles (
  id TEXT PRIMARY KEY,
  track_id TEXT NOT NULL REFERENCES subtitle_tracks(id) ON DELETE CASCADE,
  start_time REAL NOT NULL,
  end_time REAL NOT NULL,
  text TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  CHECK (end_time > start_time)
);

CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('audio_extract','transcribe','romanize','translate','export')),
  status TEXT NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued','running','succeeded','failed')),
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  error_message TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_tracks_project ON subtitle_tracks(project_id);
CREATE INDEX IF NOT EXISTS idx_subtitles_track_pos ON subtitles(track_id, position);
CREATE INDEX IF NOT EXISTS idx_jobs_project ON jobs(project_id);
`;

/** Create tables/indexes if they do not exist yet. Safe to run on every boot. */
export function initializeDatabase(db) {
  db.exec(SCHEMA_SQL);
}
