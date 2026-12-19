import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";

test("Inspector fragments are literal parts of the lesson and link to existing prerequisites", () => {
  const modules = new Map(S.library.modules.map((m) => [m.id, m]));
  assert.equal(Object.keys(S.reasoning.annotations).length, 7);
  for (const [id, rows] of Object.entries(S.reasoning.annotations)) {
    assert.ok(rows.length >= 3);
    for (const [token, name, meaning, example, target] of rows) {
      assert.ok(modules.get(id).formula.includes(token), token);
      assert.ok(name && meaning && example && modules.has(target), target);
      for (const k of S.teaching.prerequisites(target))
        assert.ok(modules.has(k), k);
    }
  }
});
test("All structured arguments have distinct states, decisions and explanations", () => {
  const tasks = S.reasoning.proofs;
  assert.equal(new Set(tasks.map((t) => t.id)).size, 7);
  assert.equal(tasks.flatMap((t) => t.routes).length, 9);
  for (const t of tasks) {
    assert.ok(t.claim && t.given && S.teaching.checks[t.lesson]);
    for (const [name, steps] of t.routes) {
      assert.ok(name && steps.length >= 3);
      for (const [role, prompt, right, wrong, why] of steps) {
        assert.ok(role && prompt && right && wrong && why);
        assert.notEqual(right, wrong);
      }
    }
  }
});
test("Applied keys from feasible designs, bounds, paired counts, probing, port balance and closed poles", () => {
  function check(id, values) {
    const steps = S.applied.projects.find((p) => p.id === id).steps;
    assert.equal(steps.length, values.length);
    values.forEach((v, i) =>
      assert.ok(Math.abs(v - steps[i][1]) < 1e-10, id + i),
    );
  }
  const area = (w) => w * (48 - 6 * w);
  const best = (w) => w.sort((a, b) => area(b) - area(a))[0];
  const w = best(Array.from({ length: 81 }, (_, i) => i / 10)),
    d = best([3, 6]);
  check("garden", [48 / 6, w, d, area(w) - area(d)]);
  const terms = (f) => {
    let n = 0;
    while (f(n) > 0.01) n++;
    return n;
  };
  check("boundary", [
    6 - 3,
    6 + 3 - 1,
    terms((n) => 1 / (n + 1)),
    terms((n) => 0.5 ** n),
  ]);
  const n = 8 + 2 + 2 + 8,
    p = 10 / n,
    c = 8 / n - p * p;
  check("survey", [800 / 10, c, c / (p * (1 - p)), n, n - 1]);
  const table = [];
  for (const k of [6, 13, 20, 27]) {
    let i = k % 7;
    while (table[i]) i = (i + 1) % 7;
    table[i] = k;
  }
  const copy = table.slice(),
    slot = table.indexOf(13);
  table[slot] = -1;
  const order = Array.from({ length: 7 }, (_, i) => (i + 6) % 7);
  check("registry", [
    slot,
    copy[slot],
    1 + order.indexOf(table.indexOf(27)),
    order.find((i) => table[i] === -1),
  ]);
  const i = (-2 * 2) / (2 + 2),
    v = 6 * 2 + 2 * i;
  check("supply", [i, v, v * 2, v * 3]);
  const a = (2 + 8) / 2,
    k = a * a - 2 * 8;
  check("servo", [k, a * a, k / (16 + k), 9 + 0.5 + 1 / 0.5]);
});
