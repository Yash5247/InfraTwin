import pytest

from fastapi.testclient import TestClient

from sqlalchemy import create_engine
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database import get_session
from app.models import Base, Server


@pytest.fixture
def client():
    engine = create_engine(
        "sqlite://",
        connect_args={
            "check_same_thread": False
        },
        poolclass=StaticPool
    )

    Base.metadata.create_all(engine)

    with Session(engine) as session:
        session.add_all([
            Server(
                hostname="control-01",
                ip_address="192.168.56.10",
                role="Controller"
            ),
            Server(
                hostname="app-01",
                ip_address="192.168.56.11",
                role="Application"
            ),
            Server(
                hostname="db-01",
                ip_address="192.168.56.12",
                role="Database"
            )
        ])

        session.commit()

    def override_session():
        with Session(engine) as session:
            yield session

    app.dependency_overrides[
        get_session
    ] = override_session

    try:
        with TestClient(app) as test_client:
            yield test_client
    finally:
        app.dependency_overrides.clear()
        engine.dispose()


def test_liveness(client):
    response = client.get("/health/live")

    assert response.status_code == 200
    assert response.json()["status"] == "alive"


def test_readiness(client):
    response = client.get("/health/ready")

    assert response.status_code == 200
    assert response.json()["database"] == "connected"


def test_server_inventory(client):
    response = client.get("/api/servers")

    assert response.status_code == 200

    data = response.json()

    assert data["total"] == 3
    assert data["servers"][0]["hostname"] == "control-01"


def test_get_server(client):
    response = client.get("/api/servers/1")

    assert response.status_code == 200
    assert response.json()["hostname"] == "control-01"


def test_missing_server(client):
    response = client.get("/api/servers/999")

    assert response.status_code == 404


def test_database_unavailable(client):
    class BrokenSession:
        def execute(self, *args, **kwargs):
            raise SQLAlchemyError(
                "Simulated database failure"
            )

    def broken_session():
        yield BrokenSession()

    app.dependency_overrides[
        get_session
    ] = broken_session

    response = client.get("/health/ready")

    assert response.status_code == 503


def test_database_failure_does_not_break_liveness(client):
    class BrokenSession:
        def execute(self, *args, **kwargs):
            raise SQLAlchemyError(
                "Simulated database failure"
            )

    def broken_session():
        yield BrokenSession()

    app.dependency_overrides[
        get_session
    ] = broken_session

    assert client.get("/health/ready").status_code == 503
    assert client.get("/health/live").status_code == 200
