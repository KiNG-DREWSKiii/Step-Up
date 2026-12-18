import { test } from "node:test";
import assert from "node:assert/strict";
import { problems } from "./data.mjs";

// Independent answer key. Extract parameters from the statement, never from
// the accepted choices. Match intermediate transformations as well as results.
function derive({ id, problem: p }) {
  const nums = p.match(/\d+/g)?.map(Number) ?? [];
  const [k, j, l] = nums;
  const exp = "e^(" + k + "x)";
  if (id <= 79 && id !== 14) {
    switch (id < 14 ? id - 1 : (id - 15) % 13) {
      case 0:
        return [
          "u=x, dv=" + exp + " dx",
          exp + "/" + k,
          "x " + exp + "/" + k + " − ∫" + exp + "/" + k + " dx",
          "x " + exp + "/" + k + " − " + exp + "/" + k ** 2 + " + C",
        ];
      case 1:
        return [
          `x²${exp}/${k} − (2/${k})∫x${exp}dx`,
          `x${exp}/${k} − ${exp}/${k ** 2}`,
          `${exp}(x²/${k} − 2x/${k ** 2} + 2/${k ** 3}) + C`,
        ];
      case 2:
        return [
          `A/x + B/(x+${j})`,
          `1=A(x+${j})+Bx`,
          `A=1/${j}, B=−1/${j}`,
          `(ln|x|−ln|x+${j}|)/${j}+C`,
        ];
      case 3:
        assert.equal(k, 2 * j);
        return [`u=${j}x²+1`, `du=${2 * j}x dx`, "∫u³ du", `(${j}x²+1)^4/4+C`];
      case 4:
        return [
          `dy/y=${k} dx`,
          `ln|y|=${k}x+C`,
          `y=${l}${exp}`,
          `y′=${l * k}${exp}`,
        ];
      case 5:
        assert.equal(j, k);
        return [
          "μ=" + exp,
          `(${exp}y)′=${j}${exp}`,
          exp + "y=" + exp + "+C",
          `y=1+${nums[3] - 1}e^(−${k}x)`,
        ];
      case 6:
        return [
          `τ=${k * j} ms`,
          `v=${l}(1−e^(−t/${k * j}))`,
          `v=${l}(1−e⁻¹) V`,
        ];
      case 7: {
        const v2 = (2 * j * l) / k;
        return [
          j / k + " m/s²",
          j * l + " J",
          "v²=" + v2,
          Math.sqrt(v2) + " m/s",
        ];
      }
      case 8:
        assert.equal(l, 0);
        return [`(${k}−λ)(${nums[3]}−λ)`, k + ", " + nums[3], "[1,0]ᵀ"];
      case 9: {
        assert.equal(k, j);
        assert.equal(j, l);
        const phase = (-Math.atan2(l, j) * 180) / Math.PI;
        return [
          "H(jω)=1/(1+j)",
          "1/√" + (1 + (l / j) ** 2),
          "−" + -phase + "°",
          `cos(${l}t−${-(nums[3] + phase)}°)/√2`,
        ];
      }
      case 10: {
        let target = nums.pop(),
          a = 0,
          b = nums.length - 1,
          trace = [];
        while (a <= b) {
          const mid = Math.floor((a + b) / 2);
          trace.push(String(mid));
          if (nums[mid] === target) return trace;
          if (nums[mid] < target) a = mid + 1;
          else b = mid - 1;
          trace.push(`[${a},${b}]`);
        }
        throw Error("target missing");
      }
      case 11: {
        const tp = (j * k) / 10,
          fp = (l * (100 - k)) / 10;
        return [
          `0.90×${k}/100`,
          `0.90×${k}/100+0.10×${100 - k}/100`,
          tp + "/" + (tp + fp),
        ];
      }
      case 12: {
        const i = (nums[3] * l) / 1000,
          v = k - i * j;
        assert.ok(v > 0.2);
        return [i + " mA", v + " V", "Active"];
      }
    }
  }
  if (id >= 95) {
    switch ((id - 95) % 14) {
      case 0:
        return [
          "Product rule",
          `${k}cos(${k}x)`,
          `2x sin(${k}x)+${k}x² cos(${k}x)`,
        ];
      case 1:
        return [
          "−2x+" + k,
          "x=" + k / 2,
          "Maximum, f″=−2",
          String(j + k ** 2 / 4),
        ];
      case 2:
        return [
          2 * k + "xy",
          k + "x²+z²",
          "2yz",
          `(${2 * k * j * l},${k * j * j + nums[3] ** 2},${2 * l * nums[3]})`,
        ];
      case 3:
        return [
          `(v−${k})/${j}+v/${l}=0`,
          `${l / j}(v−${k})+v=0`,
          (k * l) / (j + l) + " V",
        ];
      case 4:
        return [
          "P=√3 VLL IL PF",
          `√3×${k}×${j}×0.8`,
          ((Math.sqrt(3) * k * j * 0.8) / 1000).toFixed(2) + " kW",
        ];
      case 5:
        return [
          "Vout=D Vin",
          (k * j) / l + " V",
          (k * j) / (l * nums[3]) + " A",
        ];
      case 6:
        return [
          "P/F",
          `P=${k}/1.1³`,
          "$" + (k / (1 + l / 100) ** j).toFixed(2),
        ];
      case 7: {
        const stress = (k * 1000) / j,
          strain = stress / 200000;
        return [stress + " MPa", String(strain), strain * l + " mm"];
      }
      case 8: {
        const amplitudes = Array.from({ length: l }, (_, i) =>
          Array.from({ length: l }, (_, n) =>
            Math.cos((2 * Math.PI * (j - i) * n) / l),
          ).reduce((a, b) => a + b),
        );
        return [
          "exp(−j2πkn/8)",
          String(amplitudes.indexOf(l)),
          String(Math.max(...amplitudes)),
        ];
      }
      case 9: {
        const [a, b] = p.match(/[01]{4}/g).map((x) => parseInt(x, 2));
        return [
          a + "+" + b,
          String(a + b),
          ((a + b) % 16).toString(2).padStart(4, "0"),
        ];
      }
      case 10: {
        const stack = [k, j],
          pop = stack.pop();
        stack.push(l);
        return [pop, stack.at(-1), stack.length].map(String);
      }
      case 11:
        return [`0.25×${k}−0.75×4`, "$" + (0.25 * k - 0.75 * nums[3])];
      case 12:
        return [
          "Q̇=kAΔT/L",
          l + "×2×20/0.2",
          (l * nums[3] * (nums[4] - nums[5])) / 0.2 + " W",
        ];
      case 13:
        return ["v=√(GM/r)", "1/√" + k];
    }
  }
  // Fixed examples. See the accompanying derivations in VERIFY.md.
  return {
    14: ["A+AB(1+C)", "A+AB", "A"],
    80: ["x−1+2/(x+1)", "x²/2−x+2ln|x+1|+C"],
    81: ["∫(1−cos²x)cos²x sin x dx", "−∫(u²−u⁴)du", "−cos³x/3+cos⁵x/5+C"],
    82: [
      "I=eˣcos x+∫eˣsin x dx",
      "∫eˣsin x dx=eˣsin x−I",
      "I=eˣ(cos x+sin x)/2+C",
    ],
    83: ["Limit=|x|", "R=1", "x=−1 converges, x=1 diverges", "[−1,1)"],
    84: ["r²−4r+4=0", "(C₁+C₂x)e^(2x)", "C₁=1, C₂=−2", "(1−2x)e^(2x)"],
    85: ["0≤t≤4", "y(t)=t for 0≤t≤2", "y(t)=4−t for 2≤t≤4"],
    86: ["6B−12×2=0", "B=" + (12 * 2) / 6 + " kN", "A=" + (12 - 4) + " kN"],
    87: ["A₁v₁=A₂v₂", (8 * 2) / 2 + " m/s"],
    88: ["ΔU=Q−W", 500 - 180 + " J"],
    89: ["H₂:1.5 mol, O₂:2 mol", "H₂", 2 * Math.min(3 / 2, 2) + " mol"],
    90: ["1,3,K", "K>0"],
    91: ["A²∫₀ᴸ sin²(πx/L)dx=1", "L/2", "√(2/L)"],
    92: ["Sphere centered at charge", "E·4πr²=Q/ε₀", "|Q|/(4πε₀r²)"],
    93: ["4*f(3)", "4*3*2*1", String(4 * 3 * 2 * 1)],
    94: ["Θ(log n)", "Θ(n log n)"],
  }[id];
}
test("V3 solution sequences", () => {
  const originals = problems.filter((b) => b.id <= 150);
  assert.equal(originals.length, 150);
  for (const b of originals)
    assert.deepEqual(
      b.steps.map((s) => s.a),
      derive(b),
      "problem " + b.id,
    );
});
