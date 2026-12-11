import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';

const backendDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const uploadsDir = path.join(backendDir, '..', 'storage', 'uploads');

const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB || 500);
const ALLOWED_EXTENSIONS = new Set(['.mp4']);
const ALLOWED_MIMETYPES = new Set(['video/mp4']);

/**
 * Multer configuration for video uploads (wired to a route in Phase 2).
 * Files are stored under server-generated names in storage/uploads/ —
 * client-supplied filenames/paths are never trusted or used as paths.
 */
const storage = multer.diskStorage({
  destination(req, file, cb) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    cb(null, `${unique}${path.extname(file.originalname).toLowerCase()}`);
  },
});

function fileFilter(req, file, cb) {
  const extOk = ALLOWED_EXTENSIONS.has(path.extname(file.originalname).toLowerCase());
  const mimeOk = ALLOWED_MIMETYPES.has(file.mimetype);
  if (extOk && mimeOk) return cb(null, true);
  const err = new Error('Only MP4 video files are accepted');
  err.status = 400;
  return cb(err);
}

export const uploadVideo = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024 },
});
