import logging

from fastapi import APIRouter, Depends
from fastapi import HTTPException

from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.database import get_session
from app.models import Server
from app.schemas import (
    ServerRead,
    InventoryResponse
)


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/servers",
    tags=["Infrastructure Inventory"]
)


@router.get(
    "",
    response_model=InventoryResponse
)
def list_servers(
    db: Session = Depends(get_session)
):
    try:
        servers = db.scalars(
            select(Server).order_by(Server.id)
        ).all()

        return {
            "total": len(servers),
            "servers": servers
        }

    except SQLAlchemyError:
        logger.warning("Inventory query failed")

        raise HTTPException(
            status_code=503,
            detail="Inventory database unavailable"
        )


@router.get(
    "/{server_id}",
    response_model=ServerRead
)
def get_server(
    server_id: int,
    db: Session = Depends(get_session)
):
    try:
        server = db.get(Server, server_id)

    except SQLAlchemyError:
        logger.warning("Server query failed")

        raise HTTPException(
            status_code=503,
            detail="Inventory database unavailable"
        )

    if server is None:
        raise HTTPException(
            status_code=404,
            detail="Server not found"
        )

    return server
