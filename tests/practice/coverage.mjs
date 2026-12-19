import S from "./load.mjs";
import { readFileSync } from "node:fs";
const verified = JSON.parse(
  readFileSync(new URL("../../lesson-verification.json", import.meta.url)),
);
// Only count an assessed use of the skill, never a project reading link.
const applications = {
  optimum: "garden",
  endpoints: "boundary",
  joint: "survey",
  mutation: "registry",
  deleted: "registry",
  watts: "supply",
  locus: "servo",
  pid: "servo",
  draws: "inspect",
  payout: "inspect",
  binomial: "inspect",
  substitution: "washout",
  parts: "washout",
  tail: "washout",
  limit: "meter",
  join: "meter",
  chain: "meter",
  tangent: "meter",
  primitive: "meter",
  rectangles: "meter",
  geometric: "echo",
  spectrum: "echo",
  matvec: "thermal",
  eigen: "thermal",
  decouple: "thermal",
  interval: "audit",
  testmean: "audit",
  branch: "queuecheck",
  stride: "queuecheck",
  stack: "queuecheck",
  invariant: "queuecheck",
  list: "dispatch",
  heap: "dispatch",
  breadth: "dispatch",
  edges: "dispatch",
  ohm: "loadline",
  mesh: "loadline",
  equivalent: "loadline",
  phasor: "ring",
  damping: "ring",
  inductor: "ring",
  fit: "calibrate",
  storage: "timer",
  harmonics: "filter",
  inversions: "sort",
};
export function coverage({ generated, lessons, fixed, blind }) {
  const direct = lessons.filter(
    (m) =>
      !S.teaching.relatedOnly.has(m.id) &&
      generated.some((t) => m.skills[0] === t.id),
  );
  const all = (fn) => direct.length > 0 && direct.every(fn);
  const prior = direct.flatMap((m) =>
    S.teaching.prerequisites(m.id).length
      ? S.teaching.prerequisites(m.id)
      : [S.training.find(m.skills[0]).prerequisite],
  );
  if (!prior.length) {
    for (const t of generated) if (t.prerequisite) prior.push(t.prerequisite);
  }
  const advanced = direct
    .filter((m) =>
      S.applied.projects.some(
        (p) =>
          p.id === applications[m.id] &&
          p.lessons.includes(m.id) &&
          p.steps.length >= 3,
      ),
    )
    .map((m) => applications[m.id]);
  const complete =
    generated.length > 0 &&
    blind === generated.length &&
    generated.every((t) => direct.some((m) => m.skills.includes(t.id))) &&
    all(
      (m) =>
        verified[m.id]?.sha256 &&
        S.teaching.checks[m.id] &&
        m.steps.length >= 3 &&
        S.explore[m.id],
    ) &&
    advanced.length > 0 &&
    prior.length &&
    prior.every(Boolean);
  const fields = [
    all((m) => m.notice),
    all((m) => m.why && m.condition),
    all((m) => m.formula),
    all((m) => m.example && m.steps.length >= 3),
    generated.some((t) => !t.skills),
    !!generated.length,
    !!generated.length,
  ];
  const supported = complete && fields.every(Boolean);
  return {
    status: supported
      ? "Comprehensive"
      : lessons.length + generated.length + fixed.length
        ? "Partial"
        : "Mapped",
    prior: [...new Set(prior)].join(", ") || "—",
    advanced: advanced.join(", ") || "—",
    flags: fields.map((b) => (b ? "✓" : "·")).join(" "),
  };
}
