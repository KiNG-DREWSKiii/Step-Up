// Local review only. Exclude this utility and answer keys from the static artifact.
import S from "./load.mjs";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const [lesson, skill, seedText = "0", mode] = process.argv.slice(2);
const m = S.library.modules.find((m) => m.id === lesson);
const seed = Number(seedText);
if (
  !m ||
  !m.skills.includes(skill) ||
  !Number.isInteger(seed) ||
  seed < 0 ||
  seed >= 25 ||
  !["--key", undefined].includes(mode)
)
  throw Error(
    "Use node tests/practice/reviewer.mjs LESSON LINKED_SKILL SEED [--key]. See INVENTORY.md.",
  );
const show = mode === "--key";
const e = S.practice.generate(skill, seed);
const lessonRecord = JSON.parse(readFileSync("lesson-verification.json"))[
  lesson
];
const problemRecord = JSON.parse(readFileSync("verification.json"))[skill];
const lab = S.explore[lesson];
const release = execFileSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
const review = {
  release,
  lesson,
  lessonVersion: lessonRecord.sha256,
  skill,
  problemVersion: problemRecord.version,
  seed,
  prompt: e.problem,
  level: e.template.level,
  lessonURL:
    "https://king-drewskiii.github.io/Step-Up/phase-15/#/study/" + lesson,
  practiceURL: `https://king-drewskiii.github.io/Step-Up/phase-15/#/problem/${skill}/${seed}/Independent%20Practice`,
  ...(show
    ? {
        lessonContent: m,
        later: S.teaching.later[lesson],
        plans: S.independence.plans[skill],
        perspectives: S.perspectives.filter((v) => v.lessons.includes(lesson)),
        contexts: S.contexts.filter((c) => c.lesson === lesson),
        annotations: S.reasoning.annotations[lesson],
        proofTask: S.reasoning.proofs.find((t) => t.lesson === lesson),
        relatedOnly: S.teaching.relatedOnly.has(lesson),
        prerequisites: S.teaching.prerequisites(lesson),
        forms: [S.teaching.checks[lesson], S.teaching.variants[lesson]].filter(
          Boolean,
        ),
        routes: e.paths.map((path, i) => ({
          method: e.methods[i],
          steps: path.map((s) => [
            s.q,
            s.answer + (s.constant ? "+C" : ""),
            s.unit,
            s.why,
          ]),
        })),
        experiment:
          lab &&
          [lab.min, lab.start, lab.max].map((n) => [
            n,
            [0, 0.5, 1].map((t) => lab.model(n, t).readout),
          ]),
      }
    : {}),
};
console.log(JSON.stringify(review, null, 2));
