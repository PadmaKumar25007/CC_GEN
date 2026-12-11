import { useServiceHealth } from '../hooks/useServiceHealth.js';

function StatusDot({ ok }) {
  return (
    <span
      className={`inline-block h-2.5 w-2.5 rounded-full ${ok ? 'bg-emerald-400' : 'bg-rose-500'}`}
      aria-label={ok ? 'online' : 'offline'}
    />
  );
}

function Row({ label, ok, detail }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="flex items-center gap-2 text-sm text-slate-300">
        <StatusDot ok={ok} /> {label}
      </span>
      <span className="text-xs text-slate-500">{detail}</span>
    </div>
  );
}

/**
 * Live status card: Frontend -> Express (/api/health) -> SQLite + FastAPI.
 * Values come from real HTTP calls; nothing here is hard-coded as "online".
 */
export default function ServiceStatus() {
  const { health, loading, error, refresh } = useServiceHealth();

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-semibold">Service status</h2>
        <button
          type="button"
          onClick={refresh}
          className="rounded-md border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
        >
          Refresh
        </button>
      </div>

      {loading && <p className="text-sm text-slate-400">Checking services…</p>}
      {error && (
        <p className="text-sm text-rose-400">
          {error}. Is the backend running? <code>cd backend &amp;&amp; npm run dev</code>
        </p>
      )}

      {health && (
        <div className="divide-y divide-slate-800">
          <Row label="Express backend" ok={health.status === 'ok'} detail={`:${health.port ?? ''}`} />
          <Row label="SQLite database" ok={Boolean(health.database?.ok)} detail={health.database?.path ?? ''} />
          <Row
            label="Python AI service"
            ok={Boolean(health.aiService?.ok)}
            detail={health.aiService?.ok ? health.aiService?.service ?? 'responding' : 'not responding'}
          />
        </div>
      )}
    </section>
  );
}
