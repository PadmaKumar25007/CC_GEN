import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { getDatabase } from './database/connection.js';
import { initializeDatabase } from './database/schema.js';
import healthRoutes from './routes/health.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const PORT = Number(process.env.PORT || 5000);
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

// Open SQLite and create tables on first run (storage/database/cc_gen.db).
initializeDatabase(getDatabase());

const app = express();
app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());

app.use('/api', healthRoutes);
// Future phases mount routers here, e.g.:
// app.use('/api/projects', projectRoutes);
// app.use('/api/jobs', jobRoutes);        // + SSE progress stream
// app.use('/api/exports', exportRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, '127.0.0.1', () => {
  console.log(`CC GEN backend listening on http://localhost:${PORT}`);
  console.log(`AI service expected at ${process.env.AI_SERVICE_URL || 'http://localhost:8000'}`);
});
