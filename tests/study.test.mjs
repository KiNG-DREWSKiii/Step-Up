import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
const { round, decks, forms, measures } = S.study;
test("Every Rush deck progresses and offers exactly one valid transformation", () => {
  assert.equal(Object.keys(decks).length, 7);
  for (const name of Object.keys(decks)) {
    for (const random of [() => 0, () => 0.999]) {
      const list = round(name, random);
      assert.equal(
        new Set(list.map((x) => x.ex.id + "/" + x.ex.seed)).size,
        10,
      );
      let rank = -1;
      for (const { ex, options } of list) {
        const next = S.practice.levels.indexOf(ex.template.level);
        assert.ok(next >= rank);
        rank = next;
        assert.equal(options.filter((x) => ex.methods.includes(x)).length, 1);
      }
    }
  }
});
test("Check both forms by polynomial expansion, source current and momentum", () => {
  const values = [
    [2 / 6 + 8 / 4 + 8 / 2, (9 / 6) * 4, 6 / (1 + 4 / 2)],
    [2 * (16 / 2 - 8 / 4 + 1 / 6), 12 - 6 * (12 / 8), 12 / (1 + 3 / 1)],
  ];
  forms.forEach((form, i) =>
    form.forEach((item, j) =>
      assert.equal(S.answers.grade(values[i][j], item), "correct"),
    ),
  );
});
test("First decisions, recognition and delayed solves have separate denominators", () => {
  const row = {
    time: 0,
    seed: 0,
    finishedAt: 0,
    id: "parts",
    mode: "Independent Practice",
    moves: 3,
    correct: 3,
    methods: 1,
    recognized: 1,
    hints: 0,
    done: true,
    unassisted: true,
  };
  const result = Object.values(
    measures([
      row,
      {
        ...row,
        seed: 1,
        time: 86400000,
        correct: 2,
        hints: 1,
        unassisted: false,
      },
      { ...row, time: 3, id: "dot", done: false },
    ]),
  );
  assert.equal(
    JSON.stringify(result),
    JSON.stringify([
      [8, 9],
      [1, 9],
      [3, 3],
      [1, 3],
      [0, 1],
      [2, 3],
    ]),
  );
});
test("Discrete orthogonality and energy balance across all signal and impact seeds", () => {
  for (let i = 0; i < 25; i++) {
    const a = 2 + (i % 5),
      b = 7 + Math.floor(i / 5);
    const energy =
      Array.from({ length: 16 }, (_, k) => (k * Math.PI) / 8).reduce(
        (sum, t) => sum + (a * Math.cos(t) + b * Math.sin(2 * t)) ** 2,
        0,
      ) / 16;
    const x = +S.practice.generate("impact", i).paths[0].at(-1).answer;
    assert.ok(
      Math.abs(
        energy - S.practice.generate("harmonics", i).paths[0].at(-1).answer,
      ) < 1e-10,
    );
    assert.ok(Math.abs((a + 1) * x * x - (a * b) ** 2 / (a + 1)) < 1e-10);
  }
});
test("Delayed recall requires a distinct seed and a full day since the latest finish", () => {
  const first = {
    id: "parts",
    mode: "Independent Practice",
    time: 0,
    finishedAt: 5000,
    done: true,
    seed: 24,
  };
  const day = 86400000;
  const { followUps } = S.study;
  const next = {
    ...first,
    time: day + 5000,
    seed: 0,
    done: false,
    finishedAt: undefined,
  };
  assert.equal(followUps([first], day).ready.length, 0);
  assert.equal(followUps([first], next.time).ready.length, 1);
  assert.equal(followUps([first, next]).delayed.length, 1);
  for (const bad of [
    { time: next.time - 1 },
    { seed: 24 },
    { id: "ohm" },
    { mode: "Guided Practice" },
  ])
    assert.equal(followUps([first, { ...next, ...bad }]).delayed.length, 0);
  for (const finishedAt of [undefined, null, day]) {
    const recent = { ...first, time: 1000, finishedAt };
    assert.equal(followUps([first, recent, next]).delayed.length, 0);
  }
});
