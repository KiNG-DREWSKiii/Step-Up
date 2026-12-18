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
test("ratings use first independent submissions only, resume on reload and limit repeat skills", () => {
  const R = app.ratings;
  assert.equal(R.update(1000, 0, 1000, 1), 1032);
  assert.equal(R.update(1000, 10, 1000, 0), 984);
  assert.ok(R.uncertainty(20) < R.uncertainty(1));
  assert.ok(R.update(1000, 0, 1500, 1) > R.update(1000, 0, 500, 1));
  assert.equal(
    new Set([900, 1060, 1160, 1260, 1360, 1510].map(R.division)).size,
    6,
  );
  const store = new Map([["stepup-practice-v1", "legacy"]]);
  const adapter = {
    getItem: (k) => store.get(k),
    setItem: (k, v) => store.set(k, v),
  };
  const r = R.create(adapter),
    course = "Complex Analysis";
  assert.equal(r.start(course, true), null);
  let ex = r.start(course);
  assert.equal(R.create(adapter).start(course).id, ex.id);
  assert.equal(r.submit(ex, "not math").status, "unverified");
  assert.equal(r.profile(course).n, 0);
  r.seen(ex);
  assert.equal(r.submit(ex, "0").status, "ineligible");
  const keys = new Set();
  while ((ex = r.start(course))) {
    const input = ex.paths[0].at(-1).answer;
    const event = r.submit(ex, input).event;
    assert.ok(event.courseAfter > event.courseBefore);
    assert.equal(r.submit(ex, input).status, "ineligible");
    keys.add(ex.id + ex.seed);
  }
  assert.equal(keys.size, 6);
  assert.equal(r.profile(course).n, 6);
  assert.equal(r.profile(course, "residue").n, 3);
  assert.equal(store.get("stepup-practice-v1"), "legacy");
  assert.equal(
    R.create(adapter).profile(course).rating,
    r.profile(course).rating,
  );
});
test("tactics, sequences, assessment levels and assignments use mapped skills", () => {
  const { motifs, sequences } = app.training;
  assert.ok(motifs.length >= 14);
  for (const t of templates) assert.ok(app.training.tags(t).length, t.id);
  for (const t of motifs) {
    assert.ok(t.cue && t.trap && t.identity);
    assert.ok(new Set(t.items.map((x) => x.course)).size >= 2, t.name);
  }
  for (const seq of sequences)
    assert.equal(new Set(seq.map((t) => t.course)).size, 1);
  for (const t of templates)
    assert.equal(
      app.ratings.difficulty(generate(t.id, 0)),
      app.ratings.difficulty(generate(t.id, 24)),
    );
  const c = app.classroom;
  const params = {
    course: "Calculus II",
    unit: "Integration by parts",
    min: 0,
    max: 4,
    skills: ["logparts"],
    due: "2027-01-01",
    code: "anon-123",
  };
  assert.equal(
    c.assign(params).items[0].seed,
    c.variant(params.code, "logparts", params.due),
  );
  assert.throws(() => c.assign({ ...params, max: 0 }));
  assert.throws(() => c.assign({ ...params, due: "2027-02-31" }));
  assert.throws(() => c.assign({ ...params, skills: ["cascade"] }));
});
test("assignment summaries count completed first decisions only once", () => {
  const c = app.classroom;
  const params = {
    course: "Linear Algebra",
    unit: "Eigenvalues",
    min: 0,
    max: 4,
    skills: ["basis"],
    due: "2028-02-29",
    code: "trial",
  };
  const { items } = c.assign(params);
  assert.throws(() => c.assign({ ...params, min: -1 }));
  c.finish(items[0], [
    { first: true, right: false, help: true },
    { first: false, right: true },
  ]);
  c.finish(items[0], [{ first: true, right: true }]);
  const row = c.summaries().find((r) => r.id === "basis");
  assert.equal(row.correct, 0);
  assert.equal(row.assisted, 1);
  assert.equal(row.finished, 1);
});
