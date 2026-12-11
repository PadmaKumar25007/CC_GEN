import { checkAiServiceHealth } from '../services/aiServiceClient.js';
import { getDatabase, resolveDatabasePath } from '../database/connection.js';

/**
 * GET /api/health
 * Reports the real state of every local service the frontend needs:
 * this Express process, SQLite (a live `SELECT 1`), and the FastAPI
 * AI service (proxied check). A down AI service degrades the payload,
 * it does not fail the request — the UI shows it as offline.
 */
export async function getHealth(req, res) {
  let database;
  try {
    const row = getDatabase().prepare('SELECT 1 AS ok').get();
    database = { ok: row?.ok === 1, path: resolveDatabasePath() };
  } catch (err) {
    database = { ok: false, error: err.message };
  }

  const aiService = await checkAiServiceHealth();

  res.json({
    status: database.ok ? 'ok' : 'degraded',
    service: 'cc-gen-backend',
    version: '0.1.0',
    uptimeSeconds: Math.round(process.uptime()),
    port: Number(process.env.PORT || 5000),
    database,
    aiService,
    timestamp: new Date().toISOString(),
  });
}
