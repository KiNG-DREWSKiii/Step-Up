import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
const { templates, generate } = S.practice;
test("Mixed course exams span three skills and fade assistance", () => {
  for (const course of [
    "Calculus II",
    "Differential Equations",
    "Signals and Systems",
    "Physics I: Mechanics",
    "Algorithms",
  ]) {
    const pool = templates.filter((t) => t.course === course);
    const items = S.coaching.paper(course, pool);
    assert.equal(new Set(items).size, 3);
    assert.ok(items.every((t) => t.course === course));
    assert.equal(S.coaching.paper(course, [items[0]]), null);
    for (const t of items) {
      const ex = generate(t.id, 2);
      const first = S.coaching.hint({ ex, hint: 1, index: -1, kind: "method" });
      const second = S.coaching.hint({
        ex,
        hint: 2,
        index: -1,
        kind: "method",
      });
      assert.notEqual(first, second);
      assert.ok(!ex.methods.some((m) => first.includes(m)));
    }
  }
});
test("Initial conditions, pole residues and endpoint changes agree across exam routes", () => {
  for (let seed = 0; seed < 25; seed++) {
    const a = 2 + (seed % 5),
      b = 7 + Math.floor(seed / 5);
    const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-11);
    const paths = (id) =>
      generate(id, seed).paths.map((p) => p.map((s) => Number(s.answer)));
    const [[, upper, scale], [, v, remaining]] = paths("logparts");
    close(Math.sqrt(upper), a);
    close(2 * scale, b);
    close(v - remaining, 0.5);
    const [[, forced, free], [, factor]] = paths("modes");
    close(forced + free, 0);
    close(-b * forced - a * free, 1);
    close(factor * Math.exp(-a), forced * Math.exp(-b) + free * Math.exp(-a));
    const [[, slow, fast], [, limit, rate]] = paths("cascade");
    close(slow + fast, 0);
    close(-a * slow - b * fast, 1);
    close(limit, 1);
    close(rate * slow, 1);
    const [[, theta, angle], [, re, im]] = paths("phase");
    close(angle, -theta);
    close(Math.atan2(im, re), angle);
  }
});
