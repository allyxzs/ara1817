import { test } from "node:test";
import assert from "node:assert/strict";
import { startServer } from "../src/servidor.ts";

test("health, demo and page over local HTTP", async () => {
  const server = startServer(0);
  await new Promise((r) => server.once("listening", r));
  const port = (server.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1817", porta: 18170 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.ok(demo.verdict && Array.isArray(demo.recommendations));
    const page = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(page.includes('data-lang="es"'));
    const bad = await fetch(`http://127.0.0.1:${port}/api/check`, { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { server.close(); }
});
