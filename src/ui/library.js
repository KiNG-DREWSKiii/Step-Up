StepUp.renderLibrary = function ({
  view,
  major,
  path,
  course,
  unit,
  level,
  query,
  B,
  C,
  P,
  count,
  completed,
  totalTypes,
  steps,
}) {
  const { $, E, btn, tile } = StepUp.ui;
  const { S, day } = StepUp.progress;
  StepUp.shell.nav(view);
  if (StepUp.shell.show(view)) return;
  const app = $("#app");
  if (view === "practice") return StepUp.renderPractice();
  if (view === "progress") {
    const latest = StepUp.semester.p.sessions
      .filter((s) => s.moves)
      .slice(-3)
      .reverse();
    const recent = latest
      .map((s) => {
        const t = StepUp.training.find(s.id);
        if (!t) return "";
        return tile(
          t.topic,
          s.correct +
            " / " +
            s.moves +
            " first decisions correct · " +
            s.hints +
            " with hints",
          t.skills
            ? "lesson:" + t.id + ":" + s.seed + ":Independent Practice"
            : "practice:" + t.id,
          s.done ? "Practice again" : "Choose practice",
        );
      })
      .join("");
    app.innerHTML = `<h1>Progress</h1>${btn("My repertoire","nav:skills")}
      <h2>Recent practice</h2>${recent ? '<div class="grid">' + recent + "</div>" : `<p>Try a guided problem, then solve a different version without hints.</p>${btn("Try substitution", "lesson:substitution:0", "primary")}`}
      <h2>Fixed lesson library</h2><div class="stats"><div class="panel"><b>${Object.keys(S.done).length * 10}</b>XP</div><div class="panel"><b>${B.filter(completed).length}</b>Problems</div><div class="panel"><b>${Object.keys(S.review).length}</b>To review</div></div><h2>Today's goal</h2><div class="panel"><div class="progress"><i style="width:${Math.min(100, (StepUp.semester.activity(day()) * 100) / StepUp.semester.p.goal)}%"></i></div><p>${StepUp.semester.activity(day())} / ${StepUp.semester.p.goal} moves</p></div><div class="milestones">${StepUp.shell.milestones()}</div><details><summary>Library completion by course</summary>${Object.keys(
        C,
      )
        .filter((c) => count(c))
        .map((c) => {
          let list = B.filter((b) => b.course === c),
            n = list.filter(completed).length;
          return `<div class="panel" style="margin:8px 0"><strong>${E(c)}</strong><p>${n} of ${list.length} problems</p><div class="progress"><i style="width:${(n / list.length) * 100}%"></i></div></div>`;
        })
        .join("")}</details>`;
    return;
  }
  if (view === "review") {
    const keys = Object.keys(S.review);
    app.innerHTML = `<div class="eyebrow">Targeted practice</div><h1>Learn from a missed move.</h1><p>Return to the exact decision, with all preceding steps visible.</p><div class="grid">${
      keys
        .map((k) => {
          const [id, i] = k.split(":").map(Number),
            b = B.find((x) => x.id === id);
          return b
            ? tile(
                b.steps[i].q,
                b.course + " · " + b.type,
                "review:" + k,
                "Retry move " + (i + 1),
              )
            : "";
        })
        .join("") ||
      '<div class="empty">No missed moves yet. Your review queue will fill as you practice.</div>'
    }</div>`;
    return;
  }
  let html = `<div class="bar"><input id="search" placeholder="Search a course, unit, PFD, IBP…" value="${E(query)}" aria-label="Search curriculum"><select id="level" aria-label="Difficulty">${["All", "Foundation", "Standard", "Exam"].map((x) => `<option ${x === level ? "selected" : ""}>${x}</option>`).join("")}</select></div>`;
  if (query.trim()) {
    const q = query
      .trim()
      .toLowerCase()
      .replace(/^ibp$/, "integration by parts")
      .replace(/^pfd$/, "partial fractions");
    let list = B.filter(
      (b) =>
        [b.course, b.unit, b.type, b.problem, b.tip]
          .join(" ")
          .toLowerCase()
          .includes(q) &&
        (level === "All" || b.level === level),
    );
    html +=
      `<h2>Search results · ${list.length} problems</h2>` + problemList(list);
    html += StepUp.shell.matches(q);
    const cs = Object.keys(C).filter(
      (c) =>
        c.toLowerCase().includes(q) ||
        C[c].some((u) => u.toLowerCase().includes(q)),
    );
    html += `<h2>Course matches</h2><div class="grid">${cs.map((c) => tile(c, availability(c), "course:" + c)).join("")}</div>`;
    app.innerHTML = html;
    return;
  }
  html += `<div class="crumb">${btn("Disciplines", "home")}${major ? " / " + btn(major, "major:" + major) : ""}${path ? " / " + btn(path, "path:" + path) : ""}${course ? " / " + btn(course, "course:" + course) : ""}${unit ? " / " + E(unit) : ""}</div>`;
  function generated(c, u) {
    return StepUp.practice.templates.filter(
      (t) => t.course === c && (!u || t.unit === u),
    );
  }
  function availability(c, u) {
    const fixed = count(c, u),
      skills = generated(c, u).length;
    return (
      [
        fixed && fixed + " library problems",
        skills && skills + " generated skills",
      ]
        .filter(Boolean)
        .join(" · ") || "Mapped · exercises not yet available"
    );
  }
  if (course) {
    html += `<div class="eyebrow">Course library</div><h1>${E(course)}</h1><p>${availability(course)} · ${C[course].length} mapped units</p>`;
    if (StepUp.academic.coursePool(course).length)
      html += btn("Challenge ladder", "ladder:" + course);
    const boss = StepUp.capstones.find(
      (t) => t.course === course && t.unit === unit,
    );
    if (boss)
      html += btn(
        "Unit challenge · " + boss.topic,
        "lesson:" +
          boss.id +
          ":" +
          StepUp.mastery.nextSeed(boss.id) +
          ":Independent Practice",
      );
    if (!unit) {
      html += `<div class="grid">${C[course].map((u) => tile(u, availability(course, u) + (StepUp.teaching.forUnit(course,u).length || generated(course, u).some((t) => StepUp.lessons.forSkill(t.id).length) ? " · Learn" : " · Lesson pending"), "unit:" + u, count(course, u) || generated(course, u).length ? "Practice available" : "")).join("")}</div>`;
    } else {
      html +=
        `<h2>${E(unit)}</h2>` +
        StepUp.teaching.forUnit(course,unit).map(m=>tile(m.title,"Lesson and check · related practice","study:"+m.id)).join("") +
        (StepUp.teaching.forUnit(course,unit).length&&!generated(course,unit).length?"":StepUp.lessons.unit(generated(course, unit))) +
        (generated(course, unit).length
          ? '<h3>Generated practice</h3><div class="grid">' +
            generated(course, unit)
              .map((t) =>
                tile(
                  t.topic,
                  t.level + " · 25 seeds",
                  "practice:" + t.id,
                  "Choose mode",
                ),
              )
              .join("") +
            "</div>"
          : "") +
        (count(course, unit) || !generated(course, unit).length
          ? problemList(
              B.filter(
                (b) =>
                  b.course === course &&
                  b.unit === unit &&
                  (level === "All" || b.level === level),
              ),
            )
          : "");
    }
  } else if (major) {
    html += `<div class="eyebrow">Degree path</div><h1>${E(major)}</h1><p>Explore foundations, core subjects and electives. These are general study maps, not official degree requirements.</p>`;
    if (!path) {
      html += `<div class="grid">${Object.entries(P[major])
        .map(([p, cs]) =>
          tile(
            p,
            cs.length + " courses",
            "path:" + p,
            cs.reduce((n, c) => n + count(c), 0) + " available problems",
          ),
        )
        .join("")}</div>`;
    } else {
      html += `<h2>${E(path)}</h2><div class="grid">${P[major][path].map((c) => tile(c, C[c].length + " units · " + availability(c), "course:" + c, count(c) || generated(c).length ? "Practice available" : "Mapped course")).join("")}</div>`;
    }
  } else {
    const sequence = StepUp.sequence;
    const resume = sequence.find((b) => !completed(b)) ?? sequence[0];
    const finished = sequence.filter(completed).length;
    html += `<h1>Courses</h1>${btn("Learning paths","nav:goals")}${btn("Encyclopedia","nav:reference")}${btn("Applied projects","nav:projects")}<p>Browse ${Object.keys(P).length} disciplines. Mapped units without exercises are marked.</p><div class="actions">${btn("Integration by parts", "jump:Calculus II:Integration by parts")}${btn("Linear systems", "jump:Linear Algebra:Linear systems")}${btn("Browse disciplines", "disciplines")}</div><section class="panel sequence"><div class="eyebrow">Guided sequence · ${finished} of ${sequence.length} complete</div><h2>How does error shrink?</h2><p>Start with three sensor readings. Fit a model, prove convergence and follow a heat wave as it fades.</p><div class="actions">${btn((finished === sequence.length ? "Repeat" : finished ? "Continue" : "Start") + " · " + resume.course, "start:" + resume.id, "primary")}</div><details><summary>Explore all six lessons</summary><div class="grid">${sequence.map((b, i) => tile(i + 1 + ". " + b.course, b.type, "start:" + b.id, completed(b) ? "✓ Complete" : b.level)).join("")}</div></details></section><h2 id="disciplines" tabindex="-1">Choose your discipline</h2><div class="grid">${Object.entries(
      P,
    )
      .map(([m, ps]) =>
        tile(
          m,
          new Set(Object.values(ps).flat()).size + " courses",
          "major:" + m,
          Object.keys(ps).length + " learning paths",
        ),
      )
      .join("")}</div>`;
  }
  app.innerHTML = html;
  function problemList(list) {
    if (!list.length)
      return '<div class="empty">No playable problems match this unit and difficulty yet. Try another difficulty or unit.</div>';
    const groups = {};
    list.forEach((b) => (groups[b.type] ??= []).push(b));
    return Object.entries(groups)
      .map(
        ([t, bs]) =>
          `<section class="course-group"><h3>${E(t)} <small>· ${bs.length} ${bs.length === 1 ? "problem" : "variations"}</small></h3><div class="grid">${bs.map((b) => tile(b.problem, b.level + " · " + b.steps.length + " moves", "start:" + b.id, completed(b) ? "✓ Complete" : "Start practice")).join("")}</div></section>`,
      )
      .join("");
  }
};
