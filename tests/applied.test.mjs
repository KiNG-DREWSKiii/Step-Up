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
