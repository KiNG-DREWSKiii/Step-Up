(() => {
  const B = StepUp.banks.flat(),
    { courses: C, paths: P } = StepUp.curriculum,
    { $ } = StepUp.ui,
    { S, day, save } = StepUp.progress,
    { shuffle, isCorrect } = StepUp.math;
  function drawModel() {
    StepUp.drawModel(active, idx, modelT, (t) => {
      modelT = t;
      drawModel();
    });
  }
  function render() {
    if (active) {
      if (!reviewOnly) {
        const { p, save } = StepUp.semester;
        p.library =
          idx < active.steps.length
            ? {
                id: active.id,
                idx,
                think,
                selected,
                hint,
                revealed,
                choices,
                feedback,
                modelT,
              }
            : null;
        p.units[active.course] = active.unit;
        save();
      }
      const position = StepUp.sequence.indexOf(active);
      return StepUp.renderLesson(
        {
          active,
          nextLesson: position >= 0 ? StepUp.sequence[position + 1] : null,
          idx,
          selected,
          think,
          revealed,
          choices,
          feedback,
          hint,
          reviewOnly,
        },
        drawModel,
      );
    }
    StepUp.renderLibrary({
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
    });
  }
  let view = "home",
    major = "",
    path = "",
    course = "",
    unit = "",
    level = "All",
    query = "",
    active = null,
    idx = 0,
    selected = "",
    hint = 0,
    think = false,
    revealed = true,
    choices = [],
    feedback = "",
    reviewOnly = false,
    modelT = 0.5;
  const count = (c, u) =>
    B.filter((b) => b.course === c && (!u || b.unit === u)).length;
  const completed = (b) => b.steps.every((_, i) => S.done[b.id + ":" + i]);
  const totalTypes = new Set(B.map((b) => b.type)).size;
  const steps = B.reduce((n, b) => n + b.steps.length, 0);
  function initStep() {
    selected = "";
    hint = 0;
    feedback = "";
    revealed = !think;
    choices = active.steps[idx]
      ? shuffle([active.steps[idx].a, ...active.steps[idx].wrong])
      : [];
  }
  function open(id, i = 0, r = false) {
    active = B.find((b) => b.id === id);
    idx = i;
    reviewOnly = r;
    modelT =
      active.model === "iteration" ? 0.75 : active.model === "loss" ? 0.2 : 0.5;
    initStep();
    render();
    window.scrollTo(0, 0);
  }
  $("#app").addEventListener("input", (e) => {
    if (e.target.id === "search") {
      view = "learn";
      query = e.target.value;
      let p = e.target.selectionStart;
      render();
      $("#search").focus();
      $("#search").setSelectionRange(p, p);
    }
  });
  $("#app").addEventListener("change", (e) => {
    if (e.target.id === "level") {
      level = e.target.value;
      render();
    }
  });
  document.body.addEventListener("click", (e) => {
    let button = e.target.closest("[data-act]");
    if (!button) return;
    let [a, ...rest] = button.dataset.act.split(":"),
      v = rest.join(":");
    const { p } = StepUp.semester;
    switch (a) {
      case "disciplines":
        $("#disciplines").focus();
        return;

      case "continue": {
        const l = p.library;
        active = B.find((b) => b.id === l.id);
        ({ idx, think, selected, hint, revealed, choices, feedback, modelT } =
          l);
        reviewOnly = false;
        render();
        window.scrollTo(0, 0);
        return;
      }
      case "lesson":
      case "resume":
      case "placement":
        view = "practice";
        active = null;
        render();
        StepUp.renderPractice(null, { a, v });
        window.scrollTo(0, 0);
        return;
      case "jump":
        view = "learn";
        major = path = query = "";
        [course, unit] =
          rest.length > 1
            ? [rest.slice(0, -1).join(":"), rest.at(-1)]
            : [v, ""];
        level = "All";
        p.units[course] = unit;
        StepUp.semester.save();
        break;

      case "practice":
        view = "practice";
        render();
        StepUp.renderPractice(v);
        window.scrollTo(0, 0);
        return;
      case "ladder":
        p.passport.focus = v;
        view = "pathway";
        active = null;
        break;
      case "nav":
        view = v;
        if (["home", "learn"].includes(v)) {
          major = path = course = unit = "";
          level = "All";
        }
        active = null;
        query = "";
        break;
      case "home":
        major = path = course = unit = query = "";
        break;
      case "major":
        major = v;
        path = course = unit = query = "";
        break;
      case "path":
        path = v;
        course = unit = query = "";
        break;
      case "course":
        view = "learn";
        if (query) {
          major = path = "";
        }
        course = v;
        unit = query = "";
        break;
      case "unit":
        unit = v;
        p.units[course] = v;
        StepUp.semester.save();

        break;
      case "start":
        open(Number(v));
        return;
      case "review": {
        let [id, i] = v.split(":").map(Number);
        open(id, i, true);
        return;
      }
      case "close":
        if (view === "learn") {
          if (!course || course !== active.course) {
            major = path = "";
          }
          course = active.course;
          unit = active.unit;
          query = "";
        }
        active = null;
        break;
      case "variant": {
        let list = B.filter((b) => b.type === active.type);
        let next =
          list[(list.findIndex((b) => b.id === active.id) + 1) % list.length];
        open(next.id);
        return;
      }
      case "think":
        think = !think;
        revealed = !think;
        break;
      case "reveal":
        revealed = true;
        break;
      case "hint":
        hint = Math.min(4, hint + 1);
        break;
      case "answer": {
        let s = active.steps[idx],
          k = active.id + ":" + idx;
        if (isCorrect(s, selected)) return;
        selected = choices[Number(v)];
        if (isCorrect(s, selected)) {
          feedback = "Correct! " + s.why;
          S.done[k] = true;
          delete S.review[k];
          S.days[day()] = (S.days[day()] || 0) + 1;
        } else {
          feedback =
            "Not quite. Compare your move with the previous line or try a hint.";
          S.review[k] = true;
        }
        save();
        break;
      }
      case "next":
        if (!isCorrect(active.steps[idx], selected)) return;
        if (reviewOnly) {
          active = null;
          view = "review";
        } else {
          idx++;
          initStep();
        }
        break;
    }
    render();
    if (button.classList.contains("demoBanner")) {
      $("#accounts").scrollIntoView({ block: "center" });
      $("#accounts button")?.focus({ preventScroll: true });
      return;
    }
    if (a === "nav") {
      const heading = $("#app h1");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
    if (["home", "major", "path", "course", "unit", "nav", "close"].includes(a))
      window.scrollTo(0, 0);
  });
  render();
})();
