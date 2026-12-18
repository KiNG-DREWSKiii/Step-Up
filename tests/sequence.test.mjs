import test from "node:test";
import assert from "node:assert/strict";
import { problems } from "./data.mjs";

test("estimation and training from the raw observations", () => {
  const xs = [1, 2, 6],
    n = xs.length;
  const mean = xs.reduce((a, b) => a + b) / n;
  const sumSquares = xs.reduce((s, x) => s + x * x, 0);
  const check = (id, answers) =>
    assert.deepEqual(
      problems.find((b) => b.id === id).steps.map((s) => s.a),
      answers,
    );
  check(151, [mean + " °C", "μ", n + "σ²", "σ²/" + n, String(2 ** 2 * n)]);
  check(152, [
    "[(w−1)²+(w−2)²+(w−6)²]/3",
    `w²−${2 * mean}w+${sumSquares}/3`,
    `(w−${mean})²+${sumSquares - n * mean ** 2}/3`,
    "w=" + mean,
    String((5 - mean) ** 2),
  ]);
});
test("error dynamics, strict tolerance and heat half-life", () => {
  const step = (w, h) => w - h * 2 * (w - 3);
  const first = step(0, 0.75),
    second = step(first, 0.75);
  let N = 0,
    w = 0;
  while (Math.abs(w - 3) >= 0.01) {
    w = step(w, 0.75);
    N++;
  }
  const solutions = [
    [
      "2(w−3)",
      "w₁=" + first,
      "eₙ₊₁=(1−2η)eₙ",
      "Signs alternate and magnitudes halve",
      "0<η<1",
    ],
    [
      "3/2ⁿ",
      "2ⁿ>3/ε",
      "max(0, ⌊log₂(3/ε)⌋+1)",
      "2ⁿ≥2ᴺ, so 3/2ⁿ≤3/2ᴺ",
      String(N),
    ],
    [
      "3−3e^(−2t)",
      "Tₙ₊₁=Tₙ−2h(Tₙ−3)",
      "1−2h",
      first + " then " + second,
      "0<h≤0.5",
    ],
    [
      "3+A(t) sin(2x)",
      "−4A(t) sin(2x)",
      "A′=−2A",
      "A(t)=−3e^(−2t)",
      "t=ln(2)/2",
    ],
  ];
  solutions.forEach((a, i) =>
    assert.deepEqual(
      problems.find((b) => b.id === 153 + i).steps.map((s) => s.a),
      a,
    ),
  );
  for (let k = 0; k <= 110; k++) {
    const h = k / 100;
    assert.equal(Math.abs(step(0, h) - 3) < 3, h > 0 && h < 1);
    assert.equal(step(0, h) > 3, h > 0.5);
  }
  assert.equal(3 * Math.exp((-0.5 * 2 ** 2 * Math.log(2)) / 2), 1.5);
});
