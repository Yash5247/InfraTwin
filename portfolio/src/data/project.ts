export const site = {
  name: "InfraTwin",
  title:
    "InfraTwin | DevOps, Cloud Infrastructure & SRE — Yash Mathur",
  description:
    "An interactive engineering case study demonstrating multi-server infrastructure automation, secure CI/CD, Kubernetes orchestration, observability and disaster recovery.",
  tagline: "Automate. Secure. Observe. Recover.",
  heading:
    "Automated Data Centre Infrastructure & Site Reliability Engineering",
  summary:
    "A practical three-server infrastructure laboratory demonstrating automated provisioning, secure CI/CD, Kubernetes orchestration, observability, incident response and disaster recovery.",
  evidenceNote:
    "This website is an engineering demonstration that replays recorded laboratory evidence. It is not a live production control panel and does not connect to the InfraTwin virtual machines.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")).replace(/\/$/, ""),
  github: "https://github.com/Yash5247/InfraTwin",
  githubUser: "https://github.com/Yash5247",
  linkedin: "https://www.linkedin.com/in/yash-mathur-965134284/",
} as const;

export const author = {
  name: "Yash Mathur",
  positioning:
    "DevOps, Cloud Infrastructure, Site Reliability Engineering and AI Systems",
  projects: [
    {
      name: "InfraTwin",
      href: "https://github.com/Yash5247/InfraTwin",
      note: "Primary project — infrastructure automation and SRE laboratory",
    },
    {
      name: "FinSight AI",
      href: "https://github.com/Yash5247/FinSight_AI",
      note: "Related portfolio project",
    },
    {
      name: "GridTwin AI",
      href: "https://github.com/Yash5247/GridTwin-AI",
      note: "Related portfolio project",
    },
  ],
} as const;

