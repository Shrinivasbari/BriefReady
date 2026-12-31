
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200


def test_short_request_rejected():
    response = client.post(
        "/api/analyze",
        json={"request_text": "Hello"}
    )
    assert response.status_code == 422


def test_long_request_rejected():
    response = client.post(
        "/api/analyze",
        json={"request_text": "A" * 10001}
    )
    assert response.status_code == 422


def test_empty_request_rejected():
    response = client.post(
        "/api/analyze",
        json={"request_text": ""}
    )
    assert response.status_code == 422


def test_missing_request_field_rejected():
    response = client.post("/api/analyze", json={})
    assert response.status_code == 422
