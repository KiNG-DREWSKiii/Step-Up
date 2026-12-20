StepUp.journey = function (saved = {}) {
  const { p, save } = StepUp.semester,
    a = p.passport,
    A = StepUp.academic;
  const { E, $, btn } = StepUp.ui,
    { find, tags } = StepUp.training;
  const { levels, generate, templates } = StepUp.practice;
  const rated = StepUp.ratings.local;
  const courses = [...new Set(templates.map((t) => t.course))];
  let c = [
    a.focus,
    ...p.courses,
    ...["Planned", "Completed"].flatMap((s) =>
      courses.filter((k) => a.status[k] === s),
    ),
    "Calculus II",
  ].find((k) => courses.includes(k));
  let u = p.units[c] || "";
  if (courses.includes(saved.c)) {
    c = saved.c;
    u = saved.u || "";
  }
  const action = (label, key, value = "", cls = "") =>
    `<button data-j="${key}" data-key="${E(value)}" class="${cls}">${E(label)}</button>`;
  const lesson = (t, label = "Solve independently", guided = false) =>
    btn(
      label,
      `lesson:${t.id}:${StepUp.mastery.nextSeed(t.id)}:${guided ? "Guided" : "Independent"} Practice`,
      guided ? "" : "primary",
    );
  const menu = (label, key, items, current) =>
    `<label>${label}<select id="${key}">${items.map((x) => `<option value="${E(x)}" ${current === x ? "selected" : ""}>${E(x || "All units")}</option>`).join("")}</select></label>`;
  const back = action("← Challenge ladder", "back");
  const scope = (r) => (r.skill ? find(r.skill).topic : r.unit || r.course);
  function show(title, body, id) {
    StepUp.ladderState = { c, u, title, id };
    $("#app").innerHTML =
      `<div id="journey"><div class="eyebrow">Academic Passport · ${E(c)}</div><h1 tabindex="-1">${E(title)}</h1>${body}</div>`;
    $("#journey h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
    $("#journey").onclick = (e) => {
      const button = e.target.closest("[data-j]");
      if (!button) return;
      const { j, key } = button.dataset;
      if (j === "map") return map(key);
      if (j === "resume") {
        c = a.run.course;
        return check();
      }
      if (j === "last") {
        c = a.last.course;
        return result(a.last);
      }
      if (j === "pass") return submit(null);
      if (j === "end") delete a.run;
      if (j === "skip") {
        A.bypass(p, a.last);
        u = "";
      }
      if (j === "reset")
        for (const t of A.coursePool(c)) delete a.skipped[t.id];
      if (j === "check" && !a.run) {
        a.run = A.begin(
          p,
          c,
          key === "course" ? "" : key === "unit" ? u : find(key).unit,
          ["unit", "course"].includes(key) ? "" : key,
        );
        return check();
      }
      save();
      ladder();
    };
  }
  const test = (label, key) => (a.run ? "" : action(label, "check", key));
  function ladder() {
    const pool = A.coursePool(c),
      known = A.evidence(p);
    const units = [...new Set(pool.map((t) => t.unit))];
    if (!units.includes(u)) u = "";
    const items = pool
      .filter((t) => !u || t.unit === u)
      .sort((x, y) => A.rank(x) - A.rank(y));
    const [next, why, mode] = A.plan(p, items);
    const count = pool.filter((t) => known(t.id) === "Demonstrated").length;
    const boss = StepUp.capstones.find((t) => t.course === c);
    const earned = boss && p.sessions.some((s) => s.id === boss.id && s.done);
    const clean =
      earned &&
      p.sessions.some(
        (s) =>
          s.id === boss.id &&
          s.done &&
          StepUp.independence.qualifies(s) &&
          s.mode === "Independent Practice",
      );
    show(
      "Challenge ladder",
      `<p>Start anywhere. Choose guided moves, solve with typed steps or try a short independent check. Checks use fresh problems and never change your rating.</p>
   <div class="selectors">${menu("Practice course", "field", courses, c)}${menu("Jump to unit", "section", ["", ...units], u)}</div>
   <div class="actions">${test("Check course", "course")}${u ? test("Check unit", "unit") + btn("Open unit", "jump:" + c + ":" + u) : ""}${a.run ? action("Resume check · " + scope(a.run), "resume", "", "primary") : ""}${a.last ? action("Latest result", "last") : ""}${pool.some((t) => a.skipped[t.id]) ? action("Restore skipped skills", "reset") : ""}</div>
   <div class="columns"><section class="panel"><div class="eyebrow">Suggested · ${next.level}</div><h2>${E(next.topic)}</h2><p>${E(why)}</p><div class="actions">${lesson(next, "Start here →", mode !== "Independent Practice")}${action("Skill map", "map", next.id)}</div></section>
   <section class="panel"><div class="eyebrow">${E(a.status[c] || "Unassessed")} · Course evidence</div><h2>${count} of ${pool.length} demonstrated</h2><progress aria-label="Skills demonstrated" value="${count}" max="${pool.length}"></progress><p>Two independent successes on different variants. Unassessed skills are open to explore.</p>${btn("Edit passport", "nav:profile", "link")}</section></div>
   ${
     boss
       ? `<section class="panel summit"><div class="eyebrow">${earned ? "✓ Unit challenge complete" : "Unit challenge"} · ${E(boss.unit)}</div><h2>${E(boss.topic)}</h2><p>Connect ${E(boss.skills.map(A.title).join(" · "))}. Compare two routes through one application.</p>
   <div class="actions">${lesson(boss, earned ? "New variant" : "Take the challenge")}${action("Explore connections", "map", boss.id)}</div>${earned ? `<p>${clean ? "✓ Clean solution earned" : "Bonus goal unlocked · Solve a fresh variant without hints or retries."}</p>` : ""}</section>`
       : ""
   }
   <h2>${E(u || "Course skills")}</h2><p>Guided practice shows choices. Independent practice asks you to construct each step. A check hides the intermediate moves.</p>
   <div class="rungs">${items
     .map(
       (t) =>
         `<section class="panel"><div class="eyebrow">${t.level} · ${known(t.id)}${a.skipped[t.id] ? " · Skipped" : ""}</div><h3>${E(t.topic)}</h3><p>${E(t.unit)} · ${E(
           tags(t)
             .map((m) => m.name)
             .join(" / "),
         )}</p><div class="actions">${lesson(t, "Guided", true)}${lesson(t, "Independent")}${test("Check skill", t.id)}${action("Map", "map", t.id)}</div></section>`,
     )
     .join("")}</div>`,
    );
    $("#field").onchange = (e) => {
      a.focus = c = e.target.value;
      u = "";
      save();
      ladder();
    };
    $("#section").onchange = (e) => {
      u = e.target.value;
      ladder();
    };
  }
  function map(id) {
    const t = find(id),
      known = A.evidence(p);
    c = a.focus = t.course;
    u = t.unit;
    save();
    const node = (x) =>
      `<button class="node" data-j="map" data-key="${x.id}"><strong>${E(A.title(x.id))}</strong><small>${E(x.course)} · ${known(x.id)}</small></button>`;
    const group = (label, items) =>
      items.length
        ? `<section><h2>${label}</h2><div class="branches">${items.map(node).join("")}</div></section>`
        : "";
    const children = A.children(id),
      parents = A.parents(id).map(find);
    const links = A.links.filter((l) => l.id === id || l.items.includes(id));
    show(
      "Skill map",
      `${back}<p>Follow a branch to explore it. Evidence transfers with the foundation. Each application has its own record.</p><div class="tree">
   ${group("Optional foundations", parents)}
   <section class="panel core"><div class="eyebrow">${E(t.course)} · ${known(id)}</div><h2>${E(A.title(id))}</h2><p>${E([...new Set([t.topic, t.unit])].join(" · "))}</p>${links.map((l) => `<p>${E(l.why)}</p>`).join("")}
   ${StepUp.lessons.forSkill(id).slice(0,1).map(m=>btn("Study this technique","study:"+m.id)+StepUp.teacher.support(m.id)).join("")}<div class="actions">${lesson(t)}${t.skills ? "" : test("Check skill", id)}</div></section>
   ${group("Applications", children)}</div>
   <h2>Transferable tactics</h2>${tags(t)
     .map(
       (m) =>
         `<details><summary>${E(m.name)}</summary><p>${E(m.cue)}</p><div class="math">${E(m.identity)}</div></details>`,
     )
     .join("")}
   ${group(
     "Related practice",
     A.related(id).filter((x) => !children.includes(x) && !parents.includes(x)),
   )}`,
    );
    StepUp.ladderState.id = id;
  }
  function check() {
    const r = a.run;
    r.current ??= A.next(p, r, rated.available);
    if (!r.current) {
      A.finish(p, r);
      save();
      return result(r);
    }
    const q = r.current,
      ex = generate(q.id, q.seed),
      s = ex.paths[q.route][q.index];
    rated.seen(ex);
    save();
    show(
      "Independent check",
      `${btn("Pause and open ladder", "nav:pathway")}<p>${E(scope(r))} · ${r.log.length + 1} of up to ${r.limit} · ${q.final ? ex.template.level : "Setup"} · Unrated</p>
   <section class="panel"><div class="math">${E(ex.problem)}</div><form id="probeForm" class="form"><label>${q.final ? "Final answer" : E(ex.methods[q.route] + " · " + s.q)} ${E(s.unit)}<input name="answer" required maxlength="150" autocomplete="off"></label>
   <p>${s.constant ? "Include +C." : s.exact ? "Enter an exact integer." : "Enter an expression or at least seven significant digits."} Passing counts as missed. A viewed variant leaves the rated pool.</p>
   <p role="status"></p><div class="actions"><button class="primary">Submit answer</button>${action("Pass", "pass")}${action("End without placement", "end")}</div></form></section>`,
    );
    $("#probeForm").onsubmit = (e) => {
      e.preventDefault();
      submit(e.target.elements.answer.value);
    };
  }
  function submit(value) {
    const r = a.run;
    if (A.evaluate(p, r, r.current, value) === "unverified") {
      $("#probeForm [role=status]").textContent =
        "Couldn’t verify that expression. Try a different form.";
      return;
    }
    check();
  }
  function result(r) {
    const s = A.summary(r);
    if (!s.n)
      return show(
        "No fresh variants",
        `${back}<p>All available variants have been seen or reserved. Practice remains open.</p>`,
      );
    const missed = r.log.filter((x) => !x.right);
    const gaps = [...new Set(missed.flatMap((x) => A.parents(x.id)))].filter(
      (id) => A.evidence(p)(id) !== "Demonstrated",
    );
    const next = missed.length
      ? find(missed[0].id)
      : A.coursePool(r.course).sort(
          (x, y) =>
            Math.abs(A.rank(x) - s.level) - Math.abs(A.rank(y) - s.level),
        )[0];
    show(
      "Your starting point",
      `${back}<section class="panel"><div class="eyebrow">Provisional · ${s.uncertainty} uncertainty</div><h2>${E(scope(r))} · ${s.k}/${s.n} correct</h2><p>${s.structures} skill types sampled. Try ${levels[s.level]} practice. This small sample can guide your next session, but cannot certify course mastery.</p>
   ${s.passed ? `<p>Challenge passed. Skip this sequence in recommendations while keeping every lesson available.</p>${action("Skip sequence", "skip", "", "primary")}` : ""}
   <h3>${missed.length ? "Revisit" : "Try next"} · ${E(next.topic)}</h3>${lesson(next, missed.length ? "Guided review" : "Start practice", !!missed.length)}
   ${gaps.length ? `<p>Possible prerequisites to check. A missed application alone cannot identify the cause.</p><div class="actions">${gaps.map((k) => action(A.title(k), "map", k)).join("")}</div>` : ""}</section>
   <h2>Review your check</h2>${r.log
     .map((x) => {
       const ex = generate(x.id, x.seed);
       return `<details><summary>${x.right ? "Correct" : "Review"} · ${E(ex.template.topic)}${x.final ? "" : " · Setup"}</summary><p>${E(ex.problem)}</p>${ex.paths[x.route].map((v) => `<p>${E(v.q)} <strong>${E(v.answer + (v.constant ? " + C" : "") + " " + v.unit)}</strong> · ${E(v.why)}</p>`).join("")}</details>`;
     })
     .join("")}`,
    );
  }
  if (saved.id && find(saved.id)) map(saved.id);
  else if (saved.title === "Independent check" && a.run) check();
  else if (saved.title === "Your starting point" && a.last) result(a.last);
  else ladder();
};