export const nav = [
  { href: "/", label: "Overview" },
  { href: "/architecture", label: "Architecture" },
  { href: "/cicd", label: "CI/CD" },
  { href: "/observability", label: "Observability" },
  { href: "/incident-lab", label: "Incident Lab" },
  { href: "/benchmarks", label: "Benchmarks" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/documentation", label: "Documentation" },
] as const;

export const metrics = [
  {
    value: "3",
    label: "Virtual servers",
    detail: "CONTROL-01, APP-01, DB-01",
  },
  {
    value: "23 s",
    label: "Kubernetes pod recovery",
    detail: "Observed application self-healing drill",
  },
  {
    value: "1.342 s",
    label: "Fresh database restore",
    detail: "Logical backup restored and verified",
  },
  {
    value: "7/7",
    label: "Jenkins build #18 tests",
    detail: "No failed or skipped tests; 3 m 18 s",
  },
  {
    value: "47.70 rps",
    label: "Throughput at concurrency 10",
    detail: "100 requests; 0 failures",
  },
  {
    value: "0",
    label: "Failed requests in final 300-request set",
    detail: "Three recorded batches of 100 requests",
  },
  {
    value: "1 → 2 → 1",
    label: "Horizontal scaling",
    detail: "Replica count exercise, HPA maxReplicas 2",
  },
  {
    value: "3/3",
    label: "Inventory records recovered",
    detail: "Matching SHA-256 checksums",
  },
  {
    value: "8",
    label: "Prometheus alert rules",
    detail: "Validated in monitoring templates",
  },
] as const;

export const techStack = [
  { area: "Infrastructure as code", tools: "Terraform, Ansible" },
  { area: "Application and data", tools: "Python, FastAPI, SQLAlchemy, PostgreSQL" },
  { area: "Orchestration", tools: "Docker, Kubernetes (K3s)" },
  { area: "CI/CD and security", tools: "Jenkins, Trivy, CycloneDX, uv, pytest" },
  {
    area: "Observability",
    tools: "Prometheus, Grafana, Loki, Alloy, Alertmanager",
  },
] as const;

export type HostId = "control-01" | "app-01" | "db-01" | "external";

export type ArchitectureNode = {
  id: string;
  host: HostId;
  label: string;
  subtitle: string;
  description: string;
  responsibilities: string[];
};

export const hosts: Record<
  HostId,
  { name: string; role: string; summary: string }
> = {
  "control-01": {
    name: "CONTROL-01",
    role: "Controller",
    summary:
      "CI/CD, configuration management, metrics, logs, alerting and the Python incident receiver.",
  },
  "app-01": {
    name: "APP-01",
    role: "Application",
    summary:
      "Docker image builds, single-node K3s, FastAPI workload, Nginx metrics gateway and Alloy log shipping.",
  },
  "db-01": {
    name: "DB-01",
    role: "Database",
    summary:
      "PostgreSQL inventory database, daily logical backups, checksum verification and Alloy collection.",
  },
  external: {
    name: "GitHub",
    role: "Source control",
    summary: "Trusted main-branch source for Jenkins checkout and deploy clone.",
  },
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "github",
    host: "external",
    label: "GitHub",
    subtitle: "Source repository",
    description:
      "Version-controlled application, Jenkinsfile, Ansible, Terraform, Kubernetes manifests and monitoring templates.",
    responsibilities: [
      "Stores the trusted main branch used by CI",
      "The deploy host clones this repository at the exact commit SHA Jenkins sends",
    ],
  },
  {
    id: "jenkins",
    host: "control-01",
    label: "Jenkins",
    subtitle: "CI/CD controller",
    description:
      "Declarative pipeline with named stages for checkout, security scanning, dependency install, compile, pytest, then a combined build/scan/deploy stage.",
    responsibilities: [
      "Runs the Jenkinsfile on CONTROL-01",
      "Publishes JUnit results from pytest",
      "Hands a commit SHA to the application host over a restricted SSH deploy path",
    ],
  },
  {
    id: "ansible",
    host: "control-01",
    label: "Ansible",
    subtitle: "Configuration management",
    description:
      "Playbooks bootstrap and configure common packages, Nginx, PostgreSQL, monitoring and application secrets without baking credentials into git.",
    responsibilities: [
      "Applies site.yml roles to controller, application and database hosts",
      "Deploys monitoring, logging and dashboard configuration",
    ],
  },
  {
    id: "terraform",
    host: "control-01",
    label: "Terraform",
    subtitle: "Local lab inventory",
    description:
      "The verified Terraform project is terraform/local-lab, which renders a local inventory file. It does not provision AWS resources.",
    responsibilities: [
      "Records the three-server lab layout as code",
      "Keeps cloud provisioning out of the verified scope",
    ],
  },
  {
    id: "prometheus",
    host: "control-01",
    label: "Prometheus",
    subtitle: "Metrics",
    description:
      "Scrapes node exporters, the application metrics gateway and itself. Evaluates alert rules and sends alerts to Alertmanager.",
    responsibilities: [
      "30s global scrape; 15s application scrape",
      "Loads alerts.yml / rendered templates",
    ],
  },
  {
    id: "grafana",
    host: "control-01",
    label: "Grafana",
    subtitle: "Dashboards",
    description:
      "Provisioned application dashboard covering scrape status, request rate, server error rate and P95 latency.",
    responsibilities: [
      "Visualises Prometheus application metrics",
      "Separates infrastructure and application views",
    ],
  },
  {
    id: "loki",
    host: "control-01",
    label: "Loki",
    subtitle: "Centralised logs",
    description:
      "Receives journal logs from Alloy collectors. CONTROL-01 writes locally; APP-01 and DB-01 ship over a TLS endpoint in the remote Alloy template.",
    responsibilities: [
      "Stores systemd journal streams labelled by server and unit",
      "Drops collector self-noise in relabel rules",
    ],
  },
  {
    id: "alertmanager",
    host: "control-01",
    label: "Alertmanager",
    subtitle: "Notification routing",
    description:
      "Routes critical and warning alerts to a local Python incident receiver webhook, including resolved notifications.",
    responsibilities: [
      "Groups by alertname and server",
      "Separates critical-incidents and warning-incidents receivers",
    ],
  },
  {
    id: "receiver",
    host: "control-01",
    label: "Incident receiver",
    subtitle: "Python webhook",
    description:
      "monitoring/incident_receiver.py listens on loopback and records alert status, severity, server and alert name as JSON lines.",
    responsibilities: [
      "Accepts /critical and /warning POSTs",
      "Prints structured incident records for lab drills",
    ],
  },
  {
    id: "docker",
    host: "app-01",
    label: "Docker",
    subtitle: "Image build",
    description:
      "Builds the FastAPI runtime image from application/backend/Dockerfile using a multi-stage Alpine base, non-root user 10001 and an import check.",
    responsibilities: [
      "Produces infratwin-backend:<commit> images",
      "Keeps imagePullPolicy Never for the local K3s node",
    ],
  },
  {
    id: "k3s",
    host: "app-01",
    label: "K3s",
    subtitle: "Single-node Kubernetes",
    description:
      "Runs the infratwin-api Deployment and Service in namespace infratwin. This is process-level redundancy on one VM, not independent failure domains.",
    responsibilities: [
      "Reconciles pods after deletion or crash",
      "Stores rollout history used by rollback",
    ],
  },
  {
    id: "fastapi",
    host: "app-01",
    label: "FastAPI",
    subtitle: "Inventory API",
    description:
      "Python API with liveness, readiness (database SELECT 1), server inventory endpoints and Prometheus instrumentation on /metrics.",
    responsibilities: [
      "Serves /api/servers inventory",
      "Exposes HTTP counters and latency histograms",
    ],
  },
  {
    id: "nginx",
    host: "app-01",
    label: "Nginx",
    subtitle: "Restricted metrics gateway",
    description:
      "Proxies /metrics from the pod network through a host port scraped by Prometheus, with source restrictions in the lab configuration.",
    responsibilities: [
      "Presents a stable scrape address to Prometheus",
      "Supports pod-metrics path discovery for ready pods",
    ],
  },
  {
    id: "service",
    host: "app-01",
    label: "Kubernetes Service",
    subtitle: "infratwin-api ClusterIP",
    description:
      "ClusterIP service on port 8000 used by rollout health checks against /health/ready.",
    responsibilities: [
      "Provides a stable in-cluster address",
      "Targets pods labelled app=infratwin-api",
    ],
  },
  {
    id: "hpa",
    host: "app-01",
    label: "Horizontal Pod Autoscaler",
    subtitle: "CPU target 50%",
    description:
      "HPA minReplicas 1, maxReplicas 2. A lab exercise scaled 1 → 2 → 1. Multi-replica scrape coverage was not independently verified.",
    responsibilities: [
      "Scales the infratwin-api Deployment",
      "Scale-down stabilisation window 60 seconds",
    ],
  },
  {
    id: "discovery",
    host: "app-01",
    label: "Pod metrics discovery",
    subtitle: "systemd timer + Python",
    description:
      "A rendered discover-pods.py lists Ready infratwin-api pods and writes an HTTP service discovery target document for the metrics gateway.",
    responsibilities: [
      "Only includes Ready pods with valid pod IPs",
      "A single ready pod was observed successfully scraped",
    ],
  },
  {
    id: "alloy-app",
    host: "app-01",
    label: "Grafana Alloy",
    subtitle: "Log collector",
    description:
      "Ships systemd journal logs to central Loki using the remote Alloy template.",
    responsibilities: [
      "Labels streams with the application hostname",
      "Forwards to the controller Loki write path",
    ],
  },
  {
    id: "postgres",
    host: "db-01",
    label: "PostgreSQL",
    subtitle: "Inventory database",
    description:
      "Stores the three-server inventory used by the API. Connectivity was verified over TLS with an application role; remaining identity verification is noted as future work.",
    responsibilities: [
      "Serves the FastAPI readiness and inventory queries",
      "Is the source for pg_dump logical backups",
    ],
  },
  {
    id: "backups",
    host: "db-01",
    label: "Automated backups",
    subtitle: "pg_dump custom format",
    description:
      "infratwin-backup.sh writes a timestamped dump, lists it with pg_restore, and publishes a SHA-256 sidecar. Archives older than six days are removed.",
    responsibilities: [
      "Daily logical backups, not verified continuous PITR",
      "Local archive on the database host",
    ],
  },
  {
    id: "timers",
    host: "db-01",
    label: "systemd timers",
    subtitle: "02:00 UTC daily",
    description:
      "infratwin-backup.timer runs the backup service once per day with Persistent=true.",
    responsibilities: ["Schedules backup/infratwin-backup.service"],
  },
  {
    id: "checksums",
    host: "db-01",
    label: "SHA-256 verification",
    subtitle: "Integrity check",
    description:
      "Each dump has a matching .sha256 file. Restore drills compared checksums and recovered 3 of 3 inventory records.",
    responsibilities: [
      "Detects truncated or altered archives before restore",
    ],
  },
  {
    id: "alloy-db",
    host: "db-01",
    label: "Grafana Alloy",
    subtitle: "Log collector",
    description:
      "Collects database host journal logs into the same central Loki pipeline.",
    responsibilities: ["Labels streams with the database hostname"],
  },
];

