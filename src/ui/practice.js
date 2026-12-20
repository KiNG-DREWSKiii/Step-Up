StepUp.renderPractice = (() => {
  const hub = StepUp.hub,
    analysis = StepUp.analysis;
  const { templates, levels, generate } = StepUp.practice;
  const { stats, record, prerequisites } = StepUp.mastery;
  const { $, E } = StepUp.ui;
  const modes = {
    "Guided Practice": "Choose a strategy, then justify each move.",
    "Independent Practice":
      "Enter each result as an expression, fraction or number.",
    "Find the Error": "Identify the first invalid line in a worked attempt.",
    "Technique Selection": "Decide how to begin without seeing the solution.",
    "Exam Mode":
      "Three problems. Start with hints, then solve without help and finally without intermediate prompts.",
    "Visual Challenges":
      "Move a parameter until the model satisfies a mathematical condition.",
    Review: "Return to a missed decision. A clean first try clears it.",
  };
  let mode = "Guided Practice",
    course = "",
    level = "",
    seed = 0,
    topic = "",
    session = null;
  const label = (t) => t.topic;
  const button = (text, action, value = "", cls = "") =>
    `<button class="${cls}" data-p="${action}" data-value="${E(value)}">${E(text)}</button>`;
  function select(name, title, items, value) {
    return `<label>${title}<select data-filter="${name}">${items.map(([v, l]) => `<option value="${E(v)}" ${v === value ? "selected" : ""}>${E(l)}</option>`).join("")}</select></label>`;
  }
  function pool() {
    return templates.filter(
      (t) =>
        (!course || t.course === course) &&
        (!level || t.level === level) &&
        (mode !== "Visual Challenges" || t.model) &&
        (mode !== "Review" || stats(t.id).review),
    );
  }
  function suggestionForFilters() {
    const list = pool();
    const { p } = StepUp.semester;
    const enrolled = list.filter((t) => p.courses.includes(t.course));
    return StepUp.academic.plan(
      p,
      topic && list.some((t) => t.id === topic)
        ? list.filter((t) => t.id === topic)
        : enrolled.length
          ? enrolled
          : list.length
            ? list
            : templates,
    );
  }
  function dashboard() {
    const list = pool();
    if (!list.some((t) => t.id === topic)) topic = "";
    const [suggestion, reason, suggestedMode = "Guided Practice"] =
      suggestionForFilters();
    const rows = templates
      .filter((t) => stats(t.id).n)
      .sort((a, b) => stats(b.id).last - stats(a.id).last);
    const percent = (n) => Math.round(n * 100) + "%";
    const metric = (n, f) => (n ? percent(f) : "—");
    return `<h1>Practice</h1>
 <section class="launch"><div><div class="eyebrow">${list.length ? "Recommended next" : "Outside your filters"}</div>
 ${StepUp.ui.btn("Challenge ladder", "nav:pathway", "link")}<h2>${E(label(suggestion))}</h2>
 <p>${E(suggestion.course)} · ${E(reason)}</p></div>
 ${button(suggestedMode + " →", "suggest", suggestion.id, "primary")}
 </section>
 <div class="studio">
 <section class="panel"><h3>Build a session</h3>
 ${select(
   "mode",
   "Practice mode",
   Object.keys(modes).map((x) => [x, x]),
   mode,
 )}
 <p>${modes[mode]}</p>
 ${select("course", "Course", [["", "All courses"], ...[...new Set(templates.map((t) => t.course))].sort().map((x) => [x, x])], course)}
 ${select("level", "Difficulty", [["", "All levels"], ...levels.map((x) => [x, x])], level)}
 ${select("topic", "Skill", [["", "Mixed practice · " + list.length + " skills"], ...list.map((t) => [t.id, t.course + " · " + label(t)])], topic)}
 ${
   mode === "Review"
     ? ""
     : select(
         "seed",
         "Variant (seed)",
         Array.from({ length: 25 }, (_, i) => [String(i), String(i)]),
         String(seed),
       )
 }
 ${mode === "Exam Mode" && !topic && StepUp.coaching.paper(course, list) ? "<p>Three linked questions. Write your justification on paper before entering each result. Only the submitted decisions are checked.</p>" : ""}
 ${list.length ? button(mode === "Review" ? "Retry missed move" : "Start practice", "begin", "", "primary") : '<p role="status">No matches. Try all courses and levels or a different mode.</p>'}
 </section>
 <aside> ${StepUp.independentUI.launch()}<section class="panel"><h3>Review queue</h3>
 ${
   rows
     .filter((t) => stats(t.id).review)
     .map(
       (t) =>
         `<p>${E(stats(t.id).review.error)}</p>${button("Retry · " + label(t), "retry", t.id)}`,
     )
     .join("") || "<p>Missed moves will appear here.</p>"
 }</section>
 <section class="panel"><h3>Working toward an exam?</h3><p>Choose Exam Mode and a course. Write out the steps on paper. Hints disappear after the first question.</p></section></aside></div>
 <h2>Skill evidence</h2><p>These practice scores include repeats. They are provisional and cannot predict exam grades.</p>
 <details><summary>How is mastery estimated?</summary><p>First tries contribute 40%, unassisted typed accuracy 20%, technique recognition 20%, delayed recall 10% and hint-free attempts 10%. Missing evidence contributes zero. The score scales up over the first five decisions. Each day away reduces the estimate by 5%. Decision recall counts the first decision after at least 24 hours away. Without a correct unaided typed move the estimate is capped below half. Replaying an encountered variant cannot establish new independent proficiency. XP has no effect.</p></details>
 ${
   rows
     .map((t) => {
       const s = stats(t.id),
         base = prerequisites[t.id];
       return `<section class="panel evidence"><strong>${E(label(t))} · ${s.score}%</strong><progress max="100" value="${s.score}" aria-label="Practice estimate"></progress><p>${s.n} decisions · first try ${percent(s.accuracy)} · hints ${s.hints} · repeated misses ${s.repeats} · methods ${metric(s.methods, s.recognition)} · typed ${metric(s.typed, s.independence)} · decision recall ${metric(s.retakes, s.retention)}</p>${base ? button("Prerequisite · " + templates.find((t) => t.id === base).topic + " (" + stats(base).score + "%)", "suggest", base) : ""}</section>`;
     })
     .join("") || "<p>Complete a decision to start tracking your skills.</p>"
 }`;
  }
  function open(t, n, format, exam = null, assignment = null, retry = null) {
    const review =
      retry?.move ?? (format === "Review" ? stats(t.id).review : null);
    const ex = generate(t.id, review ? review.seed : n);
    const route = review?.route ?? 0;
    let index = review?.index ?? -1;
    let kind = review?.kind ?? "method";
    if (format === "Find the Error") kind = "error";
    if (format === "Visual Challenges") kind = "visual";
    if (format === "Exam Mode" && exam.round === 2) {
      kind = "typed";
      index = ex.paths[0].length - 1;
    }
    const trail = [];
    if (review && index >= 0) {
      trail.push(ex.methods[route]);
      for (const step of ex.paths[route].slice(0, index))
        trail.push(step.q + " " + step.options[0] + " " + step.unit);
    }
    StepUp.ratings.local.seen(ex);
    session = {
      time: exam ? (exam.started ??= Date.now()) : Date.now(),
      assignmentIndex: StepUp.classroom.tasks.findIndex((t) =>
        t.items.includes(assignment),
      ),
      assignment,
      retry,
      log: exam?.log ?? [],
      ex,
      format,
      exam,
      route,
      index,
      kind,
      trail,
      visual:
        format === "Visual Challenges" && StepUp.challenge(ex, 0).target === 0
          ? 1
          : 0,
      done: false,
    };
    reset();
  }
  function reset() {
    const s = session,
      { ex, index, route, kind } = s;
    const graph = ex.graph;
    const node = graph.nodes[graph.states[route][index]];
    s.step = node?.edges.find((e) => e.route === route)?.step;
    s.tried = false;
    s.accepted = false;
    s.hint = 0;
    s.tool = false;
    s.usedTool = false;
    s.feedback = "";
    s.input = "";
    if (kind === "method")
      s.options = StepUp.math.shuffle([...ex.methods, ex.trap]);
    if (kind === "choice") s.options = StepUp.math.shuffle([...s.step.options]);
    if (kind === "error") {
      s.fault = (ex.seed + ex.id.length) % (ex.paths[0].length + 1);
      s.options = [
        s.fault === 0 ? ex.trap : ex.methods[0],
        ...ex.paths[0].map(
          (v, i) =>
            v.q + " → " + v.options[s.fault === i + 1 ? 1 : 0] + " " + v.unit,
        ),
      ];
    }
  }
  function question(s) {
    if (s.planning && s.kind === "method")
      return "How will you connect the given information to the goal?";
    if (s.kind === "method")
      return s.ex.methods.length > 1
        ? "Choose either valid route to continue."
        : "Which rule works for this problem type?";
    if (s.kind === "visual") return StepUp.challenge(s.ex, s.visual).q;
    if (s.kind === "error")
      return "Which line first uses an invalid rule or result?";
    if (s.exam?.round === 2) return "Give the final answer.";
    return s.step.q;
  }
  function attempt(v) {
    const s = session;
    if (!s || s.accepted || s.done) return;
    const { ex, kind, step } = s;
    let right,
      why,
      answer = v;
    if (kind === "method") {
      right = ex.methods.includes(v);
      if (right)
        s.route = ex.graph.nodes.start.edges.find((e) => e.label === v).route;
      why = "Now check which quantities the chosen method needs.";
    } else if (kind === "error") {
      right = Number(v) === s.fault;
      answer = "Line " + (Number(v) + 1);
      why = s.fault ? ex.paths[0][s.fault - 1].why : ex.rule;
    } else if (kind === "visual") {
      const model = StepUp.challenge(ex, s.visual);
      right = s.visual === model.target;
      answer = model.read;
      why = model.why;
    } else {
      const result = StepUp.answers.grade(v, step);
      if (result === "unverified") {
        analysis.log(
          s,
          v,
          "unverified",
          question(s),
          "Check the expression and domain.",
        );
        s.input = v;
        s.feedback =
          "Unable to verify this expression. No attempt counted. Check the domain and parentheses, or enter a numerical value.";
        render();
        return;
      }
      right = result === "correct";
      why = step.why;
      answer = v + " " + step.unit;
    }
    analysis.log(s, answer, right ? "correct" : "incorrect", question(s), why);
    if (!s.tried && !s.retry) {
      record(ex, {
        kind: kind === "method" && s.planRoute != null ? "plan" : kind,
        index: s.index,
        route: s.route,
        right,
        help: !!(s.hint > 0 || s.usedTool || s.conceptUsed),
        error: question(s) + " · " + answer.slice(0, 90),
      });
      if (s.exam) {
        s.exam.total++;
        s.exam.points += Number(right && !s.hint && !s.usedTool);
      }
    }
    s.tried = true;
    s.input = v;
    s.accepted = right;
    s.feedback = right
      ? "Correct. " + why
      : s.exam
        ? "Check your result and retry. Only your first try scores."
        : "Try again. " +
          (kind === "typed"
            ? "Check units, signs and parentheses. Enter only the value."
            : StepUp.coaching.hint({ ...s, hint: 1 }));
    if (right) s.trail.push(question(s) + " " + answer + " · " + why);
    render();
  }
  function advance() {
    const s = session;
    if (!s.accepted) return;
    if (
      [
        "Review",
        "Find the Error",
        "Technique Selection",
        "Visual Challenges",
      ].includes(s.format) ||
      s.retry ||
      (s.index >= 0 &&
        s.ex.graph.nodes[s.ex.graph.states[s.route][s.index]].edges.find(
          (e) => e.route === s.route,
        ).to === "goal")
    ) {
      if (s.exam && s.exam.round < 2) {
        const e = s.exam;
        e.round++;
        open(e.items[e.round], (e.seed + e.round) % 25, s.format, e);
      } else {
        s.done = true;
        if (s.assignment) StepUp.classroom.finish(s.assignment, s.log);
      }
    } else {
      const g = s.ex.graph;
      const from = s.index < 0 ? "start" : g.states[s.route][s.index];
      const edge = g.nodes[from].edges.find((e) => e.route === s.route);
      s.index = g.states[s.route].indexOf(edge.to);
      if (s.index < 0) throw Error("Unknown transition");
      s.kind =
        s.format === "Guided Practice" && !s.reconstruct ? "choice" : "typed";
      reset();
    }
  }
  function lesson() {
    const s = session,
      { ex, kind, format, exam, step } = s,
      t = ex.template;
    const assisted = !exam || exam.round === 0;
    const visual = kind === "visual" ? StepUp.challenge(ex, s.visual) : null;
    const hint = s.hint ? StepUp.coaching.hint(s) : "";
    const total =
      [
        "Find the Error",
        "Visual Challenges",
        "Technique Selection",
        "Review",
      ].includes(format) ||
      s.retry ||
      exam?.round === 2
        ? 1
        : 1 + ex.paths[s.route].length;
    const current = total === 1 ? 1 : s.index + 2;
    const display = (value) =>
      Number.isFinite(Number(value))
        ? String(Number(Number(value).toPrecision(9)))
        : value;
    const next = s.accepted ? button("Continue →", "next", "", "primary") : "";
    const control = visual
      ? `<div class="visual"><svg id="challenge" viewBox="0 0 320 156" role="img" aria-label="${E(visual.q)}">${visual.art}</svg><label>Adjust model<input type="range" id="probe" min="0" max="${visual.max}" value="${s.visual}" ${s.accepted ? "disabled" : ""}></label><output for="probe">${E(visual.read)}</output></div>${s.accepted ? "" : button("Check model", "probe", "", "primary")}`
      : kind === "typed"
        ? `<form id="response"><label>Answer ${E(step.unit)}<input autocomplete="off" name="answer" maxlength="150" required value="${E(s.input)}" ${s.accepted ? "disabled" : ""}></label>
 <p><small>${step.exact ? "Enter an exact integer." : "Value only · use 7 significant digits or an expression such as 2/3, sqrt(2), ln(3), exp(1) or pi."} ${step.constant ? "Include +C." : ""}</small></p>
 ${s.accepted ? "" : '<button class="primary">Check answer</button>'}</form>`
        : s.options
            .map(
              (o, i) =>
                `<button class="choice" data-p="answer" data-value="${i}" ${s.accepted ? "disabled" : ""}>${kind === "error" ? i + 1 + ". " : ""}${E(kind === "choice" ? display(o) + " " + step.unit : o)}</button>`,
            )
            .join("");
    return `<div class="bar"><span class="tag">${t.level}</span><small>${E(t.course)} · seed ${ex.seed}</small></div>
 <div class="progress"><i style="width:${(100 * (current - Number(!s.accepted))) / total}%"></i></div>
 <p>${E(format)} · ${exam ? "problem " + (exam.round + 1) + " of 3 · " : ""}move ${current} of ${total}</p>
 <div class="lesson"><section class="panel"><div class="eyebrow">Problem</div><div class="math">${E(ex.problem)}</div>${StepUp.reasonUI.guided(s)}${assisted && !exam && kind !== "visual" ? StepUp.playback.panel(ex) : ""}
 ${s.trail.length ? '<h2>Solution trail</h2><div class="trail">' + s.trail.map((x) => "<article>" + E(x) + "</article>").join("") + "</div>" : ""}</section>
 <section class="panel">${
   s.done
     ? `<div class="eyebrow">Practice complete</div><h2>${E(label(t))}</h2>
 ${exam ? "<p>" + exam.points + " of " + exam.total + " decisions correct on the first try without help.</p>" : ""}
 ${t.skills ? `<p class="good">✓ Unit challenge complete · ${E(t.unit)}</p>${StepUp.ui.btn("Return to ladder", "ladder:" + t.course)}` : ""}<h3>What to look for next time</h3><p>${E(StepUp.coaching.layers(ex)[2])}</p>
 ${StepUp.independentUI.review(s)}<details><summary>Worked solution</summary>${ex.paths[s.route].map((v) => `<p>${E(v.q)} <strong>${E(display(v.options[0]))} ${E(v.unit)}</strong> · ${E(v.why)}</p>`).join("")}</details>
 <div class="actions">${button("Back to practice", "back", "", "primary")}${exam ? "" : button("New seed", "another")}</div>`
     : `<div class="eyebrow">${kind === "method" ? "Choose a strategy" : "Your move"}</div><h2 tabindex="-1" id="prompt">${E(question(s))}</h2>${analysis.navigation(s)}${StepUp.independentUI.control(s, control)}
 <div role="status" class="${s.feedback ? "feedback " + (s.accepted ? "good" : "bad") : ""}">${E(s.feedback)}</div>
 ${s.hint ? "<p class=feedback><strong>Hint " + s.hint + " · " + StepUp.coaching.names[s.hint - 1] + "</strong> " + E(hint) + "</p>" : ""}
 <div class="actions">${next}${assisted && !s.accepted && s.hint < 4 ? button("Hint " + (s.hint + 1), "hint") : ""}</div>
 ${assisted && !s.accepted ? button("Technique toolkit", "tool") : ""}
 ${s.tool ? "<p><strong>" + E(t.topic) + "</strong> · " + E(ex.rule) + "</p>" : ""}`
 }${!exam ? StepUp.lessons.review(ex.id) : ""}</section></div>${s.done ? analysis.review(s) : ""}${StepUp.report(ex.id, ex.seed, s.index, s.route)}`;
  }
  function render() {
    StepUp.semester.track(session);
    const root = $("#app");
    root.innerHTML =
      '<div id="studio">' +
      (session ? lesson() : hub.render(dashboard)) +
      "</div>";
    const el = $("#studio");
    if (session) StepUp.independentUI.attach(el, session, render, attempt);
    const motion = el.querySelector(".motion");
    if (motion) {
      const current = session;
      StepUp.playback.attach(motion, (t) =>
        StepUp.playback.plot(motion, current.ex, t),
      );
      motion.addEventListener("toggle", () => {
        if (
          motion.open &&
          current === session &&
          !current.done &&
          !current.accepted
        ) {
          current.usedTool = true;
          StepUp.semester.track(current);
        }
      });
    }
    el.oninput = (e) => {
      if (e.target.id === "probe") {
        session.visual = Number(e.target.value);
        const v = StepUp.challenge(session.ex, session.visual);
        $("#challenge").innerHTML = v.art;
        $("#studio output").textContent = v.read;
      } else if (session && e.target.name === "answer")
        session.input = e.target.value;
    };
    el.onchange = (e) => {
      if (session && (e.target.name === "answer" || e.target.id === "probe"))
        StepUp.semester.track(session);

      const key = e.target.dataset.filter,
        v = e.target.value;
      if (e.target.dataset.hub) {
        const name = e.target.dataset.hub;
        hub.change(name, v);
        render();
        $('[data-hub="' + name + '"]').focus();
        return;
      }
      if (!key) return;
      if (key === "mode") {
        mode = v;
        if (!pool().some((t) => t.id === topic)) topic = "";
      }
      if (key === "course") {
        course = v;
        topic = "";
      }
      if (key === "level") {
        level = v;
        topic = "";
      }
      if (key === "topic") topic = v;
      if (key === "seed") seed = Number(v);
      render();
      $('[data-filter="' + key + '"]').focus();
    };
    el.onsubmit = (e) => {
      e.preventDefault();
      if (e.target.id !== "response") {
        hub.submit(e.target);
        render();
        return;
      }
      attempt(e.target.elements.answer.value.trim());
      focusMove();
    };
    el.onclick = (e) => {
      const target = e.target.closest("[data-p]");
      if (!target) return;
      const { p, value } = target.dataset;
      if (p === "switch") {
        const s = session,
          g = s.ex.graph,
          from = g.states[s.route][s.index];
        const edge = g.nodes[from].edges.find((e) => e.route === Number(value));
        if (!edge || s.accepted) return;
        s.route = edge.route;
        analysis.log(
          s,
          s.ex.methods[edge.route],
          "route change",
          question(s),
          "Both routes preserve this result.",
        );
        s.index = g.states[s.route].indexOf(from);
      }
      if (p === "frame") {
        session.frame = Number(value);
        render();
        $(".replay").scrollIntoView({ block: "center" });
        return;
      }
      if (p === "drill") {
        const move = session.log[Number(value)];
        open(StepUp.training.find(move.id), move.seed, "Review", null, null, {
          parent: session,
          move,
        });
      }
      if (p === "return") session = session.retry.parent;
      if (p === "follow")
        open(
          StepUp.training.find(value),
          (session.ex.seed + 1) % 25,
          "Independent Practice",
        );
      if (!session)
        hub.handle(p, value, (t, n, f, item) => open(t, n, f, null, item));
      if (p === "back") session = session.retry?.parent ?? null;
      if (p === "begin") {
        const list = pool(),
          i = topic
            ? list.findIndex((t) => t.id === topic)
            : (seed * 17 + list.reduce((n, t) => n + stats(t.id).n, 0)) %
              list.length;
        const items =
          (mode === "Exam Mode" &&
            !topic &&
            StepUp.coaching.paper(course, list)) ||
          [0, 1, 2].map((k) => list[topic ? i : (i + k) % list.length]);
        open(
          items[0],
          seed,
          mode,
          mode === "Exam Mode"
            ? { items, seed, round: 0, total: 0, points: 0, log: [] }
            : null,
        );
      }
      if (p === "retry" || p === "suggest") {
        const t = StepUp.training.find(value);
        open(
          t,
          StepUp.mastery.nextSeed(t.id),
          p === "retry"
            ? "Review"
            : suggestionForFilters()[0] === t
              ? suggestionForFilters()[2] || "Guided Practice"
              : "Guided Practice",
        );
      }
      if (p === "hint") session.hint++;
      if (p === "tool") {
        session.tool = !session.tool;
        session.usedTool = true;
      }
      if (p === "next") advance();
      if (p === "another")
        open(
          session.ex.template,
          (session.ex.seed + 1) % 25,
          session.format === "Review" ? "Guided Practice" : session.format,
        );
      if (p === "answer")
        attempt(
          session.kind === "error" ? value : session.options[Number(value)],
        );
      else if (p === "probe") attempt("");
      else render();
      focusMove();
    };
  }
  function focusMove() {
    if (!session || session.done) {
      window.scrollTo(0, 0);
      return;
    }
    const focus = session.accepted
      ? $('[data-p="next"]')
      : session.tried
        ? $("#response input") || $("#probe") || $("#prompt")
        : $("#prompt");
    focus?.focus({ preventScroll: true });
    if (session.hint || session.tool)
      $("#studio .actions")?.scrollIntoView({ block: "nearest" });
    if (session.accepted || session.tried || session.hint || session.tool)
      focus?.scrollIntoView({ block: "nearest" });
    else window.scrollTo(0, 0);
  }
  StepUp.studio = {
    capture: () => ({
      mode,
      course,
      level,
      seed,
      topic,
      session,
      hub: hub.capture(),
    }),
    assist() {
      if (session && !session.done) {
        session.usedTool = true;
        session.conceptUsed = true;
        StepUp.semester.track(session);
      }
    },
    restore(state) {
      ({ mode, course, level, seed, topic, session } = state);
      hub.restore(state.hub);
      if (session) {
        session.ex = generate(session.ex.id, session.ex.seed);
        if (session.exam) session.exam.log = session.log;
        if (session.assignment)
          session.assignment = StepUp.classroom.tasks[
            session.assignmentIndex
          ]?.items.find(
            (x) => x.id === session.ex.id && x.seed === session.ex.seed,
          );
      }
      render();
    },
  };
  return (skill, request) => {
    hub.home();
    if (skill) {
      mode = "Guided Practice";
      topic = skill;
      course = templates.find((t) => t.id === skill).course;
      level = "";
    }
    session = null;
    if (request) {
      const { a, v } = request;
      if (a === "resume") {
        const r = StepUp.semester.p.practice;
        session = { ...r, ex: generate(r.id, r.seed) };
        if (session.exam) session.exam.log = session.log;
        if (r.assignment)
          session.assignment = StepUp.classroom.tasks[
            r.assignmentIndex
          ]?.items.find(
            (x) => x.id === r.assignment.id && x.seed === r.assignment.seed,
          );
      } else if (a === "placement") hub.placement(v);
      else {
        const [id, n, format, entry] = v.split(":");
        open(StepUp.training.find(id), Number(n), format || "Guided Practice");
        if (entry === "plan" && StepUp.independence.plans[id])
          session.planning = true;
      }
    }
    render();
  };
})();
