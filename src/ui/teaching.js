StepUp.teacher = (() => {
  const { E, $, btn, tile } = StepUp.ui,
    { get, forSkill } = StepUp.lessons;
  const { checks, prerequisites, paths, extra } = StepUp.teaching;
  const { p, save } = StepUp.semester;
  const book = (p.instruction ??= {});
  const record = (id) => (book[id] ??= { slide: 0 });
  const link = (id) => btn(get(id).title, "study:" + id);
  const state = (id) =>
    book[id]?.passed ? "Check passed" : book[id]?.visited ? "Resume" : "Start";
  const practice = (id, independent = true) =>
    btn(
      independent ? "Solve independently" : "Guided practice",
      "lesson:" +
        id +
        ":" +
        StepUp.mastery.nextSeed(id) +
        ":" +
        (independent ? "Independent" : "Guided") +
        " Practice",
      independent ? "primary" : "",
    );
  // Authored dependencies come first. Also surface struggling graph parents
  // without inferring a specific misconception from an incorrect answer.
  function prior(id) {
    const related = StepUp.academic
      .parents(get(id).skills[0])
      .filter((k) => StepUp.mastery.stats(k).misses)
      .map((k) => forSkill(k)[0]?.id)
      .filter((k) => k && k !== id);
    const rank = (k) =>
      book[k]?.passed || book[k]?.known
        ? 2
        : book[k]?.misses || related.includes(k)
          ? 0
          : 1;
    return [...new Set([...prerequisites(id), ...related])]
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 3);
  }
  function pending(continueLesson) {
    const rated = StepUp.ratings.local;
    if (!rated.active) return false;
    const [id, seed] = rated.active.split("/");
    $("#app").innerHTML =
      `<section class="panel"><h1>Rated challenge in progress</h1><p>Keep the challenge independent by finishing it before opening lessons. Switching to study retires this variant without changing your rating.</p><div class="actions">${btn("Open ratings", "placement", "primary")}<button id="leaveRating">Continue unranked and learn</button></div></section>`;
    $("#leaveRating").onclick = () => {
      rated.seen({ id, seed: Number(seed) });
      continueLesson();
    };
    return true;
  }
  function support(id) {
    const choices = prior(id);
    return choices.length
      ? `<h3>Build the foundation</h3><div class="actions">${choices.map(link).join("")}</div>`
      : "";
  }
  function slides(m) {
    return [
      "Start",
      ...(StepUp.explore[m.id] ? ["Explore"] : []),
      "Rule",
      ...m.steps.map((_, i) => "Step " + (i + 1)),
      "Check",
      "Apply",
    ];
  }
  function show(id, example = false) {
    if (pending(() => show(id, example))) return;
    const m = get(id),
      r = record(id),
      steps = slides(m),
      lab = StepUp.explore[id],
      skill = m.skills[0],
      t = StepUp.training.find(skill);
    // Old decks gained an Explore slide between Start and Rule.
    if (
      ["list", "heap", "edges", "breadth", "probing"].includes(id) &&
      !r.traceLayout
    ) {
      if (r.slide > 0) r.slide++;
      r.traceLayout = true;
    }
    const second = StepUp.teaching.variants[id];
    const form = () => (second && r.form === 1 ? second : checks[id]);
    const first = steps.indexOf("Step 1");
    r.slide = example
      ? first
      : Math.min(
          steps.length - 1,
          Math.max(0, Number.isInteger(r.slide) ? r.slide : 0),
        );
    r.visited = true;
    p.lastStudy = id;
    function paint(focus = true) {
      save();
      const i = r.slide,
        name = steps[i],
        j = i - first;
      const [question, answer, cue] = form();
      const explain = {
        invariant:
          "Why does adding the next pass preserve the triangular count? What guarantees termination?",
        branch: "Which case covers equality, and why can only one update run?",
        stack: "Why does moving a block one at a time reverse its order?",
        breadth: "Why mark on discovery rather than on removal?",
        heap: "Why can a new key disturb only its ancestor path?",
        list: "Which reference must survive the cut, and why?",
      }[id];
      const formula = `<div class="law math">${E(m.formula)}</div>`;
      let content;
      if (name === "Start")
        content = `<div class="eyebrow">Your goal</div><h2>${E(m.example)}</h2><p class="lead">${E(m.notice)}</p>
        <p><strong>Useful background</strong> · ${E(
          prior(id)
            .map((k) => get(k).title)
            .join(", ") || t.prerequisite,
        )}</p>${support(id)}`;
      else if (name === "Explore") content = '<div id="experiment"></div>';
      else if (name === "Rule")
        content = `<h2>Why it works</h2>${formula}${StepUp.reasonUI.inspect(id)}<p>${E(m.why)}</p><p><strong>When it applies</strong> · ${E(m.condition)}</p>${StepUp.independentUI.perspective(id)}`;
      else if (name === "Check")
        content = `<h2>Try it without notes</h2><form id="knowledge"><label>${E(question)}<input required inputmode="text" maxlength="16" pattern="(\\+|−|-)?[0-9]+" title="Enter a whole number with an optional sign" aria-describedby="integer" autocomplete="off"></label><small id="integer">Enter a signed or unsigned whole number. This check is unrated.</small><button class="primary">Check my reasoning</button></form>${second ? '<button id="otherForm">Try another question</button>' : ""}<p role="status" id="responseNote">${(second ? r.forms?.[r.form === 1 ? 1 : 0] : r.passed) ? "Previously answered correctly. Try again at any time." : ""}</p><div id="remedy"></div>${explain ? `<label>${E(explain)}<textarea id="proof" rows="3" placeholder="Explain in your own words"></textarea></label><details><summary>Compare your explanation</summary><p>${E(m.why)}</p><small>Self-review only. This explanation is neither graded nor saved.</small></details>` : ""}`;
      else if (name === "Apply") {
        const path = paths[p.studyPath] || paths[0],
          idx = path?.ids.indexOf(id),
          next =
            idx >= 0
              ? path.ids
                  .slice(idx + 1)
                  .find((k) => !book[k]?.known && !book[k]?.passed)
              : null;
        const beyond = StepUp.library.modules
          .filter((x) => prerequisites(x.id).includes(id))
          .map((x) => x.id);
        const suggested = [...new Set([next, ...beyond].filter(Boolean))].slice(
          0,
          3,
        );
        content = `<h2>Where it travels</h2><p>${E(m.connections)}</p><h3>${extra[id] || StepUp.teaching.relatedOnly.has(id) ? "Related practice · " : ""}${E(t.topic)}</h3><div class="actions">${practice(skill, false)}${practice(skill)}${StepUp.independentUI.start(skill)}${StepUp.workshop.related(id)}</div>
          ${suggested.length ? `<h3>Next lessons</h3><div class="actions">${suggested.map(link).join("")}</div>` : ""}
          <p>${r.passed ? "Check passed." : "Check optional."} Independent evidence comes from solving a practice problem without help.</p>${btn("Explore paths", "nav:goals")}`;
      } else
        content = `<div class="eyebrow">Worked example</div><h2>${E(m.example)}</h2>
        <ol class="derivation">${m.steps
          .slice(0, j + 1)
          .map(
            (v, k) =>
              `<li ${k === j ? 'aria-current="step"' : ""}>${E(v)}</li>`,
          )
          .join("")}</ol>
        ${j === m.steps.length - 1 ? `<strong>Watch for this</strong><p>${E(m.warning)}</p>` : ""}<details><summary>Recall the rule</summary>${formula}</details>`;
      $("#app").innerHTML = `<article class="reader deck">
        <div class="heading"><div class="eyebrow">${E(extra[id]?.[0] || t.course)} · ${i + 1} of ${steps.length}</div>
        <button id="bookmark" aria-pressed="${!!r.saved}">${r.saved ? "Bookmarked" : "Bookmark"}</button></div>
        <h1 tabindex="-1">${E(m.title)}</h1>
        <div class="chapters" role="group" aria-label="Lesson slides">${steps.map((s, k) => `<button data-step="${k}" ${k === i ? 'aria-current="step"' : ""}>${s}</button>`).join("")}</div>
        <section class="panel slide" tabindex="-1" aria-label="${name}">${content}</section>
        <div class="heading pager"><button id="prevSlide" ${!i ? "disabled" : ""}>‹ Previous</button>${i < steps.length - 1 ? `<button class="primary" id="nextSlide">Next · ${steps[i + 1]} ›</button>` : btn("My repertoire", "nav:skills")}</div></article>`;
      if (name === "Rule") StepUp.reasonUI.preference(id, $(".slide"));
      if (name === "Apply") StepUp.challenges.contexts($(".slide"), id);
      if (name === "Check" && StepUp.teaching.later[id])
        StepUp.challenges.follow($(".slide"), id, r);
      if (name === "Check") StepUp.reasonUI.mount(id, $(".slide"));
      const go = (k) => {
        r.slide = k;
        paint(false);
      };
      document
        .querySelectorAll("[data-step]")
        .forEach((b) => (b.onclick = () => go(+b.dataset.step)));
      $("#prevSlide").onclick = () => go(i - 1);
      if ($("#nextSlide")) $("#nextSlide").onclick = () => go(i + 1);
      $("#bookmark").onclick = (e) => {
        r.saved = !r.saved;
        save();
        e.target.textContent = r.saved ? "Bookmarked" : "Bookmark";
        e.target.setAttribute("aria-pressed", r.saved);
      };
      if (name === "Explore") StepUp.explorer(lab, r, save);
      if ($("#otherForm"))
        $("#otherForm").onclick = () => {
          r.form = r.form === 1 ? 0 : 1;
          paint();
          $("#knowledge input").focus();
        };
      if (name === "Check")
        $("#knowledge").onsubmit = (e) => {
          e.preventDefault();
          const ok =
            Number($("#knowledge input").value.replace("−", "-")) === answer;
          const outcome = (r.firstChecks ??= {});
          outcome[r.form === 1 ? 1 : 0] ??= { at: Date.now(), ok };
          if (ok) {
            r.lastCheck = Date.now();
            r.passed = true;
            if (second) (r.forms ??= {})[r.form === 1 ? 1 : 0] = true;
          } else r.misses = (r.misses || 0) + 1;
          save();
          $("#responseNote").textContent =
            (ok ? "Correct. " : "Try again. ") + cue;
          $("#remedy").innerHTML = ok ? "" : support(id);
        };
      $(focus ? ".deck h1" : ".slide").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    paint();
  }
  function goals() {
    const choice = paths[p.studyPath] || paths[0];
    const ids = choice.ids;
    $("#app").innerHTML =
      `<h1>Learning paths</h1><p>Choose a goal or start anywhere. Mark familiar topics to skip them in suggestions.</p>
      <label>My goal<select id="pathChoice">${paths.map((x, i) => `<option value="${i}" ${x === choice ? "selected" : ""}>${E(x.name)}</option>`).join("")}</select></label>
      <section class="panel pathIntro"><h2>${E(choice.objective)}</h2><p>Start with ${E(choice.prior.toLowerCase())}. ${E(choice.use)}</p>${btn("My repertoire", "nav:skills")}${btn("Applied projects", "nav:projects")}${btn("Encyclopedia", "nav:reference")}</section>
      <div class="road">${ids.map((id, i) => `<div>${tile(i + 1 + " · " + get(id).title, state(id), "study:" + id)}<label><input type="checkbox" aria-label="Familiar · ${E(get(id).title)}" value="${id}" ${book[id]?.known ? "checked" : ""}> Familiar</label></div>`).join("")}</div><h2>All lessons</h2><div class="grid">${StepUp.library.modules.map((m) => tile(m.title, state(m.id), "study:" + m.id)).join("")}</div>`;
    $("#pathChoice").onchange = (e) => {
      p.studyPath = Number(e.target.value);
      save();
      goals();
      $("#pathChoice").focus();
    };
    document.querySelectorAll(".road input").forEach(
      (b) =>
        (b.onchange = () => {
          record(b.value).known = b.checked;
          save();
        }),
    );
  }
  function skills() {
    const path = paths[p.studyPath] || paths[0];
    const known = StepUp.academic.evidence(p);
    const next = path.ids.find(
      (id) =>
        !book[id]?.known &&
        !book[id]?.passed &&
        (extra[id] ||
          StepUp.teaching.relatedOnly.has(id) ||
          known(get(id).skills[0]) !== "Demonstrated"),
    );
    const revisit = p.sessions
      .slice()
      .reverse()
      .find(
        (s) =>
          s.moves &&
          (s.hints || s.conceptUsed || s.correct < s.moves) &&
          forSkill(s.id).length &&
          known(s.id) !== "Demonstrated",
      );
    const topic = revisit && forSkill(revisit.id)[0];
    const saved = StepUp.library.modules.filter((m) => book[m.id]?.saved);
    const touched = StepUp.library.modules.filter((m) => book[m.id]?.visited);
    const evidence = StepUp.academic.all
      .map((t) => {
        const rows = p.sessions.filter((s) => s.id === t.id),
          stats = StepUp.mastery.stats(t.id);
        if (!rows.length && !stats.n) return "";
        const clean = rows.filter(
          (s) =>
            s.mode === "Independent Practice" &&
            s.done &&
            s.moves &&
            StepUp.independence.qualifies(s) &&
            !s.conceptUsed &&
            !s.hints,
        );
        const held = clean.some((x) =>
          clean.some(
            (y) => y.seed !== x.seed && y.finishedAt - x.finishedAt >= 86400000,
          ),
        );
        const assisted = rows.some(
          (s) =>
            s.conceptUsed ||
            s.hints ||
            s.toolUsed ||
            (s.moves && s.mode === "Guided Practice"),
        );
        const label = held
          ? "Repeated independently after 24h"
          : clean.length
            ? "Demonstrated independently"
            : assisted
              ? "Assisted practice"
              : "Encountered";
        const foundation = forSkill(t.id)[0];
        return `<section class="panel"><div class="eyebrow">${label}</div><h3>${E(t.topic)}</h3><p>${E(t.course)}${assisted && clean.length ? " · Also practiced with help" : ""}</p>${foundation ? `<p>${E(foundation.connections)}</p>${StepUp.workshop.uses(foundation.id)}${StepUp.workshop.related(foundation.id)}` : ""}<div class="actions">${foundation && !clean.length ? link(foundation.id) : ""}${practice(t.id)}${btn("Skill map", "skillmap:" + t.id)}</div></section>`;
      })
      .join("");
    $("#app").innerHTML =
      `<h1>My repertoire</h1><p>Lesson checks show a single correct response. Independent work and later recall use separate practice records.</p>
      ${btn("Learning paths", "nav:goals")}${btn("Transfer challenges", "nav:transfer")}${next ? tile("Next in " + path.name, get(next).title, "study:" + next) : ""}
      ${topic ? tile("Revisit after assisted or missed moves", topic.title, "study:" + topic.id) : ""}
      <h2>Bookmarks</h2><div class="actions">${saved.map((m) => link(m.id)).join("") || "Bookmark a slide deck to keep it here."}</div>
      <h2>Instruction</h2><div class="grid">${touched.map((m) => tile(m.title, book[m.id].passed ? "Check passed" : "Encountered", "study:" + m.id)).join("") || "Start with a lesson on your path."}</div>
      <h2>Practice evidence</h2><p>Later recall requires two clean independent completions on different variants at least 24 hours apart. The most recent 1,000 sessions are available.</p><div class="grid">${evidence || "Your practice will appear here."}</div>`;
  }
  return { show, goals, skills, support, slides, pending };
})();
