# Engineering validation results

These results describe observed experiments in the local InfraTwin lab. They do not represent production service guarantees.

## CI/CD

Jenkins build #18 completed successfully in 3 minutes 18 seconds. Seven automated tests passed, with no failures or skipped tests. The successful build corresponds to revision `d48bac5`.

## Resilience

| Experiment | Result |
|---|---|
| Application self-healing | 23 seconds |
| Horizontal scaling | 1 → 2 → 1 replicas |
| Rollback following unsuccessful deployment | Verified |
| Monitoring incident drill | Firing and resolved notifications verified |

## Performance

Final recorded batches:

| Concurrent requests | Requests | Errors | Throughput (req/s) | P95 (ms) |
|---:|---:|---:|---:|---:|
| 1 | 100 | 0 | 42.51 | 52.09 |
| 5 | 100 | 0 | 33.00 | 277.24 |
| 10 | 100 | 0 | 47.70 | 405.26 |

## Database recovery

- Fresh backup restoration: 1.342 seconds.
- Records recovered: 3 of 3, with matching SHA-256 checksums.
- Scheduled backup archive validation and restore: passed.
- Follow-up restore measured using a monotonic timer: 525.66 ms.
- An earlier wall-clock measurement was invalid because the clock moved backwards.

## Limitations

Small dataset, single physical host, and limited sample sizes. Full infrastructure recovery time and production capacity have not been measured.
