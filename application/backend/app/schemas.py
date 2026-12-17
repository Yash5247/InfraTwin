from pydantic import BaseModel, ConfigDict


class ServerRead(BaseModel):
    model_config = ConfigDict(
        from_attributes=True
    )

    id: int
    hostname: str
    ip_address: str
    role: str


class InventoryResponse(BaseModel):
    total: int
    servers: list[ServerRead]
