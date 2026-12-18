import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { curriculum, problems, math } from "./data.mjs";
test("V3 curriculum, problem identities and progress keys stay compatible", () => {
  const digest = (x) =>
    createHash("sha256").update(JSON.stringify(x)).digest("hex");
  assert.equal(
    digest(curriculum),
    "3907342626df5e0ec919dd0e7881008229b5c96ad50a5e4537462dd12bef3756",
  );
  assert.equal(
    digest(
      problems
        .filter((b) => b.id <= 150)
        .map((b) => [
          b.id,
          b.course,
          b.unit,
          b.type,
          b.level,
          b.model,
          b.steps.length,
        ]),
    ),
    "ddfd47700e811a750320dc803fcdd5db9f4314d68c94019eb25172faecf4ad1a",
  );
});
test("every path and exercise is mapped and every choice is distinct", () => {
  const { paths, courses } = curriculum;
  for (const major of Object.values(paths))
    for (const course of Object.values(major).flat())
      assert.ok(courses[course], course);
  const ids = new Set();
  for (const b of problems) {
    assert.ok(
      Number.isSafeInteger(b.id) && b.id > 0 && !ids.has(b.id),
      String(b.id),
    );
    ids.add(b.id);
    assert.ok(courses[b.course]?.includes(b.unit), b.course + " / " + b.unit);
    assert.ok(["Exam", "Standard", "Foundation"].includes(b.level));
    assert.ok(b.problem && b.tip && b.type && b.steps.length);
    for (const step of b.steps) {
      const choices = [step.a, ...step.wrong];
      assert.ok(step.q && step.why && choices.every((x) => x.trim()));
      assert.equal(
        new Set(choices.map((x) => x.replaceAll(" ", "").replaceAll("−", "-")))
          .size,
        3,
      );
      assert.deepEqual(
        math.shuffle(choices).filter((c) => math.isCorrect(step, c)),
        [step.a],
      );
    }
  }
});
