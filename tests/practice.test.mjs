import test from "node:test";
import assert from "node:assert/strict";
import app from "./practice/load.mjs";
const { match } = app.answers;
test("bounded grammar distinguishes constants, domain errors and equivalent forms", () => {
  const equal = (v, a, c = false) => match(v, { answer: a, constant: c });
  assert.ok(equal("6/8", "3/4"));
  assert.ok(equal("3+x*(1+2x)+C", "2*x^2+x+3", true));
  assert.ok(equal("sqrt(4)+sin(pi)", "2"));
  assert.ok(equal("0.3333333", "1/3"));
  assert.ok(!equal("0.333", "1/3"));
  for (const x of [
    "x/x",
    "0/0",
    "1/0",
    "sqrt(-1)",
    "1+",
    "alert(1)",
    "ln(0)",
    "2 3",
    "1)",
  ])
    assert.ok(!equal(x, "1"));
  assert.ok(!equal("x", "x", true));
  assert.ok(!equal("x+C", "x"));
});
import checks from "./practice/checks.mjs";
const { templates, generate } = app.practice;
test("every seed, path and accepted move agrees with reference values", () => {
  const unique = new Set();
  assert.equal(templates.length, Object.keys(checks).length);
  for (const { id } of templates) {
    for (const bad of [-1, 25, 1.2, NaN, "1"])
      assert.throws(() => generate(id, bad));
    for (let seed = 0; seed < 25; seed++) {
      const ex = generate(id, seed);
      assert.deepEqual(ex, generate(id, seed));
      assert.ok(!unique.has(ex.problem), id + " " + seed);
      unique.add(ex.problem);
      assert.ok(!ex.methods.includes(ex.trap));
      ex.paths.forEach((path, r) => {
        const ref = checks[id](ex.a, ex.b, r);
        if (id === "primitive") {
          assert.deepEqual(Array.from(app.answers.parse(path[0].answer)), [
            0,
            ...ref,
          ]);
          return;
        }
        assert.equal(path.length, ref.length, id);
        path.forEach((s, k) => {
          const info = [id, seed, k, s.answer, ref[k]].join(" ");
          assert.ok(
            Number.isFinite(ref[k]) &&
              Math.abs(Number(s.answer) - ref[k]) <
                1e-10 * Math.max(1, Math.abs(ref[k])),
            info,
          );
          assert.ok(
            s.q && s.why && s.options.every((o) => Number.isFinite(Number(o))),
            info,
          );
          assert.equal(s.options.filter((v) => match(v, s)).length, 1, info);
          assert.equal(new Set(s.options.map(Number)).size, 3, info);
        });
        if (r) assert.ok(match(path.at(-1).answer, ex.paths[0].at(-1)));
      });
    }
  }
});
test("first tries, repeats, assistance, delayed recall and remediation stay distinct", () => {
  const ex = generate("division", 2),
    m = app.mastery;
  const attempt = {
    index: 1,
    kind: "typed",
    route: 0,
    right: false,
    help: true,
    error: "test",
  };
  m.record(ex, attempt, 1);
  m.record(ex, attempt, 2);
  assert.equal(m.recommend()[0].id, "fractions");
  m.record(ex, { ...attempt, right: true, help: false }, 86400003);
  const s = m.stats(ex.id, 86400003);
  assert.equal(s.accuracy, 1 / 3);
  assert.equal(s.hints, 2);
  assert.equal(s.repeats, 1);
  assert.equal(s.retention, 1);
  assert.equal(s.review, undefined);
  assert.ok(m.stats(ex.id, 86400003 * 10).score < s.score);
});
test("every model has a reachable target and finite geometry at every slider position", () => {
  const targets = {
    phasor: (a, b) => 18 - Math.round((Math.atan2(b, a) * 18) / Math.PI),
    gaussian: (a) => a,
    apex: (a, b) => b,
    bounds: (a) => a * a - 1,
    trace: (a, b) => b,
    flight: () => 6,
    project: (a, b) => 2 * a + 4 * b,
    polar: () => Math.round(10 * Math.pow(0.5, 0.25)),
    zero: (a) => 12 + a,
    riemann: (a, b) => b - 1,
    taylor: () => 2,
    field: (a, b) => 6 + b,
    eigen: (a, b) => Math.round(10 / (b - a)),
    pole: (a) => 6 - a,
    distribution: () => 1,
    circuit: (a) => a,
    overlap: (a, b) => b + 1,
    fourier: (a, b) => b,
    bode: (a) => a - 1,
    electric: (a) => a - 1,
    descent: (a) => Math.round(12 - 12 / (a + 1)),
    quantum: () => 2,
  };
  for (const t of templates.filter((t) => t.model))
    for (let seed = 0; seed < 25; seed++) {
      const ex = generate(t.id, seed),
        m = app.challenge(ex, 0);
      assert.equal(m.target, targets[t.model](ex.a, ex.b));
      assert.ok(m.target >= 0 && m.target <= m.max);
      for (let k = 0; k <= m.max; k++) {
        const { art, read } = app.challenge(ex, k);
        assert.ok(
          art && read && !/NaN|Infinity|undefined/.test(art + read),
          t.id,
        );
      }
    }
});
test("displayed precision, integral constants and count domains", () => {
  for (const t of templates)
    for (let n = 0; n < 25; n++) {
      const { paths } = generate(t.id, n);
      for (const path of paths)
        for (const s of path) {
          const shown = s.options.map((v) =>
            Number.isFinite(Number(v))
              ? String(Number(Number(v).toPrecision(9)))
              : v,
          );
          assert.equal(shown.filter((v) => match(v, s)).length, 1, t.id);
          assert.equal(new Set(shown).size, 3, t.id);
          if (s.constant) assert.ok(!match(s.answer, s));
          if (s.exact) assert.ok(!match(String(+s.answer + 1), s));
        }
    }
  assert.ok(match("1e-8", { answer: "0.00000001", constant: false }));
  assert.ok(!match("0", { answer: "0.00000001", constant: false }));
});
test("review keeps distinct missed decisions and accepts a different valid strategy", () => {
  const m = app.mastery,
    ex = generate("draws", 2);
  const miss = {
    index: -1,
    kind: "method",
    route: 0,
    right: false,
    help: false,
    error: "strategy",
  };
  m.record(ex, miss);
  m.record(ex, {
    ...miss,
    index: 0,
    kind: "choice",
    error: "conditional probability",
  });
  assert.equal(m.stats(ex.id).review.index, -1);
  m.record(ex, { ...miss, right: true, route: 1 });
  assert.equal(m.stats(ex.id).review.index, 0);
  m.record(ex, { ...miss, index: 0, kind: "choice", right: true });
  assert.equal(m.stats(ex.id).review, undefined);
});
