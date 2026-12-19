import app from "./load.mjs";
import { problems } from "../data.mjs";
const { templates, levels, generate } = app.practice;
const counts = (rows) => [
  new Set(rows.map((t) => t.course)).size,
  new Set(rows.map((t) => t.course + " / " + t.unit)).size,
];
console.log(
  "Phase 6 adds seven recognition decks, a daily selection and private assignments drawn from the existing bank. The two supervised forms contain three paired tasks each on integration, circuits and momentum. These six assessment prompts and the Home midpoint-sum demonstration are excluded from curriculum counts.\n",
);
const examples = templates.map((t) => generate(t.id, 0));
console.log("# Generated exercise inventory\n");
console.log(
  "Rebuild with `node tests/practice/inventory.mjs > INVENTORY.md` after running the validation suites. Each row has 25 seeds numbered 0–24. Routes and practice modes do not increase the exercise count.\n",
);
for (const [group, rows] of [
  ["Generated", templates],
  ["Library", problems],
  ["Combined", templates.concat(problems)],
]) {
  const [courses, units] = counts(rows);
  console.log(
    "- " +
      group +
      " coverage spans " +
      courses +
      " courses and " +
      units +
      " course-unit pairs.",
  );
}
console.log(
  "- " +
    templates.length +
    " structures yield " +
    templates.length * 25 +
    " generated prompts.",
);
console.log(
  "- " +
    examples.filter((e) => e.paths.length > 1).length +
    " structures have two routes. Across all seeds there are " +
    examples.reduce((n, e) => n + e.paths.flat().length, 0) * 25 +
    " worked moves counting both routes and excluding method selection.\n",
);
console.log(
  "- " +
    examples.filter((e) => e.template.model).length +
    " generated visuals, " +
    app.training.motifs.length +
    " cross-course tactics and " +
    app.training.sequences.length +
    " pilot paths. Ratings are starting estimates shared by all seeds of a structure.\n",
);
console.log("| Difficulty | Structures | Exercises |\n| --- | ---: | ---: |");
for (const level of levels) {
  const n = templates.filter((t) => t.level === level).length;
  console.log("| " + level + " | " + n + " | " + 25 * n + " |");
}
console.log(
  "\n| Course | Unit | Skill | Level | Prerequisite | Model | Routes | Item rating | Tactics | Reference key |\n| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- |",
);
for (const e of examples) {
  const t = e.template;
  console.log(
    "| " +
      [
        t.course,
        t.unit,
        t.topic,
        t.level,
        t.prerequisite,
        t.model || "—",
        e.paths.length,
        app.ratings.difficulty(e),
        app.training
          .tags(t)
          .map((m) => m.name)
          .join(", "),
        "`" + e.id + "`",
      ].join(" | ") +
      " |",
  );
}

console.log("\n## Phase 8 unranked capstones\n");
console.log(
  "The original totals above exclude the following eight structures. Each has 25 seeds and two routes. The full generated bank now contains 127 structures and 3,175 seeded prompts. Checks sample the original bank.\n",
);
console.log(
  "| Course | Unit | Challenge | Skill IDs | ID |\n| --- | --- | --- | --- | --- |",
);
for (const t of app.capstones)
  console.log(
    "| " +
      [t.course, t.unit, t.topic, t.skills.join(", "), t.id].join(" | ") +
      " |",
  );

console.log("\n## Phase 9 review coverage\n");
console.log(
  "No problems added. The [version ledger](verification.json) covers all 127 generated structures. All 25 variants per structure have reference checks. Separate question-only solvers cover substitution, forcing, eigendirection, harmonics, node, flux, collision, routing and all eight capstones. Each result has a separate hint review status. See [verification scope](VERIFY.md#phase-9).",
);

console.log("\n## Phase 11 instructional coverage\n");
console.log(
  "Each lesson has a separate worked example and a [reference calculation](lesson-verification.json). A link means that the lesson teaches a relevant technique. It does not certify complete instruction for the entire unit. Instructor review is pending for every lesson.\n",
);
const taught = new Set(app.library.modules.flatMap((m) => m.skills));
console.log(
  "| Course | Linked structures including capstones | Skills without lessons |\n| --- | ---: | --- |",
);
for (const course of new Set(app.academic.all.map((t) => t.course))) {
  const pool = app.academic.all.filter((t) => t.course === course);
  const missing = pool.filter((t) => !taught.has(t.id));
  console.log(
    "| " +
      [
        course,
        pool.length - missing.length + " / " + pool.length,
        missing.map((t) => t.id).join(", ") || "—",
      ].join(" | ") +
      " |",
  );
}
console.log(
  "\n| Lesson | Version | Practice links in order |\n| --- | --- | --- |",
);
for (const m of app.library.modules)
  console.log(
    "| [" +
      m.title +
      "](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/" +
      m.id +
      ") | " +
      m.version +
      " | " +
      m.skills.join(", ") +
      " |",
  );
