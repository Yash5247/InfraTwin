FROM python:3.12-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /application

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app
COPY alembic.ini .
COPY migrations ./migrations


FROM base AS test

COPY requirements-dev.txt .

RUN pip install --no-cache-dir -r requirements-dev.txt

COPY tests ./tests

RUN python -m pytest -q

CMD ["python", "-m", "pytest", "-q"]


FROM base AS runtime

RUN groupadd --gid 10001 infratwin \
    && useradd --uid 10001 \
    --gid infratwin \
    --no-create-home infratwin

USER 10001:10001

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
