import logging
from app.metrics import instrument

from fastapi import FastAPI
from fastapi import Depends, HTTPException

from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.config import APP_NAME, APP_VERSION
from app.database import get_session
from app.routers.servers import router


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s %(message)s"
)

logger = logging.getLogger(__name__)

app = FastAPI(
    title="InfraTwin Infrastructure API",
    version=APP_VERSION
)

app.include_router(router)
instrument(app)


@app.get("/")
def root():
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "documentation": "/docs"
    }


@app.get("/health/live")
def liveness():
    return {
        "status": "alive",
        "service": APP_NAME
    }


@app.get("/health/ready")
def readiness(
    db: Session = Depends(get_session)
):
    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "ready",
            "database": "connected"
        }

    except SQLAlchemyError:
        logger.warning("Database readiness check failed")

        raise HTTPException(
            status_code=503,
            detail="Database unavailable"
        )
