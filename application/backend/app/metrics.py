import time

from fastapi import Request, Response
from prometheus_client import (
    CollectorRegistry,
    Counter,
    Histogram,
    generate_latest,
    CONTENT_TYPE_LATEST,
)


def instrument(app):
    registry = CollectorRegistry()

    requests = Counter(
        "infratwin_http_requests_total",
        "Total HTTP requests",
        ["method", "route", "status"],
        registry=registry,
    )

    latency = Histogram(
        "infratwin_http_request_duration_seconds",
        "HTTP request processing duration",
        ["method", "route"],
        registry=registry,
    )

    @app.middleware("http")
    async def collect_metrics(request: Request, call_next):
        if request.url.path == "/metrics":
            return await call_next(request)

        start = time.perf_counter()
        status = 500

        try:
            response = await call_next(request)
            status = response.status_code
            return response
        finally:
            route = getattr(
                request.scope.get("route"),
                "path",
                "unmatched",
            )

            requests.labels(
                request.method, route, str(status)
            ).inc()

            latency.labels(
                request.method, route
            ).observe(time.perf_counter() - start)

    @app.get("/metrics", include_in_schema=False)
    def metrics():
        return Response(
            content=generate_latest(registry),
            headers={"Content-Type": CONTENT_TYPE_LATEST},
        )
