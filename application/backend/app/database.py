from functools import lru_cache

from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.config import database_url


@lru_cache(maxsize=1)
def get_engine():
    return create_engine(
        database_url(),
        pool_size=3,
        max_overflow=2,
        pool_timeout=5,
        pool_pre_ping=True
    )


def get_session():
    try:
        engine = get_engine()
    except (OSError, ValueError):
        raise HTTPException(
            status_code=503,
            detail="Database configuration unavailable"
        )

    with Session(engine) as session:
        yield session
