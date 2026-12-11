import { useCallback, useEffect, useState } from 'react';
import api from '../services/api.js';

/**
 * Polls the Express health endpoint (GET /api/health), which itself
 * reports SQLite status and whether the Python AI service responds.
 * Returns { health, loading, error, refresh }.
 */
export function useServiceHealth(pollMs = 5_000) {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHealth = useCallback(async () => {
    try {
      const { data } = await api.get('/health');
      setHealth(data);
      setError(null);
    } catch (err) {
      setHealth(null);
      setError(err?.response ? `Backend error ${err.response.status}` : 'Backend unreachable');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
    const id = setInterval(fetchHealth, pollMs);
    return () => clearInterval(id);
  }, [fetchHealth, pollMs]);

  return { health, loading, error, refresh: fetchHealth };
}
