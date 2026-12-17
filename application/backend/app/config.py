import os
from pathlib import Path

from sqlalchemy import URL


APP_NAME = "InfraTwin"
APP_VERSION = "0.1.0"

DB_HOST = os.getenv("DB_HOST", "192.168.56.12")
DB_PORT = int(os.getenv("DB_PORT", "5432"))
DB_NAME = os.getenv("DB_NAME", "infratwin")
DB_USER = os.getenv("DB_USER", "infratwin_app")

DB_PASSWORD_FILE = os.getenv(
    "DB_PASSWORD_FILE",
    "/run/secrets/db_password"
)


def database_url() -> URL:
    password = Path(
        DB_PASSWORD_FILE
    ).read_text().rstrip("\r\n")

    return URL.create(
        drivername="postgresql+psycopg",
        username=DB_USER,
        password=password,
        host=DB_HOST,
        port=DB_PORT,
        database=DB_NAME,
        query={
            "sslmode": "require",
            "connect_timeout": "5"
        }
    )
