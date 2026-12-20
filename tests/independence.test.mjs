import S from "./practice/load.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const { match, plans, classify, qualifies } = S.independence;
test("Every complete plan maps to a verified start edge and traverses the existing graph", () => {
  let routes = 0;
  for (const [id, choices] of Object.entries(plans)) {
    routes += choices.length;
    for (let i = 0; i < 25; i++) {
      const ex = S.practice.generate(id, i);
      assert.equal(choices.length, ex.methods.length);
      assert.ok(S.training.tags(ex.template).length);
      for (const [r, steps] of choices.entries()) {
        assert.equal(match(ex, steps.slice(1)), null);
        assert.equal(match(ex, [...steps].reverse()), null);
        const edge = match(ex, steps);
        assert.equal(edge.route, r);
        assert.equal(edge.label, ex.methods[r]);
        let at = edge.to;
        for (const step of ex.paths[r]) {
          const next = ex.graph.nodes[at].edges.find((e) => e.route === r);
          assert.equal(next.step, step);
          at = next.to;
        }
        assert.equal(at, "goal");
      }
    }
  }
  assert.equal(routes, 16);
});
test("First recognition, assisted work, retries, clean execution and same-seed reopening remain distinct", () => {
  const ex = S.practice.generate("optimize", 5);
  const decision = {
    kind: "typed",
    first: true,
    right: true,
    status: "correct",
  };
  const summary = (log, prior = []) => ({
    mode: "Independent Practice",
    done: true,
    ...classify({ time: 2, log, ex }, prior),
  });
  const method = { ...decision, kind: "method" };
  assert.ok(!qualifies(summary([method])));
  assert.ok(!qualifies(summary([method, { ...decision, help: true }])));
  const recovered = summary([
    method,
    { ...decision, right: false, status: "incorrect" },
    { ...decision, first: false },
  ]);
  assert.equal(recovered.corrected, 1);
  assert.ok(!qualifies(recovered));
  const clean = summary([method, decision]);
  assert.ok(qualifies(clean));
  assert.ok(
    !qualifies(
      summary([method, decision], [{ time: 1, id: ex.id, seed: 5, moves: 2 }]),
    ),
  );
  const recognition = S.practice.generate("blocks", 7);
  for (let i = 0; i < 10; i++) S.mastery.record(recognition, method);
  assert.ok(S.mastery.stats("blocks").score < 50);
  assert.equal(
    S.mastery.milestones([
      { ...clean, mode: "Guided Practice", moves: 3, id: "blocks", seed: 7 },
    ]).length,
    0,
  );
});
test("Context answers by algebra, reservoir balance, spectral decay, symmetry and invariants", () => {
  const refs = {
    rinse: Math.exp(Math.log(4) - Math.log(1)),
    settling: 2 * (0.5 - 0.5 ** 4),
    diffusion: [1, 2, 3].reduce(
      ([x, y]) => [(3 * x + y) / 4, (3 * y + x) / 4],
      [14, 2],
    )[0],
    layout: Array.from({ length: 13 }, (_, i) => i + 5).sort(
      (a, b) => (b - 4) * (18 - b) - (a - 4) * (18 - a),
    )[0],
    buffers: ((3 * 8 + 5 * 2) * 2) / 8,
    mirror: 4 * (3 - -3),
    ledger: 40 + 30 + 20 - 7 * 2 - 14 - 21,
    mapping: (100 * 2 ** 4) / 4 ** 4,
  };
  assert.equal(S.contexts.length, Object.keys(refs).length);
  for (const c of S.contexts) {
    assert.ok(S.teaching.checks[c.lesson]);
    assert.ok(S.answers.match(String(refs[c.id]), { answer: c.answer }), c.id);
  }
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify([plans, S.perspectives, S.contexts, S.teaching.later]),
    )
    .digest("hex");
  assert.equal(
    fingerprint,
    readFileSync("tests/practice/independence.sha256", "utf8").trim(),
  );
});
test("Perspectives use canonical links and fresh forms change both question and key", () => {
  for (const row of S.perspectives) {
    for (const k of row.lessons) assert.ok(S.teaching.checks[k]);
    for (const k of row.skills) assert.ok(S.training.find(k));
    assert.ok(row.same && row.change && row.use && row.example);
  }
  for (const [k, later] of Object.entries(S.teaching.later)) {
    const forms = [S.teaching.checks[k], S.teaching.variants[k], later];
    for (const index of [0, 1])
      assert.equal(new Set(forms.map((x) => x[index])).size, 3, k);
    assert.ok(S.teaching.relatedOnly.has(k));
  }
});
test("Parallel pilot forms by exhaustive width scan, FIFO simulation and unit intervals", () => {
  for (const [half, x, y, key] of [
    [18, 4, 2, 10],
    [22, 2, 6, 9],
  ]) {
    const area = (w) => (w - x) * (half - w - y);
    for (let w = x; w <= half - y; w += 0.125) assert.ok(area(w) <= area(key));
    assert.equal(half - x - y, 2 * (key - x));
  }
  for (const [edges, order, target, parent] of [
    [{ S: "BA", B: "CD", A: "DE" }, "SBACDE", "D", "B"],
    [{ S: "YX", Y: "WV", X: "VU" }, "SYXWVU", "V", "Y"],
  ]) {
    const queue = ["S"],
      parents = { S: null };
    for (const u of queue)
      for (const v of edges[u] || "")
        if (!(v in parents)) {
          parents[v] = u;
          queue.push(v);
        }
    assert.equal(queue.join(""), order);
    assert.equal(parents[target], parent);
  }
  for (const [time, jump, low, high, target] of [
    [5, 2, 1, 4, 9],
    [6, 3, 2, 5, 12],
  ]) {
    let total = 0;
    for (let t = time - 4; t < time - 1; t++) total += t < jump ? low : high;
    assert.equal(total, target);
  }
});
test("Representation examples agree in the paired coordinates", () => {
  const square = (n) => n * n;
  assert.equal(25 - square(3 - 5), 3 * 7);
  assert.equal(square(3) - square(1), 8);
  const samples = Array.from({ length: 64 }, (_, i) => (i * Math.PI) / 32);
  const power =
    samples.reduce(
      (a, t) => a + square(3 * Math.cos(t) + 4 * Math.sin(2 * t)),
      0,
    ) / 64;
  assert.ok(Math.abs(power - 12.5) < 1e-10);
  assert.equal(2 * Math.PI * (9 / 2), Math.PI * 3 ** 2);
  assert.equal((3 + 1) / 2, 2);
  assert.deepEqual([3 + 2, 3 - 2], [5, 1]);
  assert.equal(1 + 2 * 3, 7);
  assert.ok(Math.abs(5 - 4 / Math.E - (1 + 4 * (1 - Math.exp(-1)))) < 1e-12);
  assert.equal(3 ** 2 + 1, 2 * (2 ** 2 + 1));
});
