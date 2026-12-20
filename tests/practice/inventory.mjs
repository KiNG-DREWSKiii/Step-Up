import { coverage } from "./coverage.mjs";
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
  "The original totals above exclude the following eight structures. Each has 25 seeds and two routes. The full generated bank now contains 171 structures and 4,275 seeded prompts. Every generated variant has a question-only reference.\n",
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
  "Phase 9 began independent printed-prompt verification. The current [version ledger](verification.json) covers every structure, including capstones. Each result has a separate hint review status. See [verification scope](VERIFY.md#phase-9).",
);

console.log("\n## Phase 15 instructional coverage\n");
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
      "](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/" +
      m.id +
      ") | " +
      m.version +
      " | " +
      m.skills.join(", ") +
      (app.teaching.relatedOnly.has(m.id) ? " (related only)" : "") +
      " |",
  );
console.log(
  "\nAll lessons have a separate integer check. Interactive labs are listed by unit below. Selected fixed exercise types also link to lessons through the mapping in src/ui/concepts.js. Fixed-only units have no guaranteed instructional coverage.\n",
);
console.log("## Independent reasoning opportunities\n");
console.log(
  `${app.library.modules.length} lessons have immediate checks. ${Object.keys(app.teaching.variants).length} include an alternate form. ${Object.keys(app.teaching.later).length} also reserve a fresh question for later. The final group uses fixed prompts and related exercises. These additions cannot qualify an entire unit as comprehensive.\n`,
);
console.log(
  "| Skill | Plans | Existing tactic families |\n| --- | ---: | --- |",
);
for (const [id, routes] of Object.entries(app.independence.plans))
  console.log(
    `| ${id} | ${routes.length} | ${app.training
      .tags(app.training.find(id))
      .map((t) => t.name)
      .join(", ")} |`,
  );
console.log(
  "\n| Another perspective | Rule slides | Solution reviews |\n| --- | --- | --- |",
);
for (const v of app.perspectives)
  console.log(
    `| ${v.title} | ${v.lessons.join(", ")} | ${v.skills.join(", ")} |`,
  );
console.log(
  "\n| Additional context | Design | Related lesson |\n| --- | --- | --- |",
);
for (const v of app.contexts)
  console.log(`| ${v.name} | ${v.type} | ${v.lesson} |`);
console.log(
  "\nThe original five transfer tasks remain available. The eight new tasks require an entered result and offer a written explanation. Distance is an author judgment. Unfamiliarity is self-reported.\n",
);
console.log("## Phase 15 question-only verification\n");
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
console.log("\n## Phase 15 audit by discipline and unit\n");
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
const classified = matrix.map((r) => ({ ...r, ...coverage(r) }));
for (const status of ["Comprehensive", "Partial", "Mapped"])
  console.log(
    "- " +
      status +
      " · " +
      classified.filter((x) => x.status === status).length,
  );