export type ArchitectureEdge = {
  id: string;
  source: string;
  target: string;
  label: string;
  explanation: string;
  animated?: boolean;
};

export const architectureEdges: ArchitectureEdge[] = [
  {
    id: "e-gh-jenkins",
    source: "github",
    target: "jenkins",
    label: "checkout",
    explanation:
      "Jenkins checks out the GitHub repository at the start of each pipeline run.",
    animated: true,
  },
  {
    id: "e-jenkins-docker",
    source: "jenkins",
    target: "docker",
    label: "deploy SHA",
    explanation:
      "After tests pass, Jenkins sends the commit SHA to APP-01, which clones trusted main, builds the image and rolls out Kubernetes.",
    animated: true,
  },
  {
    id: "e-ansible-k3s",
    source: "ansible",
    target: "k3s",
    label: "configure",
    explanation:
      "Ansible applies application-host configuration including Nginx, dashboard and related services.",
  },
  {
    id: "e-ansible-pg",
    source: "ansible",
    target: "postgres",
    label: "configure",
    explanation:
      "Ansible applies the PostgreSQL role and connectivity verification playbook on DB-01.",
  },
  {
    id: "e-docker-k3s",
    source: "docker",
    target: "k3s",
    label: "image",
    explanation: "Locally built images are deployed with imagePullPolicy Never.",
  },
  {
    id: "e-k3s-api",
    source: "k3s",
    target: "fastapi",
    label: "schedule",
    explanation: "K3s runs the FastAPI container as infratwin-api.",
  },
  {
    id: "e-api-svc",
    source: "fastapi",
    target: "service",
    label: "pods",
    explanation: "The ClusterIP service selects application pods for health checks.",
  },
  {
    id: "e-hpa-k3s",
    source: "hpa",
    target: "k3s",
    label: "scale",
    explanation: "HPA adjusts Deployment replica count between 1 and 2.",
  },
  {
    id: "e-disc-nginx",
    source: "discovery",
    target: "nginx",
    label: "HTTP SD",
    explanation:
      "Ready pod IPs are published as scrape targets through the metrics gateway.",
  },
  {
    id: "e-nginx-prom",
    source: "nginx",
    target: "prometheus",
    label: "scrape",
    explanation:
      "Prometheus scrapes application metrics via the restricted Nginx gateway.",
    animated: true,
  },
  {
    id: "e-api-pg",
    source: "fastapi",
    target: "postgres",
    label: "SQL",
    explanation:
      "Readiness and inventory queries use the PostgreSQL application role.",
    animated: true,
  },
  {
    id: "e-alloy-app-loki",
    source: "alloy-app",
    target: "loki",
    label: "logs",
    explanation: "Application host journal logs ship to central Loki.",
    animated: true,
  },
  {
    id: "e-alloy-db-loki",
    source: "alloy-db",
    target: "loki",
    label: "logs",
    explanation: "Database host journal logs ship to central Loki.",
  },
  {
    id: "e-prom-am",
    source: "prometheus",
    target: "alertmanager",
    label: "alerts",
    explanation: "Firing and resolved alerts are sent to Alertmanager.",
    animated: true,
  },
  {
    id: "e-am-rx",
    source: "alertmanager",
    target: "receiver",
    label: "webhook",
    explanation:
      "Critical and warning routes POST to the Python incident receiver, including send_resolved.",
  },
  {
    id: "e-prom-grafana",
    source: "prometheus",
    target: "grafana",
    label: "query",
    explanation: "Grafana dashboards query Prometheus for application and node metrics.",
  },
  {
    id: "e-pg-backup",
    source: "postgres",
    target: "backups",
    label: "pg_dump",
    explanation: "Logical custom-format dumps are taken from the infratwin database.",
    animated: true,
  },
  {
    id: "e-timer-backup",
    source: "timers",
    target: "backups",
    label: "schedule",
    explanation: "A systemd timer starts the backup service daily.",
  },
  {
    id: "e-backup-sha",
    source: "backups",
    target: "checksums",
    label: "sha256sum",
    explanation: "Each archive is hashed and later verified before restore drills.",
  },
];

