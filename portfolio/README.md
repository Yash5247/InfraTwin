# InfraTwin engineering portfolio

Interactive case-study website for [InfraTwin](https://github.com/Yash5247/InfraTwin). It runs independently of the three-VM laboratory and does not connect to Jenkins, Kubernetes, Prometheus or PostgreSQL.

Recorded measurements, pipeline stages and architecture components are taken from the repository (`README.md`, `docs/test-results.md`, `Jenkinsfile`, `scripts/ci-deploy.sh`, `kubernetes/`, `monitoring/`). Simulated charts and incident replay timings are labelled as such.

## Requirements

- Node.js 20 or later
- npm

No environment variables or paid APIs are required.

## Install and run

From this directory (`portfolio/`):

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

Typecheck and lint:

```bash
npx tsc --noEmit
npm run lint
```

## Folder structure

```
portfolio/
  src/app/                 App Router pages, sitemap, robots, OG image
  src/components/          Layout, architecture, CI/CD, incident lab, charts
  src/data/project.ts      Structured evidence (edit this to add AWS results)
  src/lib/utils.ts
  public/                  Static assets (add evidence images here)
  next.config.ts
```

## Update recorded evidence

1. Confirm the change in the InfraTwin repository (docs or scripts).
2. Edit `src/data/project.ts` — metrics, benchmarks, builds, alert rules, case studies.
3. Do not invent AWS resources, extra Jenkins builds, P99 latency or screenshots.
4. To add a real screenshot, place an image in `public/evidence/` and extend `evidenceCategories` with `src` and `alt`. Until then the gallery stays text-based because `docs/screenshots/` is empty.

## Vercel deployment

Deploy **this folder** as the project root, not the InfraTwin repository root.

1. Import the git repository in Vercel (or upload `portfolio/`).
2. Set **Root Directory** to `portfolio`.
3. Framework: Next.js. Build command: `npm run build`. Output: default Next.js.
4. Leave environment variables empty.
5. After the first deploy, set `site.url` in `src/data/project.ts` to the production hostname so Open Graph tags and `sitemap.xml` match.

`opengraph-image.tsx` generates the LinkedIn/social preview. `icon.tsx` generates the favicon.

## What this site is not

- Not a live operations console
- Not a claim of production availability
- Not an AWS deployment (cloud section is a roadmap)

Author: Yash Mathur
