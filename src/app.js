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
    if (
      !active &&
      ["projects", "project", "transfer", "reference"].includes(view)
    ) {
      StepUp.shell.nav("learn");
      return StepUp.workshop.show(view, concept, query);
    }
    if (!active && ["goals", "skills", "study"].includes(view)) {
      StepUp.shell.nav(view === "skills" ? "progress" : "learn");
      if (view === "study") return StepUp.teacher.show(concept);
      return StepUp.teacher[view]();
    }
    if (view === "theory" && !active) {
      StepUp.shell.nav("learn");
      return StepUp.lessons.show(concept);
    }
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
  let setup = "",
    concept = "",
    view = "home",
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
    if (r) think = false;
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
      case "skillmap":
        view = "pathway";
        active = null;
        StepUp.shell.nav(view);
        return StepUp.journey({ id: v });
      case "project":
        active = null;
        view = "project";
        concept = v;
        query = "";
        render();
        window.scrollTo(0, 0);
        return;
      case "study":
      case "example":
        active = null;
        view = "study";
        concept = v;
        query = "";
        StepUp.shell.nav("learn");
        return StepUp.teacher.show(v, a === "example");
      case "concept":
        active = null;
        view = "theory";
        concept = v;
        query = "";
        render();
        window.scrollTo(0, 0);
        return;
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
        setup = v;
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
        setup = "";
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
  function capture() {
    const s = { setup, view, major, path, course, unit, level, query, concept };
    if (view === "reference") s.query = $("#lookup")?.value || "";
    if (active)
      s.fixed = {
        id: active.id,
        type: active.type,
        idx,
        selected,
        hint,
        think,
        revealed,
        choices,
        feedback,
        reviewOnly,
        modelT,
      };
    else if (view === "practice") s.practice = StepUp.studio.capture();
    else if (view === "profile") s.passport = StepUp.passportDraft.capture();
    else if (view === "pathway") s.ladder = StepUp.ladderState;
    else if (view === "rush")
      s.rush = StepUp.rushState || {
        deck: $("#rush [name=deck]")?.value,
        seconds: $("#rush [name=seconds]")?.value,
      };
    return s;
  }
  function restore(s) {
    ({ setup, view, major, path, course, unit, level, query, concept } = s);
    active = null;
    StepUp.shell.nav(view);
    if (s.fixed) {
      active = B.find((b) => b.id === s.fixed.id);
      ({
        idx,
        selected,
        hint,
        think,
        revealed,
        choices,
        feedback,
        reviewOnly,
        modelT,
      } = s.fixed);
    } else if (s.practice) return StepUp.studio.restore(s.practice);
    else if (s.ladder) return StepUp.journey(s.ladder);
    else if (s.rush) return StepUp.rush(s.rush);
    render();
    if (s.passport) StepUp.passportDraft.restore(s.passport);
  }
  function enter(hash) {
    active = null;
    major = path = course = unit = query = concept = setup = "";
    level = "All";
    const [page, a, b, f] = hash.slice(2).split("/").map(decodeURIComponent);
    view = [
      "learn",
      "practice",
      "rush",
      "review",
      "home",
      "profile",
      "pilot",
      "progress",
      "pathway",
    ].includes(page)
      ? page
      : "home";
    if (page === "setup" && StepUp.practice.templates.some((t) => t.id === a)) {
      view = "practice";
      setup = a;
      StepUp.shell.nav(view);
      return StepUp.renderPractice(a);
    }
    if (page === "exercise" && B.some((t) => t.id === Number(a))) {
      view = "learn";
      StepUp.shell.nav(view);
      return open(+a);
    }
    if (page === "study" && StepUp.lessons.get(a)) {
      view = "study";
      concept = a;
    }
    if (page === "project" && StepUp.applied.projects.some((x) => x.id === a)) {
      view = page;
      concept = a;
    }
    if (["skills", "goals", "transfer", "reference", "projects"].includes(page))
      view = page;
    if (page === "lesson" && StepUp.lessons.get(a)) {
      view = "theory";
      concept = a;
    }
    if (["major", "path"].includes(page) && Object.hasOwn(P, a)) {
      view = "learn";
      major = a;
      if (Object.hasOwn(P[a], b)) path = b;
    }
    if (["course", "unit"].includes(page) && Object.hasOwn(C, a)) {
      view = "learn";
      course = a;
      if (C[a].includes(b)) unit = b;
    }
    if (
      page === "problem" &&
      StepUp.training.find(a) &&
      Number.isInteger(+b) &&
      +b >= 0 &&
      +b < 25
    ) {
      view = "practice";
      StepUp.shell.nav(view);
      const mode = [
        "Independent Practice",
        "Guided Practice",
        "Technique Selection",
        "Find the Error",
      ].includes(f)
        ? f
        : "Guided Practice";
      return StepUp.renderPractice(null, {
        a: "lesson",
        v: [a, b, mode].join(":"),
      });
    }
    if (page === "map" || page === "pathway" || page === "check") {
      view = "pathway";
      StepUp.shell.nav(view);
      return StepUp.journey({
        id: page === "map" ? a : null,
        c: a,
        u: b,
        title: page === "check" ? "Independent check" : "",
      });
    }
    render();
    if (
      page === "practice" &&
      ["Paths", "Tactics", "Rated", "Classroom"].includes(a)
    ) {
      const state = StepUp.studio.capture();
      state.hub.page = a;
      StepUp.studio.restore(state);
    }
  }
  StepUp.history({ capture, restore, enter });
})();
