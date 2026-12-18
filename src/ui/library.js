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
  function nav() {
    $("#nav").innerHTML = ["Learn", "Practice", "Review", "Progress"]
      .map((n) =>
        btn(
          n,
          "nav:" + n.toLowerCase(),
          view === n.toLowerCase() ? "active" : "",
        ),
      )
      .join("");
  }
  nav();
  const app = $("#app");
  if (view === "practice") return StepUp.renderPractice();
  if (view === "progress") {
    app.innerHTML = `<div class="eyebrow">Your progress</div><h1>Every move counts.</h1><div class="stats"><div class="panel"><b>${Object.keys(S.done).length * 10}</b>XP</div><div class="panel"><b>${B.filter(completed).length}</b>Problems</div><div class="panel"><b>${Object.keys(S.review).length}</b>To review</div></div><h2>Today's goal</h2><div class="panel"><div class="progress"><i style="width:${Math.min(100, (S.days[day()] || 0) * 20)}%"></i></div><p>${S.days[day()] || 0} / 5 moves</p></div><h2>Course mastery</h2>${Object.keys(
      C,
    )
      .filter((c) => count(c))
      .map((c) => {
        let list = B.filter((b) => b.course === c),
          n = list.filter(completed).length;
        return `<div class="panel" style="margin:8px 0"><strong>${E(c)}</strong><p>${n} of ${list.length} problems</p><div class="progress"><i style="width:${(n / list.length) * 100}%"></i></div></div>`;
      })
      .join("")}`;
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
    if (!unit) {
      html += `<div class="grid">${C[course].map((u) => tile(u, availability(course, u), "unit:" + u, count(course, u) || generated(course, u).length ? "Practice available" : "")).join("")}</div>`;
    } else {
      html +=
        `<h2>${E(unit)}</h2>` +
        (generated(course, unit).length
          ? '<h3>Generated practice</h3><div class="grid">' +
            generated(course, unit)
              .map((t) =>
                tile(
                  t.id.replaceAll("-", " "),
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
    html += `<div class="hero"><div><div class="eyebrow">The science of the next move</div><h1>Big ideas.<br>One step at a time.</h1><p>Build intuition in mathematics, physics, computing and engineering. Choose a course, then work through real problems one justified move at a time.</p><div class="actions">${btn("Practice integration by parts", "course:Calculus II", "primary")}</div></div><svg viewBox="0 0 220 175" aria-hidden="true"><path d="M15 150H205M20 15V150" stroke="#39495e" fill="none"/><path d="M20 140H65V110H110V75H155V35H200" stroke="#70e0bd" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M20 145 Q105 145 200 20" stroke="#78a9ff" stroke-dasharray="5 6" fill="none"/><circle cx="155" cy="75" r="6" fill="#ffd083"/></svg></div><div class="stats"><div class="panel"><b>${Object.keys(P).length}</b>Disciplines</div><div class="panel"><b>${Object.keys(C).length}</b>Courses</div><div class="panel"><b>${B.length}</b>Problems</div></div><section class="panel sequence"><div class="eyebrow">Guided sequence · ${finished} of ${sequence.length} complete</div><h2>How does error shrink?</h2><p>Start with three sensor readings. Fit a model, prove convergence and follow a heat wave as it fades.</p><div class="actions">${btn((finished === sequence.length ? "Repeat" : finished ? "Continue" : "Start") + " · " + resume.course, "start:" + resume.id, "primary")}</div><details><summary>Explore all six lessons</summary><div class="grid">${sequence.map((b, i) => tile(i + 1 + ". " + b.course, b.type, "start:" + b.id, completed(b) ? "✓ Complete" : b.level)).join("")}</div></details></section><h2>Choose your discipline</h2><div class="grid">${Object.entries(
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
