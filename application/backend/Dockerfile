FROM python:3.12-alpine AS base

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

RUN apk upgrade --no-cache

WORKDIR /application

COPY requirements.txt .

RUN pip install --no-cache-dir --timeout 120 --retries 5 -r requirements.txt

COPY app ./app
COPY alembic.ini .
COPY migrations ./migrations

FROM base AS test

COPY requirements-dev.txt .

RUN pip install --no-cache-dir --timeout 120 --retries 5 -r requirements-dev.txt

COPY tests ./tests

RUN python -m pytest -q

CMD ["python", "-m", "pytest", "-q"]

FROM base AS runtime

RUN addgroup -g 10001 infratwin \
    && adduser -D -H -u 10001 -G infratwin infratwin

RUN chmod -R a+rX /application

USER 10001:10001

RUN python -c "import app; import psycopg; import fastapi; import sqlalchemy"

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