export const jenkinsStages = [
  {
    name: "Checkout",
    kind: "jenkins" as const,
    detail: "Named Jenkins stage. Checks out SCM and records the short commit SHA.",
  },
  {
    name: "Security Scan",
    kind: "jenkins" as const,
    detail:
      "Named Jenkins stage. Runs security/scan.sh — Trivy filesystem vuln/misconfig scan, secret scan, and pip-audit on Python requirements.",
  },
  {
    name: "Install Dependencies",
    kind: "jenkins" as const,
    detail:
      "Named Jenkins stage. Creates a Python 3.12 uv virtualenv and installs application and test requirements.",
  },
  {
    name: "Code Validation",
    kind: "jenkins" as const,
    detail: "Named Jenkins stage. compileall on the FastAPI application package.",
  },
  {
    name: "Automated Testing",
    kind: "jenkins" as const,
    detail:
      "Named Jenkins stage. pytest -v with JUnit XML published back to Jenkins. Seven tests cover liveness, readiness, inventory and failure isolation.",
  },
  {
    name: "Build, Scan and Deploy",
    kind: "jenkins" as const,
    detail:
      "Named Jenkins stage. A single stage that SSHs to the application host and runs the deploy script. The subprocesses below are inside that script, not separate Jenkins stages.",
  },
];

export const deploySubprocesses = [
  {
    name: "Container image build",
    kind: "subprocess" as const,
    detail:
      "scripts/ci-deploy.sh builds infratwin-backend:<SHA> from application/backend if the image is not already present.",
  },
  {
    name: "SBOM generation",
    kind: "subprocess" as const,
    detail: "Trivy CycloneDX SBOM written under /var/lib/infratwin-releases/<SHA>.",
  },
  {
    name: "Container vulnerability scan",
    kind: "subprocess" as const,
    detail:
      "Trivy image scan for HIGH and CRITICAL with --exit-code 1 as a security gate.",
  },
  {
    name: "Kubernetes deployment",
    kind: "subprocess" as const,
    detail: "infratwin-rollout sets the Deployment image and waits for rollout status.",
  },
  {
    name: "Health verification",
    kind: "subprocess" as const,
    detail:
      "kubernetes/rollout.sh curls the ClusterIP /health/ready endpoint up to 12 times.",
  },
  {
    name: "Rollback on verification failure",
    kind: "subprocess" as const,
    detail:
      "If rollout or health checks fail, kubectl rollout undo restores the previous revision, waits, and re-checks health. The deploy then exits non-zero.",
  },
];

export const build18 = {
  number: 18,
  status: "Successful",
  duration: "3 minutes 18 seconds",
  testsPassed: 7,
  testsFailed: 0,
  testsSkipped: 0,
  revision: "d48bac5",
  note: "Build #18 represents a particular revision, not a guarantee that every subsequent commit passes.",
} as const;

export const buildHistory = [
  {
    id: "build-18",
    label: "Jenkins build #18",
    status: "success" as const,
    evidence: "Documented in README.md and docs/test-results.md",
    detail:
      "Successful CI run: 3 m 18 s, 7/7 pytest results, revision d48bac5.",
  },
  {
    id: "rollout-fail",
    label: "Unsuccessful Kubernetes rollout drill",
    status: "recovered" as const,
    evidence: "docs/test-results.md — Rollback following unsuccessful deployment",
    detail:
      "Health checks detected a failed rollout. kubernetes/rollout.sh restored the previous healthy revision. This is a verified recovery drill, not a numbered Jenkins build.",
  },
];

