const AI_SERVICE_URL = (process.env.AI_SERVICE_URL || 'http://localhost:8000').replace(/\/$/, '');

/**
 * Thin client for the Python FastAPI AI service.
 * Node's built-in fetch (Node >= 18) keeps this dependency-free.
 * Phase 2+ will add transcribe/transliterate/translate calls here;
 * jobs/SSE coordination stays in Express, AI work stays in Python.
 */
export async function checkAiServiceHealth(timeoutMs = 2000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${AI_SERVICE_URL}/health`, { signal: controller.signal });
    if (!response.ok) return { ok: false, error: `HTTP ${response.status}` };
    const data = await response.json();
    return { ok: true, ...data };
  } catch (err) {
    return { ok: false, error: err.name === 'AbortError' ? 'timeout' : 'unreachable' };
  } finally {
    clearTimeout(timer);
  }
}

export { AI_SERVICE_URL };
