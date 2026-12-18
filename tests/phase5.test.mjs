import test from "node:test";
import assert from "node:assert/strict";
import app from "./practice/load.mjs";
const { generate, templates } = app.practice;
test("grading distinguishes uncertainty from incorrect mathematics", () => {
  const grade = (v, answer = "1") => app.answers.grade(v, { answer });
  for (const v of [
    "1/0",
    "acos(2)",
    "x/x",
    "0^0",
    "foo(1)",
    "sqrt(-1)",
    "min(1,1/0)",
    "x^100",
    "this.constructor()",
  ])
    assert.equal(grade(v), "unverified", v);
  assert.equal(grade("2/3"), "incorrect");
  assert.equal(grade("abs(-1)+asin(0)"), "correct");
  for (const x of [-2, 0, 1, 3, 4])
    assert.equal(
      grade(
        "max(0,min(2," + x + ")-max(0," + x + "-2))",
        String(Math.max(0, 2 - Math.abs(x - 2))),
      ),
      "correct",
    );
  const step = generate("primitive", 0).paths[0][0];
  assert.equal(app.answers.grade("C+7x+2x^2-4", step), "correct");
  assert.equal(app.answers.grade("2x^2+7x", step), "incorrect");
  assert.equal(app.answers.grade("2x^2-7x+C", step), "incorrect");
});
test("graph edges retain justifications, reconverge and allow mid-route choices", () => {
  let forks = 0,
    shared = 0;
  for (const t of templates)
    for (let seed = 0; seed < 25; seed++) {
      const ex = generate(t.id, seed),
        { states, nodes } = ex.graph;
      if (states.length > 1) forks++;
      for (const [r, path] of ex.paths.entries()) {
        let id = nodes.start.edges[r].to;
        for (const step of path) {
          const edge = nodes[id].edges.find((e) => e.route === r);
          assert.equal(edge.step, step);
          assert.ok(edge.label);
          id = edge.to;
        }
        assert.equal(id, "goal");
      }
      if (states.length > 1 && states[0][0] === states[1][0]) {
        shared++;
        assert.notEqual(states[0][1], states[1][1]);
        assert.equal(states[0].at(-1), states[1].at(-1));
      }
    }
  assert.ok(forks >= 30 * 25 && shared >= 12 * 25);
});
