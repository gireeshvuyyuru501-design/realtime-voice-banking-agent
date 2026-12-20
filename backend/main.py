from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import httpx
import random
import time

PROJECT = "Real-Time Voice Banking Agent"
PROJECT_NUMBER = 110
OLLAMA_URL = "http://localhost:11434"

app = FastAPI(title=PROJECT, version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InvestigationRequest(BaseModel):
    question: str = Field(min_length=3, max_length=1000)
    context: Optional[str] = None

@app.get("/health")
def health():
    return {"status": "healthy", "project": PROJECT_NUMBER, "model": "qwen2.5:3b"}

@app.get("/api/overview")
def overview():
    base = [
        {"label": "Active cases", "value": str(random.randint(18, 42)), "change": "+8.4%"},
        {"label": "AI investigations", "value": str(random.randint(120, 260)), "change": "+12.1%"},
        {"label": "Human approvals", "value": str(random.randint(5, 18)), "change": "-3.2%"},
        {"label": "Data quality", "value": "98.6%", "change": "+1.4%"},
    ]
    return {
        "title": PROJECT,
        "subtitle": "Conversational account assistance",
        "scenario": "Duplicate Starbucks charges",
        "kpis": base,
        "trend": [random.randint(42, 92) for _ in range(14)],
        "events": [
            {"name": "Synthetic analysis completed", "status": "completed", "time": "2 min ago"},
            {"name": "Evidence retrieved", "status": "completed", "time": "8 min ago"},
            {"name": "Human review queued", "status": "pending", "time": "14 min ago"},
            {"name": "Audit record recorded", "status": "completed", "time": "21 min ago"},
        ],
        "records": [
            {"id": "SX-10482", "entity": "Duplicate Starbucks charges", "signal": "Medium", "confidence": 91, "status": "In review"},
            {"id": "SX-10483", "entity": "Secondary synthetic entity", "signal": "Low", "confidence": 76, "status": "Resolved"},
            {"id": "SX-10484", "entity": "Tertiary synthetic entity", "signal": "High", "confidence": 96, "status": "Escalated"},
        ],
    }

@app.post("/api/investigate")
async def investigate(payload: InvestigationRequest):
    started = time.time()
    prompt = f"""You are an enterprise AI engineering assistant. Use only the synthetic context below.
Project: {PROJECT}
Question: {payload.question}
Return a concise evidence-backed analysis with: Summary, Evidence, Risk, and Recommended next action.
Clearly state that no real-world action was taken."""
    try:
        async with httpx.AsyncClient(timeout=180.0) as client:
            response = await client.post(
                f"{OLLAMA_URL}/api/generate",
                json={"model": "qwen2.5:3b", "prompt": prompt, "stream": False, "options": {"num_ctx": 2048}},
            )
            response.raise_for_status()
            answer = response.json().get("response", "").strip()
    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail=f"Ollama is unavailable or the model could not run: {type(exc).__name__}",
        )
    return {
        "answer": answer,
        "latency_ms": round((time.time() - started) * 1000),
        "model": "qwen2.5:3b",
        "sources": [
            {"title": "Synthetic telemetry dataset", "reference": "DATA-110-01"},
            {"title": "Project investigation policy", "reference": "POLICY-110-02"},
        ],
    }

@app.get("/api/ollama")
async def ollama():
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(f"{OLLAMA_URL}/api/tags")
            response.raise_for_status()
            models = [m["name"] for m in response.json().get("models", [])]
            return {"available": True, "models": models}
    except Exception:
        return {"available": False, "models": []}

