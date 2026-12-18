import { test } from "node:test";
import assert from "node:assert/strict";
import { checkDocuments, demoResult } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: readiness 80%, one missing, passport ok", () => {
  const r = demoResult();
  assert.equal(r.readinessPct, 80);
  assert.deepEqual(r.missing, ["Travel insurance"]);
  assert.deepEqual(r.urgent, []);
  assert.equal(r.passportOk, true);
  assert.equal(r.verdict, "almost");
  assert.ok(r.recommendations.includes("official"));
});
test("urgent when lead time exceeds days left; passport warning", () => {
  const r = checkDocuments({ destination: "X", daysUntil: 10, stayDays: 5, passportMonthsValid: 4, documents: [
    { name: "Visa", done: false, required: true, leadDays: 30 },
    { name: "Passport", done: true, required: true, leadDays: 0 }] });
  assert.deepEqual(r.urgent, ["Visa"]);
  assert.equal(r.passportOk, false);
  assert.ok(r.recommendations.includes("passport"));
});
test("ready verdict and validation", () => {
  const r = checkDocuments({ destination: "Y", daysUntil: 60, stayDays: 3, passportMonthsValid: 24, documents: [
    { name: "Passport", done: true, required: true, leadDays: 0 }] });
  assert.equal(r.verdict, "ready");
  assert.throws(() => checkDocuments({ destination: "", daysUntil: 1, stayDays: 1, passportMonthsValid: 9, documents: [{ name: "A", done: true, required: true, leadDays: 0 }] }));
});
test("chart is deterministic svg", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Travel insurance"));
});
