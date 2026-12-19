StepUp.hub = (() => {
  const { E, $ } = StepUp.ui;
  const { templates, levels, generate } = StepUp.practice;
  const { find, tags, motifs, sequences } = StepUp.training;
  const R = StepUp.ratings,
    rated = R.local,
    C = StepUp.classroom;
  const courses = [...new Set(templates.map((t) => t.course))].sort();
  const btn = (text, p, v = "", cls = "") =>
    `<button type="button" data-p="${p}" data-value="${E(v)}" class="${cls}" ${p === "page" ? `aria-pressed="${cls === "selected"}"` : ""}>${E(text)}</button>`;
  const picker = (name, title, values, v) =>
    `<label>${title}<select data-hub="${name}">${values.map(([key, l]) => `<option value="${E(key)}" ${String(key) === String(v) ? "selected" : ""}>${E(l)}</option>`).join("")}</select></label>`;
  let page = "Practice",
    motif = 0,
    course = "Calculus II",
    path = 0,
    exercise = null,
    feedback = "",
    event = null;
  const draft = {
    course: "Calculus II",
    unit: "",
    min: 0,
    max: 4,
    due: "",
    code: "",
  };
  const tabs = () =>
    `<div class="practice-nav" role="group" aria-label="Practice sections">${["Practice", "Paths", "Tactics", "Rated", "Classroom"].map((x) => btn(x, "page", x, x === page ? "selected" : "")).join("")}<button data-act="nav:rush">Rush</button></div>`;
  function steps(list) {
    return list
      .map((t, i) => {
        const skill = StepUp.mastery.stats(t.id);
        return `<article class="panel skill-row"><div><small>${i + 1} · ${E(t.course)} · ${t.level}</small><h3>${E(t.topic)}</h3><p>${E(t.unit)} · ${skill.n ? skill.n + " first attempts" : "New"}</p></div><div class="actions">${btn("Guided", "train", t.id)}${btn("Type answers", "independent", t.id)}${t.model ? btn("Visual", "visual", t.id) : ""}</div></article>`;
      })
      .join("");
  }
  function paths() {
    const seq = sequences[path];
    return `<h1>Course paths</h1><p>Work through the sequence or jump to any skill. All materials stay open.</p>${picker(
      "path",
      "Pilot course",
      sequences.map((l, i) => [i, l[0].course]),
      path,
    )}${steps(seq)}`;
  }
  function tactics() {
    const m = motifs[motif];
    return `<h1>Train a tactic</h1>${picker(
      "motif",
      "Reasoning pattern",
      motifs.map((m, i) => [i, m.name]),
      motif,
    )}
 <section class="panel"><div class="eyebrow">Recognition cue</div><h2>${E(m.cue)}</h2><div class="math">${E(m.identity)}</div><p>Common mistake · ${E(m.trap)}</p>
 <details><summary>See an example</summary><p>${E(generate(m.items[0].id, 0).problem)}</p></details></section>
 <h2>Try it across courses</h2>${steps(m.items)}`;
  }
  function graph(entries, field) {
    const values = [1000, ...entries.map((x) => x[field])];
    const lo = Math.min(...values) - 15,
      hi = Math.max(...values) + 15;
    return `<svg role="img" aria-label="Rating from 1000 to ${values.at(-1)} over ${entries.length} submissions" viewBox="0 0 350 115"><g fill="var(--muted)" font-size="11"><text x="0" y="14">${hi}</text><text x="0" y="108">${lo}</text></g>
 ${[10, 57, 104].map((y) => `<path d="M36 ${y}H340" stroke="#405779"/>`).join("")}
 <polyline fill="none" stroke="var(--mint)" stroke-width="2.5" points="${values.map((n, i) => [36 + (304 * i) / Math.max(entries.length, 1), 104 - (94 * (n - lo)) / (hi - lo)].join(",")).join(" ")}"/></svg>`;
  }
  const delta = (n) => (n > 0 ? "+" + n : String(n));
  function ratings() {
    if (exercise) {
      const ex = exercise,
        t = ex.template,
        s = ex.paths[0].at(-1);
      return `<div class="bar">${btn("← Ratings", "standings")}<span class="tag">Rated · ${R.difficulty(ex)}</span><small>${E(t.course)}</small></div>
 <div class="lesson"><section class="panel"><div class="eyebrow">Independent challenge</div><div class="math">${E(ex.problem)}</div></section><section class="panel">
 ${
   event
     ? `<h2>${event.score ? "Correct" : "Review this result"}</h2><p>Course ${event.courseBefore} → ${event.courseAfter} (${delta(event.courseAfter - event.courseBefore)}) · skill ${event.skillBefore} → ${event.skillAfter}</p><p>${E(feedback)}</p><p>${E(ex.rule)}</p>
 ${ex.paths.map((path, i) => `<details><summary>${E(ex.methods[i])}</summary>${path.map((v) => `<p>${E(v.q)} <strong>${E(v.options[0] + " " + v.unit)}</strong> · ${E(v.why)}</p>`).join("")}</details>`).join("")}
 <p>Practice focus · ${E(
   tags(t)
     .map((m) => m.name)
     .join(", "),
 )}</p>
 <div class="actions">${btn("Retry unrated", "train", t.id)}${btn("View progress", "standings", "", "primary")}</div>`
     : `<form id="rated-form"><label>Final answer ${E(s.unit)}<input name="answer" required maxlength="150" autocomplete="off"></label><p>${s.constant ? "Include +C." : s.exact ? "Enter an exact integer." : "Value only. Use an expression or at least seven significant digits."} First verified submission counts. Lessons and hints are off during rated work. Switching to practice retires this variant without changing your rating.</p><p role="status">${E(feedback)}</p><button class="primary">Submit rated answer</button></form>${btn("Pass · counts as missed", "pass")} ${btn("Continue unranked", "unranked")}`
 }
 </section></div>`;
    }
    const p = rated.profile(course),
      stretch = p.placed && p.rating >= 1050;
    const wins = p.entries.filter((h) => h.score);
    const skillList = templates.filter((t) => t.course === course);
    const observed = skillList.filter((t) => rated.profile(course, t.id).n);
    const suggested = (observed.length ? observed : skillList)
      .slice()
      .sort(
        (a, b) =>
          rated.profile(course, a.id).rating -
          rated.profile(course, b.id).rating,
      )[0];
    return `<h1>Rated challenges</h1>${picker(
      "ratingCourse",
      "Course",
      courses.map((c) => [c, c]),
      course,
    )}
 <div class="studio"><section class="panel"><div class="eyebrow">${E(course)} · ${p.placed ? "Provisional" : "Placement " + p.n + "/3"}</div><h2>${p.n ? p.rating + " · " + p.division : "Ready for placement"}</h2>
 <p>${p.n} rated · uncertainty index ${p.uncertainty} · ${wins.length} correct${p.n ? " · Personal best " + Math.max(...p.entries.map((x) => x.courseAfter)) : ""}</p>
 ${p.n ? graph(p.entries, "courseAfter") : ""}
 <p>Achievements · ${[p.placed && "Placed", wins.length && "First win", wins.some((h) => h.item > h.courseBefore) && "Upset", p.entries.some((e) => e.courseAfter >= 1150) && "Advanced"].filter(Boolean).join(" · ") || "Complete a rated challenge to begin."}</p>
 <details><summary>How proficiency works</summary><p>${R.divisions.join(" → ")}. Divisions begin at 1050, 1150, 1250, 1350 and 1500 after Foundation. The course and skill each start at 1000 and update separately. A larger uncertainty index means fewer observations. Neither estimate is calibrated.</p></details>
 </section><section class="panel"><div class="eyebrow">Assessment rules</div>
 <p>Practice estimate only. A single answer can move it substantially. Do not use it for grades or comparisons between students.</p><p>Three submissions place you in each course. Use your own reasoning without hints. The first gradeable answer or pass affects your rating. Unsupported input can be reformatted. Leaving saves the pending question.</p>
 <p>Each seed counts once per skill. Opening the same item in practice removes it from assessment, including a pending challenge. Up to three submissions per skill in 24 hours. Practice, XP and assignments never change ratings.</p>
 ${rated.active ? btn("Resume pending challenge", "rank", "", "primary") : btn(p.placed ? "Start rated challenge" : "Start placement · " + (p.n + 1) + " of 3", "rank", "", "primary")}
 ${stretch && !rated.active ? btn("Stretch challenge · higher target", "stretch") : "<p>After placement, reach 1050 for a higher difficulty target.</p>"}
 <p role="status">${E(feedback)}</p>
 ${rated.temporary ? "<p>Storage unavailable. Results may disappear after reload.</p>" : ""}
 </section></div>
 <h2>${observed.length ? "Lowest observed rating" : "Suggested starting point"}</h2><p>${E(suggested.topic)} · ${stretch ? "work independently" : "start with guidance"}</p>${btn("Practice unrated", stretch ? "independent" : "train", suggested.id)}
 <h2>Individual skills</h2>${skillList
   .map((t) => {
     const s = rated.profile(course, t.id);
     return `<details class="panel"><summary>${E(t.topic)} · ${s.n ? s.rating + " " + s.division : "Unplaced"}</summary><p>Challenge ${R.difficulty(generate(t.id, 0))} · ${s.n} submissions · uncertainty ${s.uncertainty}</p>${s.n ? graph(s.entries, "skillAfter") : ""}${btn("Practice", "train", t.id)}</details>`;
   })
   .join("")}
 <h2>Performance history</h2>${
   p.entries
     .slice()
     .reverse()
     .map(
       (e) =>
         `<p>${new Date(e.time).toLocaleDateString()} · ${E(find(e.id).topic)} #${e.seed} · ${e.score ? "Correct" : "Missed"} · ${e.courseAfter} (${delta(e.courseAfter - e.courseBefore)})</p>`,
     )
     .join("") || "<p>No submissions yet.</p>"
 }`;
  }
  function classroom() {
    const list = C.eligible(draft.course, draft.unit, draft.min, draft.max);
    const fields = levels.map((l, i) => [i, l]);
    return `<h1>Local classroom</h1><p>Use an anonymous code to simulate an assignment. ${StepUp.store.account?.id ? "This sandbox syncs privately with your account. For shared assignments, open Profile → Private classes." : "Guest assignments and practice evidence stay in this browser."}</p>
 <form id="assignment" class="panel">
 ${picker(
   "course",
   "Course",
   courses.map((c) => [c, c]),
   draft.course,
 )}
 ${picker("unit", "Unit", [["", "All units"], ...StepUp.curriculum.courses[draft.course].map((u) => [u, u])], draft.unit)}
 <div class="lesson">${picker("min", "Minimum difficulty", fields, draft.min)}${picker("max", "Maximum difficulty", fields, draft.max)}</div>
 <fieldset><legend>Assign skills</legend>${list.map((t) => `<label class="check"><input type="checkbox" name="skills" value="${E(t.id)}">${E(t.topic)} · ${t.level}</label>`).join("") || "<p>No matching skills. Adjust the range or unit.</p>"}</fieldset>
 <div class="lesson"><label>Student code<input required maxlength="40" name="code" value="${E(draft.code)}"></label><label>Due date<input required type="date" name="due" value="${E(draft.due)}"></label></div>
 <button class="primary">Save local assignment</button><p role="status">${E(feedback)}</p></form>
 <details><summary>Performance by assigned skill</summary>${
   C.summaries()
     .map(
       (r) =>
         `<p><strong>${E(find(r.id).topic)}</strong> · ${r.finished}/${r.assigned} completed · ${r.correct}/${r.decisions} correct first decisions · ${r.assisted} assisted</p>`,
     )
     .join("") || "<p>No assignments yet.</p>"
 }</details>
 <h2>Assignments</h2>${
   C.tasks
     .map(
       (
         t,
         i,
       ) => `<section class="panel evidence"><h3>${E(t.code)} · ${E(t.course)}</h3><p>Due ${E(t.due)} · ${t.items.filter((x) => x.completed).length}/${t.items.length} complete</p>
 ${t.items.map((item, j) => `<div class="skill-row"><strong>${E(find(item.id).topic)} · #${item.seed}</strong>${item.completed ? `<p>${item.summary.correct}/${item.summary.decisions} first tries correct · ${item.summary.assisted} assisted · ${new Date(item.completed).toLocaleDateString()}</p>` : btn("Start assignment", "assigned", i + "-" + j)}</div>`).join("")}</section>`,
     )
     .reverse()
     .join("") || "<p>No local assignments yet.</p>"
 }
 ${C.temporary ? "<p>Storage unavailable. Reloading may lose this assignment.</p>" : ""}`;
  }
  function render(home) {
    return (
      tabs() +
      {
        Practice: home,
        Paths: paths,
        Tactics: tactics,
        Rated: ratings,
        Classroom: classroom,
      }[page]()
    );
  }
  function change(k, v) {
    if (k === "motif") motif = +v;
    else if (k === "path") path = +v;
    else if (k === "ratingCourse") course = v;
    else {
      draft.code = $("[name=code]").value;
      draft.due = $("[name=due]").value;
      draft[k] = ["min", "max"].includes(k) ? +v : v;
      if (k === "course") draft.unit = "";
    }
    feedback = "";
  }
  function submit(form) {
    const data = new FormData(form);
    if (form.id === "assignment") {
      draft.code = data.get("code");
      draft.due = data.get("due");
      try {
        C.assign({
          ...draft,
          skills: data.getAll("skills"),
          code: data.get("code"),
          due: data.get("due"),
        });
        feedback = "Assignment saved in the classroom sandbox.";
      } catch (e) {
        feedback = e.message;
      }
    } else result(data.get("answer"));
  }
  function result(value, pass = false) {
    const r = rated.submit(exercise, value, pass);
    if (r.status === "ineligible") {
      exercise = null;
      feedback = "This item is no longer eligible.";
      return;
    }
    event = r.event;
    feedback = event
      ? pass
        ? "Marked as missed."
        : "Your submission · " + value
      : "Unable to verify. Check the domain or enter a supported expression. No rating change.";
  }
  function handle(p, v, start) {
    feedback = "";
    if (p === "page") {
      page = v;
      exercise = null;
      event = null;
    }
    if (p === "standings") {
      exercise = null;
      event = null;
    }
    if (p === "rank" || p === "stretch") {
      exercise = rated.start(course, p === "stretch");
      event = null;
      if (exercise) course = exercise.template.course;
      else
        feedback =
          "No eligible item. Try another course or return after the daily limit.";
    }
    if (p === "pass") result("", true);
    if (p === "unranked" && exercise && !event) {
      const { template, seed } = exercise;
      exercise = null;
      start(template, seed, "Guided Practice");
    }
    if (p === "assigned") {
      const [i, j] = v.split("-"),
        item = C.tasks[i].items[j];
      start(find(item.id), item.seed, "Independent Practice", item);
    }
    if (["train", "independent", "visual"].includes(p)) {
      const t = find(v);
      start(
        t,
        event?.id === v ? event.seed : StepUp.mastery.nextSeed(v),
        p === "visual"
          ? "Visual Challenges"
          : p === "train"
            ? "Guided Practice"
            : "Independent Practice",
      );
    }
  }
  return {
    render,
    change,
    handle,
    submit,
    capture: () => ({
      page,
      motif,
      course,
      path,
      exercise: exercise && { id: exercise.id, seed: exercise.seed },
      feedback,
      event,
      draft: { ...draft },
    }),
    restore(state) {
      ({ page, motif, course, path, feedback, event } = state);
      Object.assign(draft, state.draft);
      const q = state.exercise;
      exercise =
        q && (event || rated.active === q.id + "/" + q.seed)
          ? generate(q.id, q.seed)
          : null;
    },
    placement: (c) => {
      page = "Rated";
      course = courses.includes(c) ? c : "Calculus II";
    },
    home: () => {
      page = "Practice";
      exercise = null;
      event = null;
      feedback = "";
    },
  };
})();
