# CC GEN — AI-Powered Multilingual Caption Generator & Editor

A **local-first** web app: upload an already-edited MP4, generate editable
timestamped subtitles with local AI, style them, preview them burned-in
style over the video, and export. **You can edit subtitles — never the
original video.** No cloud storage, accounts, or paid APIs.

Planned languages: Tamil+English (Tanglish), Telugu, Malayalam, Kannada,
Hindi (Hinglish), Bengali, Marathi, Gujarati, Punjabi, Urdu + English,
and English-only. Recognition starts with Tanglish/Hinglish experiments
and expands only after accuracy is measured.

## Architecture

```
React + Vite + Tailwind (frontend/, :5173)
  └─ HTTP/JSON ─▶ Express + SQLite + FFmpeg (backend/, :5000)
                    └─ HTTP/JSON ─▶ FastAPI AI service (ai-service/, :8000)
                                      ├─ Faster-Whisper     (later phase)
                                      ├─ IndicXlit          (later phase)
                                      └─ IndicTrans2        (later phase)
Local files: storage/{uploads,audio,captions,exports,database}
Processing progress (later phases): Server-Sent Events from Express.
```

Responsibilities stay separate: Express owns APIs, files, the database and
jobs; Python owns all AI/language work; React owns the editor UI. A single
caption-style JSON will drive both the browser preview and the final
ASS/FFmpeg render (later phase), with Noto Sans fonts bundled locally.

## Status

**Phase 1 — Project foundation (this milestone):** monorepo layout, three
independently runnable services, SQLite schema, health checks end-to-end
(frontend status card → Express → SQLite + FastAPI), landing page.
Uploads, transcription, the editor, themes and export are **not** built yet.
No AI models are installed; `/health` on the AI service reports them honestly
as `not_installed`.

## Prerequisites

- Node.js 18+ (developed on Node 22) and npm
- Python 3.10+ (developed on 3.12)
- FFmpeg — **not needed for Phase 1**; required from the audio-extraction
  phase onward. Verify with `ffmpeg -version`.

## Setup (first time)

Run each block in a separate terminal, from `C:\Projects\CC_GEN`:

```powershell
# 1) Frontend deps
cd frontend; npm install; cd ..

# 2) Backend deps
cd backend; npm install; cd ..

# 3) AI service (virtual env recommended)
cd ai-service
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd ..
```

Optional configuration: copy each `.env.example` to `.env` in `frontend/`,
`backend/`, `ai-service/` and adjust if needed. Defaults work as-is.

## Run (development)

Three terminals, one per service:

```powershell
# Terminal 1 — AI service
cd ai-service; .\venv\Scripts\Activate.ps1; python main.py
# → http://localhost:8000/health

# Terminal 2 — Backend (creates storage/database/cc_gen.db on first run)
cd backend; npm run dev
# → http://localhost:5000/api/health

# Terminal 3 — Frontend
cd frontend; npm run dev
# → http://localhost:5173
```

Open http://localhost:5173 — the landing page's **Service status** card
polls `GET /api/health` every 5s and shows live (green/red) state for the
backend, SQLite and the AI service. If the AI service is not running, its
row shows "not responding" while the rest still work.

### Verify without the browser

```powershell
Invoke-RestMethod http://localhost:8000/health     # AI service
Invoke-RestMethod http://localhost:5000/api/health # backend + DB + AI check
```

Expected: `"status": "ok"`, `database.ok: true`, and `aiService.ok: true`
with `models: { faster_whisper: "not_installed", … }` while models are absent.

## Project layout

```
frontend/src/   components/ pages/ editor/ styles/ services/ hooks/ utils/
backend/        routes/ controllers/ services/ database/ middleware/ jobs/ server.js
ai-service/     speech/ transliteration/ translation/ processing/ main.py
storage/        uploads/ audio/ captions/ exports/ database/   (git-ignored contents)
```

## Roadmap (one phase at a time, verified before moving on)

1. **Foundation** — ✅ this milestone
2. Video upload + preview player, project records, FFmpeg audio extraction, job + SSE progress
3. Faster-Whisper transcription (English + Tanglish/Hinglish experiments), SRT/ASS generation
4. Subtitle editor (text/timing CRUD, split/merge, SRT import, tracks)
5. Caption themes + live preview styling; IndicXlit/IndicTrans2 tracks
6. FFmpeg caption-burned export + SRT download

## Rules

Uploaded videos, generated media, the SQLite file, model weights and `.env`
files are git-ignored and must never be committed. Client input never
supplies filesystem paths to the API; uploads get server-generated names.
