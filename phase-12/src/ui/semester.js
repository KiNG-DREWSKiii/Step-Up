StepUp.shell = (() => {
  const { $, E, btn, tile } = StepUp.ui,
    { p, save, daily, activity, streak } = StepUp.semester;
  const { templates, generate } = StepUp.practice,
    { stats } = StepUp.mastery;
  const { courses, paths } = StepUp.curriculum;
  const icons = [
    "M3 10L12 3L21 10V21H15V14H9V21H3Z",
    "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
    "M14 2L4 14H11L10 22L20 9H13Z",
    "M4 20V12M12 20V4M20 20V8",
    "M4 21Q4 14 12 14T20 21M12 3a4 4 0 1 0 .01 0",
  ];
  function nav(view) {
    $("#nav").innerHTML = ["Home", "Courses", "Practice", "Progress", "Profile"]
      .map((label, i) => {
        const id = i === 1 ? "learn" : label.toLowerCase();
        return `<button data-act="nav:${id}" ${view === id || (["rush", "pathway"].includes(view) && i === 2) ? 'class="active" aria-current="page"' : ""}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>${label}</button>`;
      })
      .join("");
  }
  let index;
  function matches(q) {
    index ??= templates.map((t) => [
      t,
      [
        t.topic,
        t.unit,
        t.id,
        generate(t.id, 0).rule,
        ...StepUp.training.tags(t).flatMap((m) => [m.name, m.cue, m.identity]),
      ]
        .join(" ")
        .toLowerCase(),
    ]);
    const tiles = Object.keys(paths)
      .filter((m) => m.toLowerCase().includes(q))
      .map((m) => tile(m, "Discipline", "major:" + m));
    for (const [c, units] of Object.entries(courses))
      for (const u of units)
        if (u.toLowerCase().includes(q))
          tiles.push(tile(u, c, "jump:" + c + ":" + u));
    for (const [t, text] of index)
      if (text.includes(q))
        tiles.push(tile(t.topic, t.course, "practice:" + t.id, t.level));
    for (const m of StepUp.library.modules)
      if (
        [
          m.title,
          ...m.skills,
          ...m.skills.map((k) => StepUp.training.find(k).unit),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        tiles.unshift(tile(m.title, "Concept lesson", "concept:" + m.id));
    return tiles.length
      ? `<h2>Disciplines, units & techniques</h2><div class="grid">${tiles.join("")}</div>`
      : "";
  }
  function graph(n) {
    let total = 0;
    const bars = Array.from({ length: n }, (_, i) => {
      const y = Math.sin((Math.PI * (i + 0.5)) / n);
      total += (y * Math.PI) / n;
      return `<rect x="${30 + (320 * i) / n}" y="${158 - 120 * y}" width="${320 / n}" height="${120 * y}" fill="url(#area)" stroke="#62e2c5" stroke-width="1.4"/>`;
    });
    const curve = Array.from({ length: 161 }, (_, i) =>
      [30 + 2 * i, 158 - 120 * Math.sin((Math.PI * i) / 160)].join(","),
    ).join(" ");
    $("#sum").innerHTML =
      `<svg viewBox="0 0 380 193" role="img" aria-label="Midpoint rectangles approximate the area under sine from zero to pi"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#53ecd1" stop-opacity=".5"/><stop offset="1" stop-color="#0a736a" stop-opacity=".12"/></linearGradient></defs>
<path d="M15 158H368M30 14V172" stroke="#8cb6bd" fill="none"/>${bars.join("")}<path id="sweep" fill="#75ebc855"/><polyline fill="none" stroke="#ffce7a" stroke-width="3" points="${curve}"/>
<g fill="#f6f8fa" font-family="Georgia" font-size="17"><text x="24" y="183">0</text><text x="175" y="183">π/2</text><text x="345" y="183">π</text><text x="9" y="44">1</text><text x="259" y="33" fill="#ffce7a" font-style="italic">y = sin x</text></g></svg>`;
    $("#estimate").textContent = n + " slices ≈ " + total.toFixed(4);
  }
  function home() {
    const chosen = ["Planned", "Completed"]
      .map((status) =>
        Object.keys(p.passport.status).filter(
          (c) => p.passport.status[c] === status,
        ),
      )
      .find((x) => x.length);
    const list = p.courses.length
      ? p.courses
      : chosen || ["Calculus II", "Linear Algebra", "Circuits I"];
    const pool = templates.filter((t) => list.includes(t.course));
    const focus = pool.filter(
      (t) =>
        StepUp.academic.advanced(p, t.course) ||
        p.passport.starts[t.course] ||
        !p.units[t.course] ||
        p.units[t.course] === t.unit ||
        stats(t.id).review,
    );
    const [t, reason, suggested] = StepUp.academic.plan(
      p,
      focus.length ? focus : pool.length ? pool : templates,
    );
    const mode =
      p.aim === "Build intuition" || !p.aim
        ? suggested
        : "Independent Practice";
    const weak = pool.filter((x) => stats(x.id).review);
    const [id, n] = daily(),
      today = StepUp.progress.day(),
      count = activity(today);
    const current = p.practice && StepUp.training.find(p.practice.id);
    const library =
      p.library && StepUp.banks.flat().find((b) => b.id === p.library.id);
    const cards = list
      .map((c, i) => {
        const u =
          (t.course === c && StepUp.academic.advanced(p, c) && t.unit) ||
          p.units[c] ||
          templates.find((x) => x.course === c)?.unit ||
          courses[c][0];
        return `<button class="courseLine" data-act="jump:${E(c)}:${E(u)}"><span aria-hidden="true">${c.includes("Calculus") ? "∫" : c.includes("Linear") ? "λ" : c.includes("Circuit") ? "Ω" : ["Σ", "Δ", "ƒ"][i % 3]}</span><span><strong>${E(c)}</strong><small>${E(u)}</small></span>›</button>`;
      })
      .join("");
    $("#app").innerHTML =
      `<div class="heading"><div><div class="eyebrow">${p.major ? E(p.major) + " · " + E(p.year) : "Your study space"}</div><h1>${p.major ? "My semester" : "Welcome to Step Up"}</h1></div><input id="search" aria-label="Search curriculum" placeholder="Search courses, units, identities…" /></div>
<section class="feature"><div><div class="eyebrow">${current || library ? "Continue learning" : p.major ? "Recommended practice" : "Guided mathematics"}</div>
<h2>${current ? E(current.topic) : library ? E(library.type) : p.major ? E(t.topic) : "Think one move<br>at a time."}</h2>
<p>${current ? E(current.course) + " · " + E(p.practice.format) : library ? E(library.course) + " · Move " + (p.library.idx + 1) : p.major ? E(reason) : "Pick a strategy, then justify each move. Try a calculus example or choose your courses."}</p>
<div class="actions">${current ? btn("Resume practice →", "resume", "primary") : library ? btn("Resume lesson →", "continue", "primary") : p.major ? btn("Start practice →", `lesson:${t.id}:${StepUp.mastery.nextSeed(t.id)}:${mode || "Guided Practice"}`, "primary") : btn("Try a guided problem →", "lesson:substitution:0", "primary")}${current && library ? btn("Resume lesson", "continue") : !p.major ? btn("Academic Passport", "nav:profile") : btn("Explore courses", "nav:learn")}</div></div>
<div class="plotbox"><div id="sum"></div><label><output id="estimate"></output><input type="range" min="2" max="32" value="8" aria-label="Number of midpoint rectangles" id="slices"></label><small>Midpoint sum · Slide to approach the exact area of 2</small><details id="accumulate"><summary>Watch area accumulate</summary>${StepUp.playback.controls()}</details></div></section>
<div class="columns"><section><div class="heading"><h2>${p.courses.length ? "My courses" : "Suggested courses"}</h2>${btn(p.courses.length ? "Edit semester" : "Choose courses", "nav:profile", "link")}</div>
<div class="panel rows">${cards}</div>
<h2>Next steps</h2>${StepUp.lessons.get(p.lastStudy)?tile("Resume lesson",StepUp.lessons.get(p.lastStudy).title,"study:"+p.lastStudy):""}${tile("Learning paths","Start with a goal, from software to photonics.","nav:goals")}${tile("Challenge ladder", "Jump to a unit, check your level or explore the skill map.", "nav:pathway", "Start anywhere")}${tile(t.topic, reason, "lesson:" + t.id + ":" + StepUp.mastery.nextSeed(t.id) + ":" + (mode || "Guided Practice"), "Recommended")}${weak.map((x) => tile(x.topic, x.unit, "practice:" + x.id, "Needs review")).join("")}
</section><aside><h2>Today’s practice</h2><section class="panel"><div class="goal"><b style="--done:${Math.min(100, (count * 100) / p.goal)}%"><span>${count}/${p.goal}</span></b><div><strong>Daily goal</strong><p>Correct moves${p.streak ? " · " + streak() + " active days in a row" : ""}</p></div></div><hr>
<div class="eyebrow">Daily challenge</div><h3>${E(StepUp.training.find(id).topic)}</h3>${btn(p.sessions.some((s) => s.id === id && s.seed === n && s.done && new Date(s.time).toLocaleDateString("en-CA") === today) ? "Completed · Try again" : "Start challenge →", "lesson:" + id + ":" + n, "link")}</section>
<div class="actions">${btn("Tactic Rush", "nav:rush")}${btn("Review moves", "nav:review")}${StepUp.ratings.local.active ? btn("Pending rating", "placement") : ""}</div></aside></div>`;
    graph(8);
    const root = $("#accumulate");
    function sweep(t) {
      const points = Array.from({ length: 101 }, (_, i) =>
        [30 + 3.2 * i * t, 158 - 120 * Math.sin((Math.PI * t * i) / 100)].join(
          " ",
        ),
      );
      $("#sweep").setAttribute(
        "d",
        "M30 158L" + points.join("L") + "L" + (30 + 320 * t) + " 158Z",
      );
      root.querySelector("output").textContent =
        "Area from 0 to " +
        (Math.PI * t).toFixed(2) +
        " ≈ " +
        StepUp.playback.sample({}, t)[0].toFixed(4);
    }
    StepUp.playback.attach(root, sweep);
    root.addEventListener("toggle", () => {
      if (!root.open) sweep(0);
      else sweep(+root.querySelector("input").value / 1000);
    });
    $("#slices").oninput = (e) => {
      graph(+e.target.value);
      if (root.open) sweep(+root.querySelector("input").value / 1000);
    };
  }
  function profile() {
    const a = p.passport,
      status = { ...a.status },
      topics = { ...a.topics },
      known = StepUp.academic.evidence(p);
    const verified = StepUp.academic.all.filter(
      (t) => known(t.id) === "Demonstrated",
    );
    const select = (label, k, items) =>
      `<label>${label}<select name="${k}">${items.map((x) => `<option ${p[k] == x ? "selected" : ""}>${E(x)}</option>`).join("")}</select></label>`;
    $("#app").innerHTML =
      `<h1>Profile</h1><div class="columns"><form class="panel form" id="semester"><h2>Academic Passport</h2><p>Choose your starting point. Prior study changes recommendations without awarding mastery or rating points.</p>
<label>Degree<input name="degree" maxlength="80" placeholder="e.g. BSc" value="${E(p.degree || "")}"></label>${select("Discipline", "major", Object.keys(paths))}<label>Specialization or career path<input name="career" list="paths" placeholder="e.g. Embedded systems" maxlength="80" value="${E(p.career || "")}"></label><datalist id="paths"></datalist>
${select("Academic year", "year", ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5+", "Independent study"])}
${select("Learning goal", "aim", ["Build intuition", "Practice independently", "Prepare for exams"])}
<fieldset><legend>Courses</legend><p>Check to enroll now or select a different status.</p><input type="search" aria-label="Filter courses" placeholder="Find a course…" id="filter-courses"><div id="courses"></div></fieldset>
<label><input type="checkbox" name="advanced" ${a.startAdvanced ? "checked" : ""}> Start with exam-level practice</label>
<fieldset><legend>Topic familiarity</legend><label>Practice topic<select id="familiar">${templates.map((t) => `<option value="${t.id}">${E(t.course + " · " + t.topic)}</option>`).join("")}</select></label>
<label>Self-report<select id="confidence"><option>Unassessed</option><option>Some practice</option><option>Confident</option></select></label></fieldset>
${select("Correct moves per day", "goal", [5, 3, 10, 15, 20])}
<label><input type="checkbox" name="streak" ${p.streak ? "checked" : ""}> Show consecutive practice days</label>
<label><input type="checkbox" name="place"> Try optional placement in my first supported course</label><p>Three low-stakes rated questions. You can skip them anytime.</p>
<button class="primary">Save semester →</button></form>
<aside><section class="panel"><h2>Demonstrated skills</h2><p>${verified.map((t) => E(t.topic)).join(" · ") || "Two distinct independent successes provide evidence for a skill. Unassessed means we don’t know yet."}</p>${btn("Challenge ladder", "nav:pathway")}</section><div id="accounts" class="panel form"></div><h2>Supervised study</h2>${btn("Pilot assessments", "nav:pilot")}</aside></div>`;
    const form = $("#semester");
    function update(chosen) {
      $("#filter-courses").value = "";
      const map = paths[form.elements.major.value];
      $("#paths").innerHTML = Object.keys(map)
        .map((x) => `<option>${E(x)}</option>`)
        .join("");
      $("#courses").innerHTML = [
        ...new Set([
          ...chosen,
          ...Object.values(map).flat(),
          ...Object.keys(courses),
        ]),
      ]
        .map(
          (c) =>
            `<div class="courseStatus"><label><input type="checkbox" name="course" value="${E(c)}" ${chosen.includes(c) ? "checked" : ""}>${E(c)}</label><select aria-label="Status for ${E(c)}">${["Unassessed", "Current", "Completed", "Planned"].map((x) => `<option ${status[c] === x ? "selected" : ""}>${x}</option>`).join("")}</select></div>`,
        )
        .join("");
    }
    update(p.courses);
    $("#courses").onchange = ({ target }) => {
      const row = target.closest(".courseStatus"),
        box = row.querySelector("input"),
        menu = row.querySelector("select");
      if (target === box) menu.value = box.checked ? "Current" : "Unassessed";
      box.checked = menu.value === "Current";
      status[box.value] = menu.value;
    };
    const skill = $("#familiar"),
      confidence = $("#confidence");
    skill.onchange = () =>
      (confidence.value = topics[skill.value] || "Unassessed");
    skill.onchange();
    confidence.onchange = () => {
      if (confidence.value === "Unassessed") delete topics[skill.value];
      else topics[skill.value] = confidence.value;
    };
    $("#filter-courses").oninput = (e) => {
      const query = e.target.value.toLowerCase().trim();
      for (const label of $("#courses").children)
        label.hidden = !label
          .querySelector("label")
          .textContent.toLowerCase()
          .includes(query);
    };

    form.elements.major.onchange = () =>
      update(new FormData(form).getAll("course"));
    // Only academic fields enter history. Account, cloud and class forms stay out.
    StepUp.passportDraft = {
      capture: () => ({
        fields: Object.fromEntries(new FormData(form)),
        chosen: new FormData(form).getAll("course"),
        topics: { ...topics },
        status: { ...status },
        skill: skill.value,
        filter: $("#filter-courses").value,
        offset: $("#courses").scrollTop,
      }),
      restore(d) {
        for (const name of ["degree", "career", "major", "aim", "goal", "year"])
          form.elements[name].value = d.fields[name];
        for (const name of ["place", "streak", "advanced"])
          form.elements[name].checked = Object.hasOwn(d.fields, name);
        for (const key of Object.keys(topics)) delete topics[key];
        Object.assign(topics, d.topics);
        Object.assign(status, d.status);
        update(d.chosen);
        skill.value = d.skill;
        skill.onchange();
        const filter = $("#filter-courses");
        filter.value = d.filter;
        filter.oninput({ target: filter });
        $("#courses").scrollTop = d.offset;
      },
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      const data = new FormData(form);
      for (const k of ["degree", "major", "career", "aim", "year"])
        p[k] = data.get(k);
      p.courses = data.getAll("course");
      Object.assign(a, { status, topics, startAdvanced: data.has("advanced") });
      a.focus = p.courses.find((c) => StepUp.academic.coursePool(c).length);
      p.goal = +data.get("goal");
      p.streak = data.has("streak");
      save();
      const first = p.courses.find((c) =>
        templates.some((t) => t.course === c),
      );
      if (data.has("place") && first) {
        const b = document.createElement("button");
        b.dataset.act = "placement:" + first;
        document.body.append(b);
        b.click();
        b.remove();
      } else if (data.has("place"))
        $("#semester").insertAdjacentHTML(
          "beforeend",
          "<p role='status'>Saved. Choose a course with generated practice for placement.</p>",
        );
      else $('[data-act="nav:home"]').click();
    };
    StepUp.account();
  }
  function milestones() {
    const strong = StepUp.mastery.milestones(p.sessions);
    const completed = [...new Set(strong.map((t) => t.course))].filter((c) =>
      templates.filter((t) => t.course === c).every((t) => strong.includes(t)),
    );
    return `<section class="panel"><h2>Practice milestones</h2><p>${strong.length ? strong.map((t) => E(t.topic)).join(" · ") : "Solve two different variants independently without hints or retries and reach a practice score of 70."}</p><p>Courses with all generated skills at this milestone · ${completed.map(E).join(", ") || "None yet"}</p>${btn("Review moves", "nav:review")} ${btn("Pilot measures", "nav:pilot")}</section>`;
  }
  function show(view) {
    if (view === "pathway") StepUp.journey();
    else if (view === "profile") profile();
    else if (view === "home") home();
    else if (view === "rush") StepUp.rush();
    else if (view === "pilot") StepUp.pilot();
    else return false;
    return true;
  }
  return { nav, show, matches, milestones };
})();