const priorities = [
  [
    "Discrete Mathematics",
    "Sets, indexed products, implication and two proofs of parity",
    "Develop quantifier negation practice and proofs with nested induction.",
  ],
  [
    "Calculus I",
    "Rational sign charts, one-sided divergence, implicit slopes and constrained area",
    "Add graded interval notation, vertical tangencies and competing extrema.",
  ],
  [
    "Calculus II",
    "Mixed convergence arguments, ratio and root tests, endpoints, Taylor estimates, polar area and combined integration",
    "Add free selection and justification for unfamiliar series, parametric length and rigorous remainder comparisons.",
  ],
  [
    "Linear Algebra",
    "Inconsistency, rank loss, span, Gram–Schmidt, fitting and singular values",
    "Develop generated augmented-matrix tasks, rank thresholds and noisy least squares.",
  ],
  [
    "Differential Equations",
    "Potentials, resonance, Jordan chains, switched forcing, series and transform methods",
    "Add independently graded generalized eigenvectors, multi-switch models and interval analysis.",
  ],
  [
    "Probability",
    "Counting, waiting, joint laws and conditional density slices",
    "Add nonrectangular piecewise supports, conditioning on partitions and continuous covariance.",
  ],
  [
    "Statistics",
    "Sampling, paired and clustered designs, estimated variance, power, posterior updating and multiplicity",
    "Add nonnormal alternatives, unequal variances, posterior intervals and study design.",
  ],
  [
    "Programming I",
    "Conversion, scope, aliasing, mutation and recursion descent proofs",
    "Practice nested scopes, malformed inputs and branching recurrences.",
  ],
  [
    "Data Structures",
    "Queue links, tree invariants, deletion and probe chains",
    "Add empty queue repairs, rebalancing and resizing with collisions.",
  ],
  [
    "Algorithms",
    "FIFO tie breaking, shortest paths, greedy choice, recurrences and cost models",
    "Add graded exchange arguments, generated discovery orders and adversarial inputs.",
  ],
  [
    "Circuits I",
    "Dependent sources, loaded dividers and stored energy",
    "Add independent source constraints and switched networks with multiple storage elements.",
  ],
  [
    "Circuits II",
    "Complex power, port signs and bandwidth",
    "Add measured resonance fits, matching and nonideal loads.",
  ],
  [
    "Signals and Systems",
    "Moving convolution windows, two-sided inversion, support and reconstruction",
    "Add independently graded moving boundaries, repeated poles and filter design.",
  ],
  [
    "Control Systems",
    "Pole motion, margins, controllability, state models and sampled PID",
    "Add gain crossover ambiguity, observability and saturation studies.",
  ],
];
console.log(`
### Foundational courses

Introductory algebra and trigonometry have no separate survey IDs in the map. Study balance, ratios, powers, affine functions, domains, logs, the unit circle, identities and complex numbers via the linked paths. Practice uses the original course IDs. The optional Mathematical foundations path adds notation, logic, inequalities and inverse branches. The new rational sign chart lesson includes a pole, repeated zero and three checks. Higher-degree factorization needs more independent work. The 33 marked related-practice links give supporting work only. They cannot qualify a lesson as direct coverage.

| Course | Comprehensive | Partial | Map only | Scope of selected objectives | Remaining academic gaps |
| --- | ---: | ---: | ---: | --- | --- |`);
for (const [name, scope, gap] of priorities) {
  const rows = classified.filter((r) => r.course === name);
  if (!rows.length) throw Error(name);
  console.log(
    "| " +
      [
        name,
        ...["Comprehensive", "Partial", "Mapped"].map(
          (s) => rows.filter((x) => x.status === s).length,
        ),
        scope,
        gap,
      ].join(" | ") +
      " |",
  );
}
console.log(`
### Components still needed

These gaps are for the named catalog unit, even if a related practice link appears elsewhere. Every row also needs human review. A missing lab refers to a primary lesson. The list of uncovered structures includes secondary practice links without a direct unit lesson.

| Course | Unit | Missing instructional components |
| --- | --- | --- |`);
for (const [name] of priorities)
  for (const r of classified.filter(
    (x) => x.course === name && x.status !== "Comprehensive",
  )) {
    const primary = r.lessons.filter(
      (m) =>
        !app.teaching.relatedOnly.has(m.id) &&
        r.generated.some((t) => t.id === m.skills[0]),
    );
    const uncovered = r.generated.filter(
      (t) => !primary.some((m) => m.skills.includes(t.id)),
    );
    const missing = [
      !primary.length && "direct lesson and example",
      !r.generated.length && "generated practice and delayed retry",
      uncovered.length &&
        "direct instruction for " + uncovered.map((x) => x.id).join(", "),
      ...primary
        .filter((m) => !app.explore[m.id])
        .map((m) => "lab for " + m.id),
      r.advanced === "—" && "checked application",
    ].filter(Boolean);
    console.log("| " + [name, r.unit, missing.join(" · ")].join(" | ") + " |");
  }
console.log("\n### All units");

console.log(`
Mapped means curriculum only. Partial includes isolated exercises, related lessons and incomplete sequences. Comprehensive describes **content for the named objectives only**. It requires direct lessons with prerequisites, theory and conditions, an equation or definition, a worked example, a lab and a checked probe. Every generated structure in that unit must link to direct instruction and pass printed-question verification. At least one guided bank route and a project that exercises the objective must exist. Human approval is a separate gate. No unit has received it.

Read the seven flags left to right as introduction, formal explanation with conditions, equation or definition, worked example, guided bank, independent bank and delayed independent retry eligibility. A dot means no qualifying evidence. The first four flags require direct primary-skill links. A related reading can still appear in Lessons. Prior lists suggested lesson IDs or entry knowledge, falling back to generator requirements when no direct lesson is available. Advanced names a checked project objective, excluding suggested readings. Guided and independent variants share generators. A later seed may repeat a prompt. Math reports independently solved generated structures over total generated structures. Fixed and worked examples use separate checks. A lab is a lesson link, possibly shared. Model denotes an exercise graphic.

| Course | Mapped unit | Support | Lessons + examples | Prior | Seven flags | Advanced | Fixed | Independent | Visuals | Math | Pedagogy |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- | --- |`);
for (const r of classified) {
  console.log(
    "| " +
      [
        r.course,
        r.unit,
        r.status,
        r.lessons.map((m) => m.id).join(", ") || "—",
        r.prior,
        r.flags,
        r.advanced,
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