export const benchmarks = [
  {
    concurrency: 1,
    requests: 100,
    errors: 0,
    throughput: 42.51,
    p95: 52.09,
  },
  {
    concurrency: 5,
    requests: 100,
    errors: 0,
    throughput: 33.0,
    p95: 277.24,
  },
  {
    concurrency: 10,
    requests: 100,
    errors: 0,
    throughput: 47.7,
    p95: 405.26,
  },
] as const;

export const alertRules = [
  {
    name: "NodeDown",
    severity: "critical",
    group: "infrastructure",
    summary: "Node exporter target unreachable for 1 minute",
  },
  {
    name: "HighCPUUsage",
    severity: "warning",
    group: "infrastructure",
    summary: "CPU usage above 85% for 5 minutes",
  },
  {
    name: "HighMemoryUsage",
    severity: "warning",
    group: "infrastructure",
    summary: "Memory usage above 85% for 2 minutes",
  },
  {
    name: "HighDiskUsage",
    severity: "warning",
    group: "infrastructure",
    summary: "Root filesystem usage above 80% for 2 minutes",
  },
  {
    name: "ApplicationMetricsDown",
    severity: "critical",
    group: "application",
    summary: "Application metrics endpoint unreachable for 1 minute",
  },
  {
    name: "HighAPILatency",
    severity: "warning",
    group: "application",
    summary: "P95 latency above 500 ms with sufficient sample size",
  },
  {
    name: "HighAPIErrorRate",
    severity: "critical",
    group: "application",
    summary: "HTTP 5xx rate above 5% with sufficient sample size",
  },
  {
    name: "ApplicationPodMetricsUnavailable",
    severity: "critical",
    group: "application",
    summary:
      "No healthy pod-level scrape targets (template rule; a single ready pod was observed scraped)",
  },
] as const;

export const documentationLinks = [
  {
    title: "Architecture overview",
    path: "docs/architecture.md",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/docs/architecture.md",
  },
  {
    title: "Engineering validation results",
    path: "docs/test-results.md",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/docs/test-results.md",
  },
  {
    title: "Database connectivity verification",
    path: "docs/database-connectivity-verified.md",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/docs/database-connectivity-verified.md",
  },
  {
    title: "Infrastructure inventory (code)",
    path: "infrastructure/server-inventory.yml",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/infrastructure/server-inventory.yml",
  },
  {
    title: "Monitoring templates",
    path: "monitoring/templates/",
    href: "https://github.com/Yash5247/InfraTwin/tree/main/monitoring/templates",
  },
  {
    title: "Alert rules",
    path: "monitoring/alerts.yml",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/monitoring/alerts.yml",
  },
  {
    title: "Kubernetes deployment",
    path: "kubernetes/",
    href: "https://github.com/Yash5247/InfraTwin/tree/main/kubernetes",
  },
  {
    title: "CI/CD workflow",
    path: "Jenkinsfile",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/Jenkinsfile",
  },
  {
    title: "Deploy and rollback script",
    path: "scripts/ci-deploy.sh + kubernetes/rollout.sh",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/scripts/ci-deploy.sh",
  },
  {
    title: "Backup methodology",
    path: "backup/",
    href: "https://github.com/Yash5247/InfraTwin/tree/main/backup",
  },
  {
    title: "Security scanning",
    path: "security/scan.sh",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/security/scan.sh",
  },
  {
    title: "Repository structure",
    path: "README.md",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/README.md",
  },
  {
    title: "Project limitations",
    path: "README.md — Scope and limitations",
    href: "https://github.com/Yash5247/InfraTwin/blob/main/README.md",
  },
] as const;

export const missingDocs = [
  "docs/incident-runbook.md is present but empty — not linked as documentation.",
  "docs/ssh-configuration.md is empty.",
  "infrastructure/network-topology.md is empty.",
  "security/firewall-policy.md is empty.",
  "Additional screenshot categories are documented using recorded results until reviewed images are added.",
] as const;

export const limitations = [
  "Single-node Kubernetes (K3s) cluster on APP-01",
  "Shared physical failure domain — three VMs on one host",
  "Limited virtual-machine resources (documented as 2 vCPU / 2 GiB class machines)",
  "Small application benchmark dataset (300 requests across three concurrencies)",
  "No production availability SLA",
  "Daily logical backups rather than verified continuous PITR",
  "Cloud / AWS implementation pending — not part of verified results",
  "Multi-replica scrape coverage not independently verified",
] as const;

export const nextImprovements = [
  "Independent cluster failure domains",
  "Cloud deployment",
  "Off-site backup storage",
  "Distributed monitoring",
  "Larger-scale load testing",
  "Automated infrastructure recovery",
] as const;

export const awsRoadmap = [
  { name: "VPC", detail: "Isolated network for controller, application and data tiers" },
  { name: "Public and private subnets", detail: "Public for ingress; private for application and database" },
  { name: "EC2 infrastructure", detail: "Replace local VMs with equivalent roles" },
  { name: "Security groups", detail: "Replace host firewall allowances with least-privilege groups" },
  { name: "IAM", detail: "Instance and pipeline identities instead of shared lab accounts" },
  { name: "Terraform", detail: "Extend beyond terraform/local-lab into cloud resources" },
  { name: "CloudWatch", detail: "Complement Prometheus with cloud-native telemetry" },
  { name: "S3-based backup strategy", detail: "Off-site storage for PostgreSQL dumps and checksums" },
] as const;

