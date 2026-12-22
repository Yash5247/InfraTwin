"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowDown, ArrowRight, Check, CircleAlert, Database, GitBranch, Layers, Network, Play, RotateCcw, Server, ShieldCheck, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import { benchmarks, build18, incidentScenarios, site } from "@/data/project";

const machines = [
  { name: "Control", host: "CONTROL-01", role: "Orchestrates", icon: Network, detail: "The control centre. Jenkins validates changes and starts deployments; Ansible configures machines. Prometheus collects metrics and Grafana visualises what happens.", tools: "Jenkins · Ansible · Prometheus · Grafana" },
  { name: "Application", host: "APP-01", role: "Runs the service", icon: Server, detail: "The application tier. Docker packages the FastAPI service, K3s manages its pods, and Nginx routes requests. Health probes decide when a pod can receive traffic.", tools: "Docker · K3s · FastAPI · Nginx" },
  { name: "Database", host: "DB-01", role: "Protects data", icon: Database, detail: "The data tier. PostgreSQL stores the server inventory separately from the application. Scheduled logical backups and checksum verification make data recovery testable.", tools: "PostgreSQL · pg_dump · systemd" },
];

const lifecycle = [
  { title: "Commit", icon: GitBranch, heading: "Start with a change in Git", detail: "Jenkins checks out the repository and records the commit SHA. That identity follows the release all the way to the container image.", output: "Source revision recorded" },
  { title: "Validate", icon: ShieldCheck, heading: "Catch problems before deployment", detail: "Security checks, dependency installation, Python validation and pytest run before building the release. A failed gate prevents deployment.", output: "Build #18: 7 tests passed, 0 failed" },
  { title: "Build", icon: Layers, heading: "Package and inspect the release", detail: "The app host builds a SHA-tagged Docker image, generates an SBOM and runs a Trivy vulnerability scan. High or critical findings block release.", output: "Versioned image + CycloneDX SBOM" },
  { title: "Deploy", icon: Server, heading: "Let Kubernetes converge", detail: "The deploy script updates the image and waits for the rollout. A readiness check verifies the API and database connectivity; failure triggers rollback.", output: "Healthy revision or automatic rollback" },
  { title: "Observe", icon: Activity, heading: "Keep checking after release", detail: "Prometheus measures request rate, error rate and latency. Grafana visualises them; Alertmanager delivers incidents when rules fire.", output: "Metrics, dashboards and incident notifications" },
];

const scenarios = [
  { title: "Pod crashes", result: "23 seconds", label: "Observed pod replacement", icon: Server, fault: 1 },
  { title: "Bad release", result: "Rollback verified", label: "Previous healthy version restored", icon: Layers, fault: 2 },
  { title: "Metrics go down", result: "Firing → resolved", label: "Recorded alert notifications", icon: Activity, fault: 1 },
  { title: "Restore data", result: "1.342 seconds", label: "Fresh restore; 3/3 records recovered", icon: Database, fault: -1 },
];

const links = [
  { href: "/architecture", title: "System architecture", desc: "Inspect servers, connections and services.", icon: Network },
  { href: "/cicd", title: "Release engineering", desc: "Follow the Jenkins pipeline and security gates.", icon: GitBranch },
  { href: "/observability", title: "Observability", desc: "Explore metrics, alerts and log samples.", icon: Activity },
  { href: "/incident-lab", title: "Incident lab", desc: "Replay four full recovery scenarios.", icon: CircleAlert },
  { href: "/benchmarks", title: "Performance", desc: "Review throughput and latency measurements.", icon: Terminal },
  { href: "/case-studies", title: "Troubleshooting", desc: "See what broke, why, and how it was fixed.", icon: ShieldCheck },
];

