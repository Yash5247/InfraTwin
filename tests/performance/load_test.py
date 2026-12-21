import sys
import time
import math
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor

URL = sys.argv[1]
REQUESTS = 100

def request(_):
    start = time.perf_counter()
    success = False

    try:
        with urlopen(URL, timeout=5) as response:
            response.read()
            success = response.status == 200
    except Exception:
        pass

    latency = (time.perf_counter() - start) * 1000
    return success, latency

for concurrency in [1, 5, 10]:
    start = time.perf_counter()

    with ThreadPoolExecutor(max_workers=concurrency) as pool:
        results = list(pool.map(request, range(REQUESTS)))

    duration = time.perf_counter() - start
    successful = sum(ok for ok, _ in results)
    errors = REQUESTS - successful
    latencies = sorted(ms for ok, ms in results if ok)

    print(f"\nConcurrency: {concurrency}")
    print(f"Total requests: {REQUESTS}")
    print(f"Successful requests: {successful}")
    print(f"Failed requests: {errors}")
    print(f"Throughput: {successful / duration:.2f} req/s")
    print(f"Error rate: {errors / REQUESTS * 100:.2f}%")

    if latencies:
        for p in [50, 95, 99]:
            index = math.ceil(len(latencies) * p / 100) - 1
            print(f"P{p} latency: {latencies[index]:.2f} ms")

    if errors:
        print("Stopping load escalation due to errors.")
        sys.exit(1)