export const tests = [
  "test_liveness",
  "test_readiness",
  "test_server_inventory",
  "test_get_server",
  "test_missing_server",
  "test_database_unavailable",
  "test_database_failure_does_not_break_liveness",
] as const;

export const caseStudies = [
  {
    id: "k8s-tls",
    title: "Kubernetes API TLS handshake timeouts and resource pressure",
    problem:
      "The Kubernetes API became unreliable, with TLS handshake timeouts coinciding with resource pressure on the application VM.",
    investigation:
      "Investigation covered CPU load, memory, swap, container runtime processes and service health on APP-01 while K3s was serving the API and workloads.",
    cause:
      "The virtual machine was under memory pressure. Swap and runtime contention made the API server slow enough that TLS handshakes timed out.",
    solution:
      "Increasing VM memory reduced contention and restored stable API behaviour.",
    verification:
      "Cluster operations (rollout status, health checks and pod listing) completed without handshake timeouts after the memory increase.",
    prevention:
      "Keep resource requests/limits honest, watch node memory alerts (HighMemoryUsage), and treat the lab as capacity-constrained rather than elastic.",
  },
  {
    id: "base-image",
    title: "High-severity vulnerabilities in the container base image",
    problem:
      "Image and filesystem scanners reported high-severity findings in the Python Alpine base used for the API image.",
    investigation:
      "security/scan.sh and scripts/ci-deploy.sh run Trivy against the filesystem and the built image. HIGH and CRITICAL findings fail the gate.",
    cause:
      "Base image packages lagged behind patched Alpine releases; application dependencies are audited separately with pip-audit.",
    solution:
      "The Dockerfile runs apk upgrade --no-cache on the Alpine stages and rebuilds the runtime image so the security gate can re-evaluate.",
    verification:
      "CI security stages must pass before deploy. This does not mean every scanner or transitive dependency is free of findings at all times.",
    prevention:
      "Keep the image gate in the deploy path, rebuild on base updates, and avoid claiming zero vulnerabilities across every tool.",
  },
  {
    id: "non-root",
    title: "Non-root application startup failure after Alpine runtime change",
    problem:
      "After switching the runtime to Alpine and a non-root user, the Python process failed to import application modules because of filesystem permissions.",
    investigation:
      "The runtime stage creates user 10001, copies application files as root, then drops privilege. Imports failed when the non-root user could not read the tree.",
    cause:
      "Directory and file modes inherited from the build did not grant read and execute on the application path for user 10001.",
    solution:
      "chmod -R a+rX /application, then USER 10001:10001, followed by python -c import checks for app, psycopg, fastapi and sqlalchemy.",
    verification:
      "Image build fails if the non-root import check fails. Kubernetes securityContext also sets runAsNonRoot, runAsUser 10001 and a read-only root filesystem.",
    prevention:
      "Keep an import validation step in the runtime image and avoid assuming root-owned copies are readable after USER switches.",
  },
  {
    id: "rollout",
    title: "Failed Kubernetes rollout with automatic rollback",
    problem:
      "A new image was applied but did not become healthy. Leaving it in place would have served a broken revision.",
    investigation:
      "kubernetes/rollout.sh records the current revision, updates the image, waits for rollout status, and probes /health/ready through the ClusterIP.",
    cause:
      "Deployment verification failed (rollout timeout or readiness probe failure). The exact broken image is a drill input; the recovery path is what was verified.",
    solution:
      "kubectl rollout undo restores the previous revision, waits again, and repeats the health check.",
    verification:
      "docs/test-results.md records rollback following an unsuccessful deployment as verified. The script exits non-zero so CI still reports failure.",
    prevention:
      "Retain revision history, fail closed on health checks, and never treat a set-image as success without readiness.",
  },
  {
    id: "metrics",
    title: "Application metrics collection failure",
    problem:
      "Prometheus could not reliably scrape pod metrics as the workload moved on the cluster network.",
    investigation:
      "Direct pod IPs are ephemeral. A restricted Nginx gateway on the application host and a discovery timer were introduced so Prometheus scrapes a stable address.",
    cause:
      "Static scrape configuration lagged behind pod replacement; pod-level targets need Ready-state discovery.",
    solution:
      "Nginx metrics gateway plus rendered discover-pods.py publishing HTTP SD targets for Ready pods only, with CIDR validation.",
    verification:
      "A healthy pod-level scrape target was verified. Multi-replica scrape coverage has not been independently verified.",
    prevention:
      "Keep discovery on a systemd timer, alert on ApplicationMetricsDown / ApplicationPodMetricsUnavailable, and document unverified multi-replica coverage.",
  },
  {
    id: "timer",
    title: "Incorrect negative database recovery duration",
    problem:
      "An earlier restore measurement produced an invalid negative duration.",
    investigation:
      "The timing used wall-clock time. The host clock moved backwards during the measurement window.",
    cause:
      "Wall-clock (datetime) subtraction is not monotonic across NTP or manual clock adjustments.",
    solution:
      "Switch elapsed-time measurement to a monotonic timer (perf_counter / CLOCK_MONOTONIC class clocks).",
    verification:
      "Follow-up restore using a monotonic timer measured 525.66 ms. The documented fresh-backup restoration of 1.342 seconds remains the headline recorded result; the invalid wall-clock value was discarded.",
    prevention:
      "Use monotonic clocks for duration SLIs and keep checksum comparison as the integrity signal independent of timing.",
  },
] as const;

