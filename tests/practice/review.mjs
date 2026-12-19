import S from "./load.mjs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const blind = new Set(
  "remainder stride indexing recursive knapsack fifo tree probing signed pipeline cache logit backprop fscore greedy amortized binomial gradient conjugate expectation interference chain tangent rectangles ordered draws waiting lens taylor elimination area overlap alias propagation torque inversions prefix stokes shift singular parts fractions division half-angle trig-sub tail basis projection ohm trajectory repeated cyclic substitution forcing eigendirection harmonics node flux collision routing".split(
    " ",
  ),
);
for (const t of S.capstones) blind.add(t.id);
const ledger = "verification.json";
const records = {};
for (const t of S.academic.all) {
  const items = Array.from({ length: 25 }, (_, i) =>
    S.practice.generate(t.id, i),
  );
  const refs = blind.has(t.id)
    ? JSON.parse(
        execFileSync("python", [
          "tests/practice/blind.py",
          JSON.stringify(items.map((x) => x.problem)),
        ]),
      )
    : null;
  const hash = createHash("sha256");
  for (const ex of items) {
    if (t.id === "summit-mix" && ex.seed === 4)
      assert.match(ex.paths[0][0].why, /persists/);
    const hints = S.coaching.layers(ex);
    assert.equal(new Set(hints).size, 4, t.id);
    assert(
      hints.every((x) => x && !/\bNaN\b|^undefined$/.test(x)),
      t.id,
    );
    assert(!ex.methods.some((m) => hints[0].includes(m)), t.id);
    hash.update(
      JSON.stringify([
        ex.problem,
        ex.rule,
        ex.methods,
        ex.trap,
        ex.paths,
        hints,
      ]),
    );
    if (refs) assert.equal(ex.paths.length, refs[ex.seed][0].length);
    for (const [r, path] of ex.paths.entries()) {
      const ref = refs?.[ex.seed][0][r];
      if (ref) {
        assert.equal(path.length, ref.length, t.id);
        assert.equal(path.at(-1).unit, refs[ex.seed][1]);
      }
      for (const [i, s] of path.entries()) {
        const matches = ref
          ? s.options.filter(
              (v) =>
                Math.abs(Number(v) - ref[i]) <
                1e-9 * Math.max(1, Math.abs(ref[i])),
            )
          : s.options.filter((v) => S.answers.match(v, s));
        assert.equal(matches.length, 1, t.id);
        assert.equal(matches[0], s.options[0], t.id);
        const layers = [1, 2, 3, 4].map((hint) =>
          S.coaching.hint({ ex, hint, index: i, step: s, route: r }),
        );
        assert.equal(new Set(layers).size, 4, t.id);
        hash.update(JSON.stringify(layers));
      }
    }
  }
  records[t.id] = {
    version: hash.digest("hex"),
    seeds: 25,
    routes: items[0].paths.length,
    math: refs
      ? "printed prompt + reference grid"
      : t.skills
        ? "physical/numerical capstone grid"
        : "reference grid",
    choices: "pass",
    hints: "structure passed, human review pending",
  };
}
if (process.argv.includes("--record"))
  writeFileSync(ledger, JSON.stringify(records, null, 2) + "\n");
else
  assert.deepEqual(
    records,
    JSON.parse(readFileSync(ledger)),
    "Quarantined build: content changed. Review before regenerating ledger.",
  );
console.log(
  Object.keys(records).length,
  "versions checked,",
  blind.size * 25,
  "printed prompts independently solved",
);