export function ProjectStory() {
  const [machine, setMachine] = useState(1);
  const [stage, setStage] = useState(0);
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const selected = machines[machine];
  const phase = lifecycle[stage];
  const incident = incidentScenarios[scenario];
  const config = scenarios[scenario];
  const done = step === incident.steps.length - 1;
  const current = incident.steps[step];

  useEffect(() => {
    if (!playing || done) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1150);
    return () => window.clearTimeout(timer);
  }, [playing, done, step]);
  
  function chooseScenario(i: number) {
    setScenario(i);
    setStep(0);
    setPlaying(false);
  }
  function reset() {
    setStep(0);
    setPlaying(false);
  }
  function run() {
    setStep(1);
    setPlaying(true);
  }

  return (
    <div className="story">
      <section className="story-hero">
        <div className="story-wrap story-hero-grid">
          <div className="story-intro">
            <p className="story-kicker"><span className="story-dot" /> INFRATWIN <span className="story-slash">/</span> ENGINEERING CASE STUDY</p>
            <h1>Build. Ship.<br /> <span>Recover.</span></h1>
            <p className="story-lead">A miniature data centre that deploys software, detects problems and recovers from failures.</p>
            <p className="story-muted">Built and tested across three Linux virtual machines by Yash Mathur — from infrastructure automation to disaster recovery.</p>
            <div className="story-actions">
              <a className="story-button primary" href="#how-it-works">Explore how it works <ArrowRight size={18} /></a>
              <a className="story-button secondary" href="#failure"><Play size={16} /> Try a failure</a>
            </div>
            <div className="story-trust"><span><Check size={15}/> Real lab validation</span><span><Check size={15}/> Public source code</span></div>
          </div>
          <div id="architecture" className="story-topology">
            <div className="story-panel-head"><span><Network size={16}/> System map</span><span className="story-pill">3 VIRTUAL MACHINES</span></div>
            <div className="story-map">
              <div className="story-git-node"><GithubIcon className="h-5 w-5" /> <strong>GitHub</strong><span>Source code</span></div>
              <div className="story-map-line"><ArrowDown size={18}/><span>Checkout on controller</span></div>
              <div className="story-node-grid">
                {machines.map((m, i) => {
                  const Icon = m.icon;
                  return <button key={m.host} type="button" aria-pressed={machine === i} className={"story-node " + (machine === i ? "selected" : "")} onClick={() => setMachine(i)}>
                    <Icon size={24}/><strong>{m.name}</strong><span>{m.host}</span><small>{m.role}</small>
                  </button>;
                })}
              </div>
              <div className="story-map-connections"><span>Control → app: deployment; telemetry returns</span><span>App → database: SQL</span></div>
            </div>
            <div className="story-node-detail" aria-live="polite">
              <p className="story-micro">SELECTED NODE · {selected.host}</p>
              <h3>{selected.name} tier</h3><p>{selected.detail}</p>
              <div className="story-tools">{selected.tools}</div>
            </div>
            <Link className="story-panel-link" href="/architecture">Open detailed architecture <ArrowRight size={16}/></Link>
          </div>
        </div>
        <div className="story-wrap story-stat-row">
          <div><strong>3<span> VMs</span></strong><p>Separated infrastructure roles</p></div>
          <div><strong>23<span> s</span></strong><p>Recorded pod recovery</p></div>
          <div><strong>7<span>/7</span></strong><p>Tests passed in build #18</p></div>
          <div><strong>1.342<span> s</span></strong><p>Fresh database restore</p></div>
        </div>
      </section>

      <section className="story-light" id="how-it-works">
        <div className="story-wrap story-section">
          <div className="story-section-heading"><div><p className="story-eyebrow">THE DELIVERY LIFECYCLE</p><h2>From a line of code<br/>to a running service.</h2></div><p>Follow a change through the system. Each step has a purpose: prevent bad releases, keep the application healthy and make failures visible.</p></div>
          <div className="story-lifecycle" role="group" aria-label="Delivery lifecycle steps">
            {lifecycle.map((item, i) => {
              const Icon = item.icon;
              return <button key={item.title} aria-pressed={stage === i} className={"story-stage " + (stage === i ? "selected" : "")} onClick={() => setStage(i)}><span className="story-stage-icon"><Icon size={24}/></span><strong>{item.title}</strong><span className="story-stage-no">0{i + 1}</span></button>;
            })}
          </div>
          <div className="story-stage-detail" aria-live="polite"><div><p className="story-eyebrow">STEP 0{stage + 1} / 05</p><h3>{phase.heading}</h3><p>{phase.detail}</p></div><div className="story-stage-output"><Check size={22}/><span><small>WHAT THIS PRODUCES</small><strong>{phase.output}</strong></span></div></div>
          <div className="story-build-bar"><div><span className="story-success-dot"/><span><b>Jenkins #{build18.number}</b> · Recorded successful run</span></div><span>7/7 passed · 3m 18s · <code>{build18.revision}</code></span><Link href="/cicd">Full pipeline <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <section className="story-dark" id="failure">
        <div className="story-wrap story-section">
          <div className="story-section-heading"><div><p className="story-eyebrow">INTERACTIVE RECOVERY LAB</p><h2>What happens when<br/>something breaks?</h2></div><p>Choose a failure or recovery drill and watch the mechanism unfold. This is an accelerated replay of recorded lab behaviour, not a live connection.</p></div>
          <div className="story-recovery">
            <div className="story-scenario-tabs" role="group" aria-label="Recovery scenarios">{scenarios.map((s, i) => { const Icon = s.icon; return <button key={s.title} aria-pressed={scenario === i} className={scenario === i ? "selected" : ""} onClick={() => chooseScenario(i)}><Icon size={18}/>{s.title}</button>; })}</div>
            <div className="story-recovery-grid">
              <div className="story-recovery-main">
                <div className="story-recovery-status"><span className={"story-status " + (done ? "healthy" : step > 0 && config.fault >= 0 && step >= config.fault && step < 5 ? "fault" : "healthy")}><span className="story-dot"/>{done ? "Replay complete" : step === 0 ? "Ready to replay" : "Replay in progress"}</span><span>Step {step + 1} of {incident.steps.length}</span></div>
                <div className="story-progress" aria-label={"Step " + (step + 1) + " of " + incident.steps.length}>{incident.steps.map((s, i) => <span key={s.title} className={i <= step ? "filled" : ""}/>)}</div>
                <div className="story-current" aria-live="polite"><p className="story-micro">CURRENT EVENT</p><h3>{current.title}</h3><p>{current.detail}</p><div className="story-terminal"><Terminal size={17}/><code>{current.log}</code></div></div>
                <div className="story-actions"><button className="story-button primary" onClick={run} disabled={playing && !done}><Play size={17}/>{done ? "Replay again" : scenario === 3 ? "Start restore" : "Simulate failure"}</button><button className="story-button secondary" onClick={reset}><RotateCcw size={17}/> Reset</button></div>
              </div>
              <div className="story-recovery-side">
                <p className="story-micro">EVENT SEQUENCE</p>
                <ol>{incident.steps.map((s, i) => <li key={s.title} className={i === step ? "current" : i < step ? "complete" : ""}><span>{i < step || done ? <Check size={13}/> : i + 1}</span>{s.title}</li>)}</ol>
                <div className="story-result"><p className="story-micro">RECORDED LAB RESULT</p><strong>{config.result}</strong><p>{config.label}</p></div>
              </div>
            </div>
          </div>
          <Link className="story-inline-link" href="/incident-lab">Explore full recovery mechanisms and logs <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="story-light" id="results">
        <div className="story-wrap story-section">
          <div className="story-section-heading"><div><p className="story-eyebrow">MEASURED, NOT ASSUMED</p><h2>Proof from the lab.</h2></div><p>Small, reproducible validation exercises. These are recorded results from a three-VM environment, not production-scale performance guarantees.</p></div>
          <div className="story-evidence-grid">
            <div className="story-chart"><div className="story-chart-head"><div><p className="story-eyebrow">API LOAD TEST</p><h3>Throughput by concurrency</h3></div><span>req/s</span></div>
              <div className="story-bars">{benchmarks.map(b => <div className="story-bar-row" key={b.concurrency}><span>{b.concurrency} concurrent</span><div className="story-bar-track"><div style={{width: (b.throughput / 50 * 100) + "%"}}/></div><strong>{b.throughput.toFixed(2)}</strong></div>)}</div>
              <div className="story-chart-bottom"><span><b>300</b> requests</span><span><b>0</b> failures</span><span><b>3</b> test batches</span></div>
              <p className="story-chart-note">P95 latency was 52.09, 277.24 and 405.26 ms respectively. Latency increased under concurrency.</p>
            </div>
            <div className="story-proof-list"><article><div className="story-proof-icon"><Database size={22}/></div><div><strong>3/3 records</strong><h3>Data integrity verified</h3><p>Original and restored server records matched SHA-256 checksums.</p></div></article><article><div className="story-proof-icon"><Layers size={22}/></div><div><strong>1 → 2 → 1</strong><h3>Horizontal scaling</h3><p>Replica scaling exercised with a maximum of two pods; HPA removed after the test.</p></div></article><article><div className="story-proof-icon"><Activity size={22}/></div><div><strong>8 rules</strong><h3>Alert configuration validated</h3><p>Prometheus rules passed validation; firing and resolved incident notifications observed.</p></div></article></div>
          </div>
          <div className="story-evidence-links"><Link href="/benchmarks">See full benchmarks <ArrowRight size={17}/></Link><a href={site.github + "/blob/main/docs/test-results.md"} target="_blank" rel="noreferrer">Read recorded test results <ArrowRight size={17}/></a></div>
          <div className="story-case"><div><p className="story-eyebrow">A REAL ENGINEERING LESSON</p><h3>A secure image can still fail at runtime.</h3><p>The Alpine migration passed vulnerability scanning but the non-root process could not read application files. Runtime permissions were corrected and an import check was added as the non-root user. Failed deployment rollback protected the previous release.</p><Link href="/case-studies">Read the troubleshooting case studies <ArrowRight size={16}/></Link></div><div className="story-case-flow"><span><CircleAlert size={18}/> Runtime permission error</span><ArrowDown size={19}/><span><ShieldCheck size={18}/> Fix permissions + import check</span><ArrowDown size={19}/><span><Check size={18}/> Healthy release verified</span></div></div>
        </div>
      </section>

      <section id="explore" className="story-dark">
        <div className="story-wrap story-section"><div className="story-section-heading"><div><p className="story-eyebrow">UNDER THE HOOD</p><h2>Explore the implementation.</h2></div><p>Go deeper into the engineering decisions, source code and evidence behind each part of InfraTwin.</p></div>
          <div className="story-explore">{links.map(l => {const Icon=l.icon;return <Link key={l.href} href={l.href}><Icon size={23}/><div><h3>{l.title}</h3><p>{l.desc}</p></div><ArrowRight size={18}/></Link>;})}</div>
          <div className="story-scope"><div><h3>Lab scope &amp; next steps</h3><p>Three virtual machines share one physical host; K3s is single-node. This is not a high-availability production architecture. AWS deployment and off-site backup storage remain planned, not verified.</p><Link href="/documentation">Read documentation &amp; limitations <ArrowRight size={16}/></Link></div><a className="story-button secondary" href={site.github} target="_blank" rel="noreferrer"><GithubIcon className="h-5 w-5"/> View source on GitHub</a></div>
          <div className="story-author"><div className="story-avatar">YM</div><div><strong>Yash Mathur</strong><p>DevOps · Infrastructure · Site Reliability Engineering</p></div><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowRight size={16}/></a></div>
        </div>
      </section>
    </div>
  );
}