export type EvidenceCategory = {
  id: string;
  title: string;
  caption: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export const evidenceCategories: readonly EvidenceCategory[] = [
  {
    id: "jenkins",
    title: "Jenkins pipeline",
    caption:
      "Original Jenkins build history: build #16 succeeded and builds #12–15 encountered failures. Build #18 later succeeded in 3 minutes 18 seconds at revision d48bac5 (recorded test results).",
  },
  {
    id: "tests",
    title: "Automated test results",
    caption:
      "Seven pytest functions in application/backend/tests/test_api.py. Build #18: 7 passed, 0 failed, 0 skipped.",
  },
  {
    id: "grafana",
    title: "Grafana application dashboard",
    caption:
      "No dashboard screenshots in-repo. The provisioned dashboard JSON defines scrape status, request rate, error rate and P95 latency panels.",
  },
  {
    id: "infra-mon",
    title: "Infrastructure monitoring",
    caption:
      "Node exporter jobs labelled control-01, app-01 and db-01, with CPU, memory, disk and NodeDown rules.",
  },
  {
    id: "alerts",
    title: "Prometheus alert rules",
    caption:
      "Eight rules in monitoring/templates/alerts.yml.tmpl (seven also present in monitoring/alerts.yml plus ApplicationPodMetricsUnavailable in the template).",
  },
  {
    id: "loki",
    title: "Loki centralised logs",
    caption:
      "Alloy journal sources on each role; no log-viewer screenshots in the repository. This site uses labelled sample lines for demonstration only.",
  },
  {
    id: "k8s",
    title: "Kubernetes orchestration",
    caption:
      "Deployment, ClusterIP Service and HPA are in kubernetes/. Recovery drill: 23-second pod replacement. Scaling drill: 1 → 2 → 1.",
  },
  {
    id: "security",
    title: "Security scanning",
    caption:
      "Trivy filesystem, secret and image scans plus pip-audit. No scan report artefacts are committed; the scripts are the evidence of the gate.",
  },
  {
    id: "backup",
    title: "Backup restoration",
    caption:
      "Fresh restore 1.342 s; 3/3 records; matching SHA-256. Follow-up monotonic measurement 525.66 ms.",
  },
  {
    id: "hpa",
    title: "Autoscaling",
    caption:
      "HPA min 1 / max 2 at 50% CPU. Observed replica exercise 1 → 2 → 1. Not a production capacity rating.",
  },
] as const;

export type IncidentStep = {
  title: string;
  detail: string;
  log: string;
};

export const incidentScenarios = [
  {
    id: "pod-failure",
    title: "Kubernetes pod failure",
    recorded: "Observed application recovery: 23 seconds",
    mechanism:
      "K3s Deployment restartPolicy Always plus liveness/readiness probes. The control plane schedules a replacement pod; traffic returns when /health/ready succeeds.",
    steps: [
      {
        title: "Application pod available",
        detail: "infratwin-api has a Ready replica serving ClusterIP:8000.",
        log: "pod infratwin-api-xxxx Ready=True  endpoints=1",
      },
      {
        title: "Simulate pod failure",
        detail: "The running pod is deleted or crashes. This replay does not issue cluster commands.",
        log: "event: pod deleted  Ready=False  endpoints=0",
      },
      {
        title: "Kubernetes reconciliation",
        detail: "ReplicaSet notices spec.replicas=1 and creates a replacement pod.",
        log: "replicaset: creating pod  phase=Pending",
      },
      {
        title: "Replacement pod starts",
        detail: "Container starts as non-root 10001 with a read-only root filesystem.",
        log: "pod phase=Running  liveness=/health/live",
      },
      {
        title: "Readiness succeeds",
        detail: "Readiness probe requires database SELECT 1 via /health/ready.",
        log: "readiness: 200 database=connected",
      },
      {
        title: "Application recovered",
        detail: "Service endpoints are populated. Laboratory measurement: 23 seconds.",
        log: "RESULT recorded: recovery 23s  (replay timing is not a new measurement)",
      },
    ],
  },
  {
    id: "failed-deploy",
    title: "Failed deployment",
    recorded: "Rollback following unsuccessful deployment: verified",
    mechanism:
      "kubernetes/rollout.sh records the current revision, sets the new image, waits, health-checks, and on failure runs kubectl rollout undo to the previous revision.",
    steps: [
      {
        title: "Existing version healthy",
        detail: "Current Deployment revision passes /health/ready.",
        log: "revision=N  health=ready",
      },
      {
        title: "New version deployed",
        detail: "kubectl set image updates infratwin-api to the candidate tag.",
        log: "set image api=infratwin-backend:<sha>",
      },
      {
        title: "Verification fails",
        detail: "rollout status times out or readiness probes fail.",
        log: "rollout: failed  health_check: exhausted 12 attempts",
      },
      {
        title: "Rollback initiated",
        detail: "rollout undo --to-revision=N",
        log: "rollout undo to revision N",
      },
      {
        title: "Previous version restored",
        detail: "ReplicaSet for the last known good image becomes current.",
        log: "deployment rolled back  image=previous",
      },
      {
        title: "Health verified",
        detail: "Health check loop confirms /health/ready. Script exits 1 so Jenkins still marks deploy failed.",
        log: "RESULT recorded: rollback verified  CI status=failure",
      },
    ],
  },
  {
    id: "metrics-down",
    title: "Monitoring endpoint failure",
    recorded: "Monitoring incident drill: firing and resolved notifications verified",
    mechanism:
      "Prometheus evaluates ApplicationMetricsDown when up{job=\"infratwin-api\"} == 0 for 1m. Alertmanager routes severity=critical to the Python receiver with send_resolved=true.",
    steps: [
      {
        title: "Metrics endpoint healthy",
        detail: "Prometheus scrape of the Nginx metrics gateway succeeds.",
        log: "up{job=infratwin-api}=1",
      },
      {
        title: "Simulate metrics failure",
        detail: "The scrape target becomes unavailable. Replay only — no lab process is stopped.",
        log: "scrape: connection refused  up=0",
      },
      {
        title: "Prometheus detects outage",
        detail: "Rule ApplicationMetricsDown pending then firing after 1 minute in the lab.",
        log: "ALERT ApplicationMetricsDown  state=pending",
      },
      {
        title: "Alertmanager notifies",
        detail: "Critical route POSTs to the incident receiver /critical.",
        log: '{"status":"firing","severity":"critical","alert":"ApplicationMetricsDown"}',
      },
      {
        title: "Monitoring restored",
        detail: "Gateway or pod metrics path returns 200 again.",
        log: "up{job=infratwin-api}=1",
      },
      {
        title: "Resolved notification",
        detail: "Alertmanager delivers a resolved webhook.",
        log: '{"status":"resolved","alert":"ApplicationMetricsDown"}  RESULT recorded: firing+resolved verified',
      },
    ],
  },
  {
    id: "postgres-dr",
    title: "PostgreSQL disaster recovery",
    recorded: "Fresh backup restoration: 1.342 seconds; 3/3 records; matching checksums",
    mechanism:
      "pg_dump -Fc archives, sha256sum sidecars, restore into an isolated database, then compare record counts and checksums. Timing uses a monotonic clock after an invalid wall-clock attempt.",
    steps: [
      {
        title: "Backup archive available",
        detail: "Daily timer has produced infratwin-<UTC>.dump plus .sha256.",
        log: "archive: infratwin-YYYYMMDDThhmmssZ.dump",
      },
      {
        title: "Validate checksum",
        detail: "sha256sum -c on the sidecar file.",
        log: "sha256: OK",
      },
      {
        title: "Restore to isolated database",
        detail: "pg_restore into a separate database so production data is not overwritten in the drill.",
        log: "pg_restore --dbname=infratwin_restore",
      },
      {
        title: "Verify records",
        detail: "Inventory table queried for the three lab servers.",
        log: "SELECT count(*) FROM servers → 3",
      },
      {
        title: "Compare checksums",
        detail: "The restored server records produce the same SHA-256 digest as the original records. Archive integrity is checked separately.",
        log: "checksum match: true  records=3/3",
      },
      {
        title: "Recorded duration",
        detail: "Fresh-backup restoration measurement: 1.342 seconds. Follow-up monotonic restore: 525.66 ms.",
        log: "RESULT recorded: 1.342s fresh restore  525.66ms monotonic follow-up",
      },
    ],
  },
] as const;

export type LogLevel = "info" | "warn" | "error";

export const sampleLogs: {
  ts: string;
  server: string;
  unit: string;
  level: LogLevel;
  message: string;
  simulated: boolean;
}[] = [
  {
    ts: "T+0s",
    server: "control-01",
    unit: "jenkins.service",
    level: "info",
    message: "Pipeline build #18 marked SUCCESS after pytest JUnit publish",
    simulated: true,
  },
  {
    ts: "T+12s",
    server: "app-01",
    unit: "k3s.service",
    level: "info",
    message: "Deployment infratwin-api rollout status: complete",
    simulated: true,
  },
  {
    ts: "T+18s",
    server: "db-01",
    unit: "postgresql.service",
    level: "info",
    message: "checkpoint complete; inventory connections idle",
    simulated: true,
  },
  {
    ts: "T+41s",
    server: "control-01",
    unit: "prometheus.service",
    level: "info",
    message: "scrape job=infratwin-api status=success",
    simulated: true,
  },
  {
    ts: "T+90s",
    server: "app-01",
    unit: "alloy.service",
    level: "info",
    message: "journal tail forwarded to loki write endpoint",
    simulated: true,
  },
  {
    ts: "T+120s",
    server: "control-01",
    unit: "alertmanager.service",
    level: "warn",
    message: "no firing alerts in this sample window (illustrative idle state)",
    simulated: true,
  },
];
