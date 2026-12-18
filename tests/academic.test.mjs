import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
const A = S.academic,
  c = "Calculus II";
function profile() {
  const p = { courses: [c], sessions: [] };
  A.migrate(p);
  return p;
}
function answer(p, run, correct) {
  const q = (run.current = A.next(p, run));
  const ex = S.practice.generate(q.id, q.seed);
  const step = ex.paths[q.route][q.index];
  assert.equal(
    A.evaluate(p, run, q, correct ? step.answer : null),
    correct ? "correct" : "incorrect",
  );
  assert.equal(A.evaluate(p, run, q, null), "duplicate");
  return q;
}
test("Migration preserves independent work, never infers outcomes from enrollment", () => {
  const p = profile();
  p.sessions = [0, 1].map((seed) => ({
    moves: 3,
    id: "fractions",
    seed,
    done: true,
    mode: "Independent Practice",
    unassisted: true,
  }));
  assert.equal(A.migrate(p).status[c], "Current");
  assert.equal(A.evidence(p)("fractions"), "Demonstrated");
  assert.equal(A.evidence(p)("cascade"), "Unassessed");
  p.passport.status[c] = "Completed";
  assert.equal(A.evidence(p)("parts"), "Self-reported");
  assert.equal(A.plan(p, A.coursePool(c))[0].level, "Exam");
  assert.equal(S.ratings.local.profile(c).n, 0);
});
test("Course placement adapts both ways, no Elo, no duplicate credit", () => {
  const p = profile(),
    r = A.begin(p, c);
  assert.equal(r.level, 1);
  const q = answer(p, r, true);
  assert.equal(r.level, 2);
  assert.equal(A.bypass(p, r), false);
  const q2 = answer(p, r, false);
  assert.notEqual(q2.id, q.id);
  assert.equal(r.level, 1);
  assert.equal(A.finish(p, r).structures, 2);
  assert.equal(S.ratings.local.profile(c).n, 0);
  const R = S.ratings.create({ getItem() {}, setItem() {} });
  R.seen(S.practice.generate(q.id, q.seed));
  assert.equal(R.available(q.id, q.seed), false);
});
test("Unit and skill bypass affect recommendations only, reassessment uses fresh variants", () => {
  for (const skill of ["parts", ""]) {
    const p = profile(),
      u = S.training.find("parts").unit,
      r = A.begin(p, c, u, skill);
    while (A.next(p, r)) answer(p, r, true);
    assert.ok(A.finish(p, r).passed);
    assert.ok(A.bypass(p, r));
    assert.equal(p.passport.starts[c], undefined);
    assert.ok(!r.ids.includes(A.plan(p, A.coursePool(c))[0].id));
    const q = A.next(p, A.begin(p, c, u, skill));
    assert.ok(!r.log.some((x) => x.id === q.id && x.seed === q.seed));
  }
});
test("Every graph edge resolves to a canonical skill without cycles", () => {
  const visit = (id, path = []) => {
    assert.ok(S.training.find(id), id);
    assert.ok(!path.includes(id), path.join("/"));
    A.parents(id).forEach((k) => visit(k, [...path, id]));
  };
  for (const t of A.all) visit(t.id);
  for (const l of A.links) l.items.forEach((id) => visit(id));
  assert.ok(A.children("projection").some((t) => t.id === "flux"));
});
test("Completed sequences point outside skipped material, including courses without bosses", () => {
  const p = profile();
  for (const t of A.coursePool("Calculus I")) p.passport.skipped[t.id] = true;
  const [t] = A.plan(p, A.coursePool("Calculus I"));
  assert.ok(!p.passport.skipped[t.id]);
});
test("All capstone variants support typed grading and alternative strategies", () => {
  for (const t of S.capstones)
    for (let i = 0; i < 25; i++) {
      const ex = S.practice.generate(t.id, i);
      assert.equal(new Set(ex.methods).size >= 2, true);
      assert.equal(ex.paths.length, 2);
      for (const path of ex.paths)
        for (const step of path) assert.ok(S.answers.match(step.answer, step));
    }
});