console.log(
  "\nAll lessons have a separate whole-number check. Interactive labs are listed by unit below. Selected fixed exercise types also link to lessons through the mapping in src/ui/concepts.js. Fixed-only units have no guaranteed instructional coverage.\n",
);
console.log("## Phase 11 question-only verification\n");
const { readFileSync } = await import("node:fs");
const records = Object.entries(
  JSON.parse(readFileSync(new URL("../../verification.json", import.meta.url))),
);
for (const method of new Set(records.map(([, r]) => r.math))) {
  const ids = records.filter(([, r]) => r.math === method).map(([id]) => id);
  console.log(
    "**" + method + "** (" + ids.length + ") — " + ids.join(", ") + ".",
  );
}

const { courses, paths } = app.curriculum;
const { modules } = app.library;
const matrix = [];
for (const [course, units] of Object.entries(courses))
  for (const unit of units) {
    const inUnit = (x) => x.course === course && x.unit === unit;
    const generated = app.academic.all.filter(inUnit),
      fixed = problems.filter(inUnit);
    const lessons = modules.filter(
      (m) =>
        generated.some((x) => m.skills.includes(x.id)) ||
        app.teaching.forUnit(course, unit).includes(m),
    );
    const labs = lessons.filter((m) => app.explore[m.id]);
    const blind = generated.filter((t) =>
      records.find(([id]) => id === t.id)[1].math.startsWith("printed"),
    ).length;
    const visual = generated.some((t) => t.model) || fixed.some((t) => t.model);
    matrix.push({
      course,
      unit,
      generated,
      fixed,
      lessons,
      labs,
      blind,
      visual,
    });
  }
const summary = (rows) => [
  rows.length,
  rows.filter((r) => r.lessons.length).length,
  rows.filter((r) => r.labs.length).length,
  rows.filter((r) => r.fixed.length || r.generated.length).length,
  rows.filter((r) => r.generated.length).length,
];
const [mapped, learn, labs, play, challenge] = summary(matrix);
console.log("\n## Phase 11 audit by discipline and unit\n");
console.log(
  `${Object.keys(paths).length} disciplines share ${Object.keys(courses).length} courses and ${mapped} units. ${learn} units link to lessons with guided examples, ${labs} to a lesson lab, ${play} to at least one fixed or generated exercise and ${challenge} to independent generated practice. ${mapped - play} have no bank exercises. ${taught.size} generated structures have concept links. A unit may link to more than one technique.\n`,
);
console.log(
  "Each course counts once per discipline even when several specializations share it. Totals overlap across disciplines. Blank coverage is represented by zero or a dash. Human pedagogical review is pending throughout.\n",
);
console.log(
  "| Discipline | Courses | Mapped units | Learn + example | Lab | Practice | Independent |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
);
for (const [discipline, branches] of Object.entries(paths)) {
  const names = new Set(Object.values(branches).flat());
  console.log(
    "| " +
      [
        discipline,
        names.size,
        ...summary(matrix.filter((r) => names.has(r.course))),
      ].join(" | ") +
      " |",
  );
}
console.log(
  "\nThe unit ledger shows linked lessons and worked examples, numbers of fixed exercises and generated challenge structures, and available visual resources. A lab is a parameterized diagram or execution trace. Model indicates a bank visualization. Example references are in the lesson ledger. Math lists the count of question-only solvers over generated structures, all of which also have reference checks. Fixed exercises have separate regression and symbolic checks. A lesson-only unit may link to practice in another unit. A comprehension check never counts as a bank exercise.\n",
);
console.log(
  "| Course | Mapped unit | Lessons + examples | Fixed | Independent | Visuals | Math | Pedagogy |\n| --- | --- | --- | ---: | ---: | --- | --- | --- |",
);
for (const r of matrix) {
  console.log(
    "| " +
      [
        r.course,
        r.unit,
        r.lessons.map((m) => m.id).join(", ") || "—",
        r.fixed.length,
        r.generated.length,
        [r.labs.length && r.labs.length + " lab(s)", r.visual && "Model"]
          .filter(Boolean)
          .join(", ") || "—",
        r.generated.length
          ? r.blind + "/" + r.generated.length
          : r.fixed.length
            ? "Fixed"
            : r.lessons.length
              ? "Example"
              : "—",
        r.lessons.length || r.fixed.length || r.generated.length
          ? "Pending"
          : "—",
      ].join(" | ") +
      " |",
  );
}
