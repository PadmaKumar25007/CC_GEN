"""CC GEN AI service (FastAPI) — Phase 1 foundation.

Only health/info endpoints exist so far. Speech recognition
(Faster-Whisper), transliteration (IndicXlit) and translation
(IndicTrans2) are intentionally NOT implemented or installed yet;
they arrive in later phases after their interfaces, sizes and
licenses have been verified. Nothing here fabricates AI results.
"""

import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS", "http://localhost:5173,http://localhost:5000"
    ).split(",")
    if origin.strip()
]

app = FastAPI(title="CC GEN AI Service", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET"],
    allow_headers=["*"],
)

# Honest model status: nothing is installed in Phase 1.
MODEL_STATUS = {
    "faster_whisper": "not_installed",
    "indic_xlit": "not_installed",
    "indic_trans2": "not_installed",
}


@app.get("/health")
def health() -> dict:
    """Liveness probe used by the Express backend."""
    return {
        "status": "ok",
        "service": "cc-gen-ai-service",
        "version": "0.1.0",
        "models": MODEL_STATUS,
    }


@app.get("/")
def root() -> dict:
    return {
        "service": "cc-gen-ai-service",
        "status": "foundation-only",
        "models": MODEL_STATUS,
        "note": (
            "Transcription/transliteration/translation endpoints arrive "
            "in later phases. See README.md."
        ),
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=os.getenv("AI_SERVICE_HOST", "127.0.0.1"),
        port=int(os.getenv("AI_SERVICE_PORT", "8000")),
        reload=False,
    )
