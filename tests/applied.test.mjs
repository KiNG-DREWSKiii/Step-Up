import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { coverage } from "./practice/coverage.mjs";
const { projects, transfers, search } = S.applied;
test("Canonical lookup and learning links", () => {
  for (const [term, id] of Object.entries({
    PFD: "fractions",
    BFS: "breadth",
    "Ohm law": "divider",
    sift: "heap",
    "Δy/Δx": "affine",
    "Stokes theorem": "stokes",
  }))
    assert.ok(
      search(term).some((m) => m.id === id),
      term,
    );
  for (const x of projects) {
    for (const id of x.lessons) assert.ok(S.teaching.checks[id]);
    if (x.lab) assert.ok(S.explore[x.lab]);
  }
  for (const x of transfers) assert.ok(S.teaching.checks[x.lesson]);
  for (const lab of new Set(Object.values(S.explore))) {
    if (!lab.guide) continue;
    const { target, position } = lab.guide;
    assert.ok(target >= lab.min && target <= lab.max);
    assert.ok(position === null || (position >= 0 && position <= 100));
  }
});
test("Application text, checkpoint keys and model assumptions", () => {
  const digest = createHash("sha256")
    .update(JSON.stringify([projects, transfers]))
    .digest("hex");
  assert.equal(
    digest,
    readFileSync(
      new URL("./practice/applications.sha256", import.meta.url),
      "utf8",
    ).trim(),
  );
  const keys = structuredClone(projects.map((x) => x.steps.map((s) => s[1])));
  const scores = Array.from({ length: 41 }, (_, n) =>
    [1, 4, 4].reduce((s, y, x) => s + (y - (3 + ((x - 1) * n) / 10)) ** 2, 0),
  );
  const slope = scores.indexOf(Math.min(...scores)) / 10,
    pred = 3 + 2 * slope;
  assert.deepEqual(keys[0], [4 - 1, slope, pred, Math.abs(pred - 6.5)]);
  const R = Array.from({ length: 8 }, (_, i) => i + 1).filter(
    (r) => Math.abs(6 * (1 - Math.exp(-2.77 / r)) - 3) < 0.01,
  );
  assert.deepEqual(R, [4]);
  assert.deepEqual(keys[1], [
    1 - 3 / 6,
    R[0],
    Math.round(R[0] * Math.log(2) * 100) / 100,
    6 / R[0],
  ]);
  const wave = (i, k) => Math.sin((2 * Math.PI * i * k) / 8);
  const data = Array.from({ length: 8 }, (_, i) => wave(i, 1) + wave(i, 3) / 2);
  const coeff = (k) => data.reduce((s, v, i) => s + v * wave(i, k), 0);
  [data.length / 2, data[2], coeff(1), (coeff(1) / 4) * wave(2, 1)].forEach(
    (v, i) => assert.ok(Math.abs(v - keys[2][i]) < 1e-9),
  );
  assert.ok(Math.abs(coeff(3) - 2) < 1e-9);
  const arr = [4, 2, 3, 1],
    runs = [];
  for (let i = 1; i < arr.length; i++) {
    let j = i;
    while (j > 0 && arr[j] < arr[j - 1]) {
      [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
      j--;
    }
    runs.push([arr.slice(), i - j]);
  }
  assert.deepEqual(keys[3], [
    runs[0][0][1],
    runs[1][1],
    runs.reduce((s, r) => s + r[1], 0),
    (4 * 3) / 2,
  ]);
  assert.deepEqual(arr, [1, 2, 3, 4]);
});
test("Transfer keys by iteration, recombination, direct optimization, reachability and quadrature", () => {
  const [factor, A, u, count, light] = transfers.map((t) => t.key);
  let x = 5,
    y = 0;
  for (let j = 0; j < 2; j++) [x, y] = [3 * x + y, 2 * y];
  assert.equal((x + y) / 5, factor);
  for (const s of [-4, -1, 0, 9]) assert.equal(A * (s + 4) - A * (s + 1), 6);
  assert.equal(2 * (u - 5) + 6 * u, 0);
  let nodes = new Set("P");
  for (let i = 0; i < 2; i++) {
    const prev = new Set(nodes);
    for (const [a, b] of ["PQ", "PR", "QS", "RT", "SU", "TU"]) {
      if (prev.has(a)) nodes.add(b);
      if (prev.has(b)) nodes.add(a);
    }
  }
  assert.equal(nodes.size - 1, count);
  let sum = 0;
  for (let i = 0; i < 256; i++) {
    const a = (2 * Math.PI * i) / 256;
    sum += ((2 + 3 * Math.cos(a) + 5 * Math.cos(2 * a)) * Math.cos(a)) / 128;
  }
  assert.ok(Math.abs(sum - light) < 1e-10);
});
test("Coverage excludes incidental mentions, missing checks, and unverified exercises", () => {
  const empty = { generated: [], lessons: [], fixed: [], blind: 0 };
  assert.equal(coverage(empty).status, "Mapped");
  const fit = S.library.modules.find((m) => m.id === "fit"),
    row = {
      ...empty,
      lessons: [fit],
      generated: [S.training.find("fit")],
      blind: 1,
    };
  assert.equal(coverage(row).status, "Comprehensive");
  for (const change of [
    { blind: 0 },
    { lessons: [] },
    { generated: [] },
    { lessons: [{ ...fit, why: "" }] },
    { lessons: [{ ...fit, skills: ["loss"] }] },
  ])
    assert.equal(coverage({ ...row, ...change }).status, "Partial");
});

test("Capstone project checkpoints from separate models and enumerations", () => {
  const check = (id, values) => {
    const x = projects.find((p) => p.id === id);
    assert.equal(x.steps.length, values.length, id);
    for (const [i, v] of values.entries())
      assert.ok(Math.abs(v - x.steps[i][1]) < 1e-8, id + " step " + i);
  };
  const m = 100000,
    du = 30 / m;
  let mass = 0,
    mean = 0;
  for (let i = 0; i < m; i++) {
    const u = (i + 0.5) * du;
    mass += Math.exp(-u) * du;
    mean += 2 * u * Math.exp(-u) * du;
  }
  check("washout", [
    1 / 0.5,
    mass,
    -60 * Math.exp(-30),
    mean,
    100 * Math.exp(-Math.log(4)),
  ]);
  const rate = (t) => (t < 3 ? t + 2 : (t - 3) ** 2 + 5);
  const volume = (a) => (rate(a) + 4 * rate(a + 1.5) + rate(a + 3)) / 2;
  const slope = (rate(4.01) - rate(3.99)) / 0.02;
  check("meter", [
    rate(2),
    rate(3),
    slope,
    rate(4) + 0.5 * slope,
    volume(0) + volume(3),
    [4, 5, 6].reduce((s, t) => s + rate(t), 0) - volume(3),
  ]);
  const times = [-2, 2].map((t) => (t + 6) / 2),
    w = times[1] - times[0];
  let tail = 0,
    count = 0;
  for (let i = 50; i >= 0; i--) {
    tail += w * 0.5 ** (2 * i);
    if (tail >= 0.05) {
      count = i + 1;
      break;
    }
  }
  check("echo", [(times[0] + times[1]) / 2, w, 1 / w, 0.5 ** 2, count]);
  const a = 12,
    b = 4,
    t = Math.log(2),
    f = (x, y) => Math.exp(-2 * t) * (x * Math.cosh(t) + y * Math.sinh(t));
  check("thermal", [
    b - 2 * a,
    -2 * 1 - 1,
    (a + b) / 2,
    f(a, b),
    f(a, b) + f(b, a),
  ]);
  const se = Math.sqrt((36 * 6 ** 2) / 36 ** 2);
  check("audit", [se, (22.5 - 20) / se, 22.5 - se * 1.96, (6 / (se / 2)) ** 2]);
  const log = [1, 2, 3, 4, 5, 6],
    score = (arr) => arr.reduce((s, i) => s + (i <= 3 ? i : -1), 0);
  const cost = log.flatMap((i) => log.slice(0, i)).length;
  check("queuecheck", [
    score(log),
    log.slice(2).reverse().at(-1),
    score(log.slice(0, 2)),
    cost,
    cost - log.length,
  ]);
  const heap = [4, 6, 7, 9],
    head = log.slice(2)[0];
  heap.push(head);
  let index = heap.length - 1,
    swaps = 0;
  while (index) {
    let p = Math.floor((index - 1) / 2);
    if (heap[p] <= heap[index]) break;
    [heap[index], heap[p]] = [heap[p], heap[index]];
    index = p;
    swaps++;
  }
  const edges = ["SA", "SB", "A1", "A2", "A3", "B1", "B2", "B3"];
  check("dispatch", [
    head,
    swaps,
    edges.length,
    new Set(edges.slice(1, 5).map((x) => x[1])).size,
    new Set(edges.join("")).size,
  ]);
  const node = (r) => 6 / (1 / 3 + 1 / 6 + 1 / r),
    open = node(Infinity),
    rt = open / 6,
    v = node(rt);
  check("loadline", [open, rt, v, (18 - v) / 3, v / rt, (v * v) / rt]);
  const R = 8,
    L = 1,
    C = 1 / 25,
    alpha = R / (2 * L),
    omega = 1 / Math.sqrt(L * C);
  check("ring", [
    12 / L,
    alpha,
    Math.sqrt(omega ** 2 - alpha ** 2),
    omega,
    12 / Math.hypot(R, omega * L - 1 / (omega * C)),
  ]);
  for (let n = 1; n <= 9; n++) {
    const all = Array.from({ length: 100 }, (_, k) => [
      k % 10,
      Math.floor(k / 10),
    ]);
    const pair = ([i, j]) => i < n && j < n;
    const distinct = all.filter(([i, j]) => i !== j);
    const net = (arr) =>
      arr.reduce((s, v) => s + (pair(v) ? 16 : -2), 0) / arr.length;
    if (n === 5)
      check("inspect", [
        distinct.filter(pair).length,
        net(distinct),
        all.filter(pair).length,
        net(all) - net(distinct),
      ]);
    const rows = S.explore.draws.model(n, 1).rows;
    assert.equal(
      rows[2],
      `Fault pairs · ${distinct.filter(pair).length} of 90`,
    );
    assert.equal(rows[3], `Expected net · ${net(distinct)} credits`);
    assert.equal(rows[4], `With replacement · ${net(all)} credits`);
  }
});
test("Each new path has connected practice, unique checks and meaningful prior links", () => {
  const { variants, checks, paths, prerequisites } = S.teaching;
  for (const [id, [q, a, h]] of Object.entries(variants)) {
    assert.notEqual(q, checks[id][0]);
    assert.ok(Number.isInteger(a) && h.length > 10 && prerequisites(id).length);
    assert.ok(
      paths.some((path) => path.ids.includes(id)),
      id,
    );
  }
  for (const path of paths.slice(8)) {
    assert.ok(
      projects.some(
        (p) => p.lessons.filter((id) => path.ids.includes(id)).length >= 2,
      ),
      path.name,
    );
    for (const id of path.ids)
      assert.ok(
        S.training.find(S.library.modules.find((m) => m.id === id).skills[0]),
      );
  }
});
