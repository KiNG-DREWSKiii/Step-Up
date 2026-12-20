StepUp.independentUI = (() => {
  const { E, btn } = StepUp.ui,
    { plans, match, classify } = StepUp.independence;
  const start = (id, label = "Plan before solving") =>
    plans[id]
      ? btn(
          label,
          `lesson:${id}:${StepUp.mastery.nextSeed(id)}:Independent Practice:plan`,
        )
      : "";
  function launch() {
    return `<details class="panel thinking"><summary>Build a strategy</summary><p>Write a plan before seeing methods. Assemble a route, then enter your results. You can also start directly in any practice mode.</p>${Object.keys(
      plans,
    )
      .map((id) => start(id, StepUp.training.find(id).topic))
      .join("")}</details>`;
  }
  function perspective(id, practice = false) {
    const row = StepUp.perspectives.find((x) =>
      (practice ? x.skills : x.lessons).includes(id),
    );
    if (!row) return "";
    return `<details class="thinking"><summary>Another perspective</summary><h3>${E(row.title)}</h3><p>${E(row.change)}</p><p class="math">${E(row.example)}</p><p><strong>What stays fixed</strong> · ${E(row.same)}</p><p><strong>When to switch</strong> · ${E(row.use)}</p>${row.lessons.map((k) => btn(StepUp.lessons.get(k).title, "study:" + k)).join("")}</details>`;
  }
  const draft = (s) =>
    `<label>What will you do first, and why?<textarea maxlength="480" id="thinking" rows="3">${E(s.reflection || "")}</textarea></label><small>Optional self-review. Saved in unfinished practice. Text is never graded.</small>`;
  function control(s, normal) {
    if (s.accepted || s.exam || s.assignment || s.retry) return normal;
    if (s.kind === "method" && s.planning) {
      const picks = s.picks || [];
      const list = [...new Set(plans[s.ex.id].flat())].sort();
      return `<div class="thinking">${draft(s)}${
        !s.building
          ? '<button id="build">Build my route</button>'
          : `<p>Choose three steps in order. Other valid strategies may exist.</p><ol>${picks.map((x) => `<li>${E(x)}</li>`).join("")}</ol>
 ${picks.length === 3 ? '<button id="verifyPlan">Check route</button>' : list.map((x, i) => (picks.includes(x) ? "" : `<button data-pick="${i}">${E(x)}</button>`)).join("")}
 ${picks.length ? '<button id="undoPlan">Undo last step</button>' : ""}`
      }
 <button id="skipPlan">Use method choices instead</button></div>`;
    }
    if (s.kind === "method" && s.format === "Guided Practice")
      return (
        `<button id="reconstruct" aria-pressed="${!!s.reconstruct}">${s.reconstruct ? "Use guided choices" : "Type the next steps myself"}</button>` +
        normal
      );
    if (s.kind === "typed" && s.reconstruct && !s.tried)
      return (
        normal + '<button id="scaffold">Show choices for this move</button>'
      );
    return normal;
  }
  function attach(root, s, render, attempt) {
    const on = (selector, fn) => {
      const el = root.querySelector(selector);
      if (el) el.onclick = fn;
    };
    const edit = (patch, selector) => {
      Object.assign(s, { feedback: "" }, patch);
      render();
      document.querySelector(selector)?.focus();
    };
    const note = root.querySelector("#thinking");
    if (note)
      note.oninput = () => {
        s.reflection = note.value;
        StepUp.semester.track(s);
      };
    on("#build", () => edit({ building: true, picks: [] }, "[data-pick]"));
    on("#skipPlan", () => edit({ planning: false }, "[data-p=answer]"));
    on("#reconstruct", () =>
      edit({ reconstruct: !s.reconstruct }, "#reconstruct"),
    );
    on("#scaffold", () =>
      edit(
        {
          kind: "choice",
          usedTool: true,
          options: StepUp.math.shuffle([...s.step.options]),
        },
        "[data-p=answer]",
      ),
    );
    root
      .querySelectorAll("[data-pick]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            edit(
              { picks: [...s.picks, b.textContent] },
              "[data-pick],#verifyPlan",
            )),
      );
    on("#undoPlan", () => edit({ picks: s.picks.slice(0, -1) }, "[data-pick]"));
    on("#verifyPlan", () => {
      const edge = match(s.ex, s.picks);
      s.planFirst ??= !!edge;
      if (!edge) {
        edit(
          {
            planMiss: true,
            usedTool: true,
            feedback:
              "This sequence does not match an authored route. Check dependencies, undo a step or compare methods. Unlisted reasoning is ungraded.",
          },
          "#undoPlan",
        );
        return;
      }
      s.planRoute = edge.route;
      s.trail.push("Plan · " + s.picks.join(" → "));
      attempt(edge.label);
      document.querySelector('[data-p="next"]')?.focus();
    });
  }
  function review(s) {
    if (s.exam || s.assignment || s.retry) return "";
    const row = classify(s, StepUp.semester.p.sessions);
    const cues = StepUp.training.tags(s.ex.template).map((m) => m.name);
    return `<p>${row.typedFirst} of ${row.typedMoves} typed moves correct first try without help · ${row.corrected} corrected after retry. ${row.assisted ? "Help used. " : ""}${row.replay ? "Previously attempted variant." : ""}</p>
 ${s.reflection || s.planning ? `<details><summary>Compare my plan</summary><p>${E(s.reflection || "No written plan.")}</p><strong>${E(cues.join(" · "))}</strong><p>${E(s.ex.rule)}</p><p>${E(s.ex.methods[s.route])}</p><small>Check your assumptions against the worked solution. Your text is ungraded.</small></details>` : ""}
 ${perspective(s.ex.id, true)}
 ${s.format === "Guided Practice" ? btn("Try without choices", "lesson:" + s.ex.id + ":" + ((s.ex.seed + 1) % 25) + ":Independent Practice") : s.planning ? btn("Try a new context", "nav:transfer") : start(s.ex.id)}`;
  }
  return { control, attach, review, perspective, start, launch };
})();
