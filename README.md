# InfraTwin

**Automated data centre infrastructure, DevSecOps and site reliability engineering lab**

InfraTwin is a hands-on, three-VM portfolio project demonstrating infrastructure automation, containerised application deployment, observability, resilience testing and disaster recovery.

## Technology stack

| Area | Tools |
|---|---|
| Infrastructure as code | Terraform, Ansible |
| Application and data | Python, FastAPI, SQLAlchemy, PostgreSQL |
| Container orchestration | Docker, Kubernetes (K3s) |
| CI/CD and security | Jenkins, Trivy, CycloneDX |
| Observability | Prometheus, Grafana, Loki, Alloy, Alertmanager |

## Engineering workflow

```mermaid
flowchart LR
    Code[Source code] --> Build[CI/CD]
    Build --> Test[Tests and security gates]
    Test --> Deploy[Container deployment]
    Deploy --> Observe[Monitoring and validation]
    Observe --> Recover[Recovery testing]
```

## Demonstrated results

| Experiment | Observed result |
|---|---|
| Jenkins build #18 | Successful; 7 of 7 tests passed |
| Application recovery drill | 23 seconds |
| Autoscaling exercise | 1 → 2 → 1 replicas |
| Load test at concurrency 10 | 47.70 requests/s; 0 of 100 failed |
| Fresh database restore | 1.342 seconds |
| Restored inventory records | 3 of 3; matching checksums |

These are observed results from a small virtual lab, not production performance guarantees. Build #18 represents a particular revision, not a guarantee that every subsequent commit passes.

## Repository

- [Application](application/)
- [Kubernetes](kubernetes/)
- [Monitoring](monitoring/)
- [Infrastructure as code](terraform/)
- [Tests](tests/)
- [CI/CD pipeline](Jenkinsfile)

## Scope and limitations

This is an educational engineering lab, not a production high-availability system. The experiments use a small dataset and a single physical host. Cloud deployment is not part of the verified results.

## Author

Yash Mathur
