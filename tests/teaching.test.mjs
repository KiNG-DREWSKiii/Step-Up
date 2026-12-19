import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
const { checks, prerequisites, paths, extra } = S.teaching;
const close = (a, b) =>
  assert.ok(Math.abs(a - b) < 1e-8, `expected ${b}, got ${a}`);
test("Lesson checks, authored prerequisites, paths and placement links", () => {
  const ids = new Set(S.library.modules.map((m) => m.id));
  const answers = {
    bounds: 4,
    limit: 10,
    join: -2,
    tangent: 12,
    primitive: 16,
    geometric: 12,
    span: 5,
    decouple: 9,
    draws: 3,
    payout: 4,
    interval: 3,
    testmean: -2,
    branch: 1,
    stack: 7,
    invariant: 15,
    ohm: 4,
    mesh: 4,
    sources: 5,
    equivalent: 5,
    inductor: 4,
    phasor: 10,
    damping: 12,
    warp: 4,
    spectrum: 4,
    cascade: -4,
    stability: 20,
    affine: (4 + 10) / 2,
    dot: 12 - 10,
    matvec: 6 - 4,
    variance: 18 / 2,
    fit: (8 - 2) / 2,
    loss: 3 * (6 - 4),
    gates: new Set([1, 3, 5, 1, 2]).size,
    list: [2, 3, 4, 1][2],
    heap: 8,
    edges: 6 * 2,
    breadth: 2,
    divider: (12 * 3) / 4,
    logs: Math.exp(0),
    directional: 3,
    newton: 2 + 8 / 4,
    oscillator: 4 / 2,
    diode: Math.round(3.7 - 0.7),
    feedback: -(3 + 4),
    carnot: 100 * (1 - 200 / 800),
    substitution: 3 * 2 ** 2,
    parts: 1,
    repeated: 3,
    cyclic: 10 / 2,
    fractions: 8 / (3 - 1),
    division: (-1) ** 2 + 3,
    identity: Math.abs(Math.round(Math.sin(2 * Math.PI) / 2)),
    combined: 1 + 3 ** 2,
    tail: 2,
    forcing: 20 / 4,
    separation: 0,
    modes: -6 / 2,
    laplace: 0 - 5,
    eigen: 10 / 2,
    projection: 7 - 0,
    node: 9 - 4,
    storage: 3 ** 2,
    harmonics: 2 ** 2 / 2,
    phase: (-Math.atan(1) * 180) / Math.PI,
    flux: 2 ** 3 / 2 ** 2,
    momentum: 8 / 2,
    routing: Math.min(3 + 4, 2 + 7),
    knapsack: Math.max(3, 5),
    taylor: 6 / 2,
    radical: 7 * Math.sin(Math.PI / 2),
    elimination: (8 + 2) / 2,
    area: 2 * 4,
    singular: Math.sqrt(Math.max(16, 4)),
    overlap: 6 - 3,
    alias: 12 - 10,
    propagation: 30 / 6,
    stokes: -6,
    torque: 18 / 3,
    inversions: 2 + 1,
    prefix: 1 + 3 + 5 + 7,
    fifo: [6, 8, 9].slice(1)[0],
    tree: 2 ** 4,
    probing: 1 + 1,
    amortized: 5 + 3 + (5 - 3),
    remainder: 23 % 6,
    stride: [0, 2, 4, 6].length,
    functions: 3 + 2 + 2,
    indexing: 4 * (5 + 1),
    recursive: 1 + 2 + 3 + 4 + 5,
    search: 4 + 1,
    greedy: Math.ceil(8 / 5),
    signed: 2 ** 5 - 1,
    pipeline: 4 + 5 - 1,
    cache: Math.floor(27 / 4) % 4,
    schedule: "ABABAB".lastIndexOf("A") + 1,
    logit: Math.log(1),
    backprop: Math.max(0, -1) - Math.max(0, -2),
    fscore: (100 * 6) / 8,
    factor: 20 / 4,
    balance: (24 - 4) / 5,
    chain: 2 * (2 + 1) * 2,
    rectangles: (2 + 4) * 2,
    binomial: ["HTTT", "THTT", "TTHT", "TTTH"].length,
    gradient: 6 - 12 / 4,
    conjugate: (4 + 2) / 2,
    expectation: 100 / (1 + 1),
    interference: 8 / 2,
  };
  const visit = (id, stack = []) => {
    assert.ok(ids.has(id) && !stack.includes(id), id);
    for (const k of prerequisites(id)) visit(k, [...stack, id]);
  };
  for (const id of ids) {
    visit(id);
    const [q, a, h] = checks[id];
    assert.ok(q.length > 10 && h.length > 10, id);
    assert.equal(a, answers[id], id);
  }
  for (const [id, [course, unit]] of Object.entries(extra)) {
    assert.ok(ids.has(id) && S.curriculum.courses[course].includes(unit));
  }
  for (const p of paths) {
    assert.equal(new Set(p.ids).size, p.ids.length);
    p.ids.forEach((id) => visit(id));
  }
});
test("Mathematical invariants across every control value and 101 positions", () => {
  const models = new Set();
  for (const [id, lab] of Object.entries(S.explore)) {
    assert.ok(checks[id]);
    if (models.has(lab.model)) continue;
    models.add(lab.model);
    for (let n = lab.min; n <= lab.max; n++)
      for (let k = 0; k <= 100; k++) {
        const t = k / 100,
          d = lab.model(n, t),
          { lines: l, x, y } = d;
        assert.ok(d.readout && !/NaN|undefined|Infinity/.test(d.readout));
        if (d.rows) {
          assert.equal(d.readout, d.rows[d.i]);
          continue;
        }
        const [a, b, c, h] = d.bounds;
        for (const [u, v] of [...l.flat(), ...d.areas.flat(), [x, y]])
          assert.ok(
            u >= a - 1e-9 && u <= b + 1e-9 && v >= c - 1e-9 && v <= h + 1e-9,
            id,
          );
        switch (id) {
          case "fit":
            close(y, 3 + (n / 10) * (x - 1));
            close(d.error, 1.5 + 2 * (n / 10 - 1.5) ** 2);
            break;
          case "chain":
            close(y, n * x * x);
            close((l[1][100][1] - l[1][0][1]) / 0.9, 2 * n * x);
            break;
          case "rectangles": {
            const r = Math.round(t * n);
            close(
              d.areas.reduce((s, z) => s + (z[1][1] * 2) / n, 0),
              (8 * r * (r + 1) * (2 * r + 1)) / (6 * n ** 3),
            );
            break;
          }
          case "eigen":
            close((x / n) ** 2 + y * y, 1);
            close(l[0][1][0] * n, x);
            close(l[0][1][1], y);
            break;
          case "forcing":
            close(y, 10 + 6 * Math.expm1(-x * n));
            break;
          case "storage":
            close(l[0][k][1] + l[1][k][1], 6);
            close(y, -6 * Math.expm1(-x / n));
            break;
          case "harmonics":
            close(y - l[0][k][1], Math.sin(2 * Math.PI * n * t) / 2);
            break;
          case "phase":
            close(x * x + y * y, 1);
            close(
              l[0][1][0] * x + l[0][1][1] * y,
              Math.cos((n * Math.PI) / 180),
            );
            break;
          case "binomial":
            close(
              d.mass.reduce((s, z) => s + z),
              1,
            );
            close(
              d.mass.reduce((s, z, i) => s + i * z, 0),
              (4 * n) / 100,
            );
            break;
          case "gradient": {
            let z = 4;
            for (let j = 0; j < Math.round(t * 8); j++) z -= (n * 2 * z) / 100;
            close(x, z);
            close(y, z * z);
            break;
          }
          case "fractions":
            close(y * (x + 1) * (x + n), n - 1);
            close(l[0][k][1] + l[1][k][1], y);
            break;
          default:
            assert.fail(id);
        }
      }
  }
  assert.equal(models.size, 19);
});
test("Execution traces agree with independent end states and intermediate invariants", () => {
  for (const id of [
    "recursive",
    "stride",
    "indexing",
    "search",
    "inversions",
    "schedule",
  ]) {
    const l = S.explore[id];
    for (let n = l.min; n <= l.max; n++) {
      const { rows, readout } = l.model(n, 1);
      if (id === "recursive") {
        assert.equal(rows.length, 2 * (n + 1));
        for (let i = 0; i <= n; i++)
          assert.equal(
            rows[n + 1 + i].split(" ")[1],
            String((i * (i + 1)) / 2),
          );
      }
      if (id === "stride")
        assert.ok(readout.endsWith("= " + (n * (n + 1)) / 2));
      if (id === "indexing")
        rows.forEach((r, i) =>
          assert.ok(
            r.endsWith(
              "byte " +
                (100 + n * i) +
                " → line " +
                Math.floor(((100 + n * i) % 16) / 4),
            ),
          ),
        );
      if (id === "search")
        assert.equal(
          readout,
          n % 2 ? "Found at index " + (n - 1) / 2 : "Empty interval · absent",
        );
      if (id === "inversions") {
        const a = [n, 3, 1, 2];
        assert.equal(
          rows.length - 1,
          a.reduce(
            (s, v, i) => s + a.slice(i + 1).filter((x) => x < v).length,
            0,
          ),
        );
        assert.ok(
          readout.endsWith("[" + a.sort((a, b) => a - b).join(", ") + "]"),
        );
      }
      if (id === "schedule") {
        assert.ok(readout.startsWith("7 ") && readout.endsWith("[]"));
        assert.equal(rows.length, 1 + Math.ceil(5 / n) + Math.ceil(2 / n));
      }
    }
  }
});

test("Integer splitting and subset trace at every capacity", () => {
  for (let n = 2; n <= 9; n++) {
    const { rows } = S.explore.remainder.model(n, 1);
    assert.equal(rows.at(-1), `17 = ${n} × ${Math.floor(17 / n)} + ${17 % n}`);
  }
  for (let n = 1; n <= 10; n++) {
    const dp = Array(n + 1).fill(0);
    for (const [w, v] of [
      [3, 5],
      [2, 3],
      [4, 7],
    ])
      for (let i = n; i >= w; i--) dp[i] = Math.max(dp[i], dp[i - w] + v);
    assert.ok(S.explore.knapsack.model(n, 1).readout.endsWith("best " + dp[n]));
  }
});
