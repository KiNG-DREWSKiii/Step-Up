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
