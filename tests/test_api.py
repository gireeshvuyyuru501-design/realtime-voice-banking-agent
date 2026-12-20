from fastapi.testclient import TestClient
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from backend.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_overview():
    response = client.get("/api/overview")
    assert response.status_code == 200
    assert len(response.json()["kpis"]) == 4

def test_investigate_invalid_input():
    response = client.post("/api/investigate", json={"question": "x"})
    assert response.status_code == 422
