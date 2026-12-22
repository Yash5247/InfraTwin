import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

const socket = createServer();
socket.listen(0, "127.0.0.1");
await once(socket, "listening");
const { port } = socket.address();
await new Promise((resolve) => socket.close(resolve));
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start",
  "--hostname", "127.0.0.1", "--port", String(port),
], { stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) throw new Error("Next server exited before startup");
    try {
      ready = (await fetch(base, { signal: AbortSignal.timeout(2000) })).ok;
    } catch { /* wait for server */ }
    if (ready) break;
    await delay(500);
  }
  assert.ok(ready, "Next.js production server did not start");

  const routes = [
    ["/", "InfraTwin"], ["/architecture", "Architecture"],
    ["/cicd", "CI/CD"], ["/observability", "Observability"],
    ["/incident-lab", "Incident Lab"], ["/benchmarks", "Benchmarks"],
    ["/case-studies", "Case Studies"], ["/documentation", "Documentation"],
  ];
  for (const [path, title] of routes) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.text()).toLowerCase().includes(title.toLowerCase()), path);
    console.log("PASS", path);
  }
  for (const path of ["/robots.txt", "/sitemap.xml", "/opengraph-image", "/icon"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.arrayBuffer()).byteLength > 0, path);
    console.log("PASS", path);
  }
  assert.equal((await fetch(base + "/not-a-real-route")).status, 404);
  console.log("PASS unknown route returns 404");
} finally {
  server.kill();
}
