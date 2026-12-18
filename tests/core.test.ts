import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { analyze, chartSvg, demoPayload } from "../src/core.ts";
import { DICIONARIOS, PAGE } from "../src/pagina.ts";

test("demo letter complete with due date", () => {
  const r = analyze(demoPayload());
  assert.equal(r.completeness_score, 100);
  assert.equal(r.records_count, 3);
  assert.match(r.letter, /City Transparency Office/);
  assert.match(r.response_due_estimate, /^2027-01-/);
});
test("letter in pt and es", () => {
  assert.match(analyze({ ...demoPayload(), language: "pt" }).letter, /Assunto/);
  assert.match(analyze({ ...demoPayload(), language: "es" }).letter, /Asunto/);
});
test("missing fields lower score", () => {
  const r = analyze({ agency: "X" });
  assert.ok(r.completeness_score < 50 && r.missing.includes("records"));
});
test("invalid deadline throws", () => { assert.throws(() => analyze({ deadline_days: 0 })); });
test("chart deterministic", () => { assert.equal(chartSvg(), chartSvg()); assert.match(chartSvg(), /#2dd4bf/); });
test("trilingual dictionaries share keys; readmes linked", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const tok of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"]) assert.ok(PAGE.includes(tok), tok);
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(existsSync(new URL("../" + f, import.meta.url)), f);
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(readme.includes("README.pt-BR.md") && readme.includes("README.es.md"));
});
