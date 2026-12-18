import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, PAGINA } from "../src/pagina.ts";

test("three dictionaries share the exact same keys", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en) assert.ok(DICIONARIOS[lang][k].length > 0, lang + ":" + k);
});
test("page has EN/PT/ES selector, localStorage and English default", () => {
  assert.ok(PAGINA.includes('data-lang="en"') && PAGINA.includes('data-lang="pt"') && PAGINA.includes('data-lang="es"'));
  assert.ok(PAGINA.includes("localStorage.getItem('ara1817-lang')||'en'"));
  assert.ok(PAGINA.includes("localStorage.setItem"));
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f);
    const txt = readFileSync(f, "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md") && txt.includes("assets/demo.gif"));
  }
});
