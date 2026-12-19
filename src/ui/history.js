// Addressable resources live in the fragment. Only an opaque key and parent
// label go into browser history. Never replay answer clicks to restore a view.
StepUp.history = function ({ capture, restore, enter }) {
  const { E, $ } = StepUp.ui;
  const bar = $("#context"),
    owner = StepUp.store.account?.id;
  const memory = new Map(),
    ns = "stepup10:" + location.pathname + ":" + StepUp.backup.prefix + ":";
  let entry,
    before,
    restoring = false,
    scroll = 0,
    queued = false;
  const names = {
    home: "Home",
    learn: "Courses",
    profile: "Profile",
    progress: "Progress",
    practice: "Practice",
    rush: "Tactic Rush",
    pilot: "Learning check",
    pathway: "Challenge ladder",
    review: "Review moves",
  };
  function describe(s) {
    let path = [s.view],
      title = names[s.view],
      fallback = "home",
      secondary = ![
        "home",
        "learn",
        "practice",
        "profile",
        "progress",
      ].includes(s.view);
    const nested = (p, t, f = "learn") => {
      path = p;
      title = t;
      fallback = f;
      secondary = true;
    };
    if (s.fixed) nested(["exercise", s.fixed.id], s.fixed.type);
    else if (s.view === "project")
      nested(
        ["project", s.concept],
        StepUp.applied.projects.find((x) => x.id === s.concept).title,
        "projects",
      );
    else if (["projects", "transfer", "reference"].includes(s.view))
      nested(
        [s.view],
        {
          projects: "Applied projects",
          transfer: "Transfer challenges",
          reference: "Concept encyclopedia",
        }[s.view],
      );
    else if (s.view === "study")
      nested(["study", s.concept], StepUp.lessons.get(s.concept).title);
    else if (s.view === "goals") nested(["goals"], "Learning paths");
    else if (s.view === "skills")
      nested(["skills"], "My repertoire", "progress");
    else if (s.view === "theory")
      nested(["lesson", s.concept], StepUp.lessons.get(s.concept).title);
    else if (s.view === "learn") {
      if (s.query) nested(["search"], "Search results");
      else if (s.course)
        nested(
          s.unit ? ["unit", s.course, s.unit] : ["course", s.course],
          s.unit || s.course,
        );
      else if (s.major)
        nested(
          s.path ? ["path", s.major, s.path] : ["major", s.major],
          s.path || s.major,
        );
    } else if (s.view === "practice") {
      const { session: r, hub: h } = s.practice;
      if (r)
        nested(
          ["problem", r.ex.id, r.ex.seed, r.format],
          r.done ? "Solution analysis" : r.ex.template.topic,
          "practice",
        );
      else if (h.page !== "Practice")
        nested(
          ["practice", h.page, ...(h.exercise ? ["item"] : [])],
          h.exercise ? "Rated problem" : h.page,
          "practice",
        );
      else if (s.setup) nested(["setup", s.setup], "Practice", "practice");
    } else if (s.view === "pathway") {
      const j = s.ladder;
      if (j.id) nested(["map", j.id], StepUp.academic.title(j.id), "pathway");
      else if (j.title !== "Challenge ladder")
        nested(["check"], j.title, "pathway");
      else nested(["pathway", j.c, j.u], j.title, "practice");
    } else if (s.view === "rush") {
      nested(
        s.rush?.questions ? ["rush", "round"] : ["rush"],
        s.rush?.ended ? "Rush results" : "Tactic Rush",
        "practice",
      );
    } else if (s.view === "pilot") fallback = "profile";
    else if (s.view === "review") fallback = "progress";
    return {
      hash:
        path[0] === "home" ? "" : "#/" + path.map(encodeURIComponent).join("/"),
      title,
      secondary,
      fallback,
      problem: !!(s.fixed || s.practice?.session),
    };
  }
  function snapshot() {
    const s = capture();
    s.scroll = scrollY;
    s.open = Array.from(
      document.querySelectorAll("#app details"),
      (d) => d.open,
    );
    s.sliders = Array.from(
      document.querySelectorAll("#app .transport input,#slices"),
      (el) => el.value,
    );
    s.draft = $("#rated-form input, #probeForm input, #knowledge input")?.value;
    return s;
  }
  function write(id, s) {
    if (!id) return;
    const raw = JSON.stringify(s);
    memory.set(id, raw);
    if (memory.size > 75) memory.delete(memory.keys().next().value);
    if (!owner)
      try {
        sessionStorage.setItem(ns + id, raw);
      } catch {}
  }
  function read(id) {
    try {
      return JSON.parse(
        memory.get(id) || (!owner && sessionStorage.getItem(ns + id)) || "null",
      );
    } catch {
      return null;
    }
  }
  // Some engines expose an empty history.state during reload. Keep the
  // current guest entry in this tab only. Require the same scope and full route.
  function remember() {
    if (!owner)
      try {
        sessionStorage.setItem(ns + "current", JSON.stringify(entry));
      } catch {}
  }
  function header(d, reload = false) {
    remember();
    document.title = d.title + " · Step Up";
    const prev = entry.parent;
    const name =
      prev?.problem && /^#\/(lesson|study)\//.test(d.hash)
        ? "Return to Problem"
        : prev?.title || names[d.fallback];
    bar.hidden = !d.secondary;
    bar.innerHTML = d.secondary
      ? `<button id="goBack"><span aria-hidden="true">‹</span> ${E(name)}</button><span>${E(d.title)}</span>`
      : "";
    if (!d.secondary) return;
    $("#goBack").onclick = () => {
      if (prev) history.back();
      else {
        enter(d.fallback === "home" ? "" : "#/" + d.fallback);
        visit(snapshot(), false);
      }
    };
    if (entry.distance > 1) {
      bar.insertAdjacentHTML(
        "beforeend",
        '<button id="problemReturn">Return to Problem</button>',
      );
      $("#problemReturn").onclick = () => history.go(-entry.distance);
    }
    if (reload) {
      const p = StepUp.semester.p;
      const act =
        d.hash.startsWith("#/problem/") && p.practice
          ? ["Resume practice", "resume"]
          : d.hash.startsWith("#/exercise/")
            ? ["Review moves", "nav:review"]
            : null;
      if (act) bar.insertAdjacentHTML("beforeend", StepUp.ui.btn(...act));
    }
  }
  function visit(s, push, reload = false) {
    const d = describe(s);
    const parent = push ? { title: entry.title, problem: entry.problem } : null;
    entry = {
      ...d,
      parent,
      distance:
        push &&
        [
          "theory",
          "study",
          "reference",
          "project",
          "projects",
          "transfer",
        ].includes(s.view)
          ? entry.problem
            ? 1
            : entry.distance
              ? entry.distance + 1
              : 0
          : 0,
      id: crypto.randomUUID?.() || String(Math.random()),
      scope: ns,
    };
    try {
      history[push ? "pushState" : "replaceState"](
        entry,
        "",
        location.pathname + location.search + d.hash,
      );
    } catch {}
    header(d, reload);
    write(entry.id, s);
  }
  function load(state, reload = false) {
    restoring = true;
    before = null;
    const valid = state?.scope === ns && state.hash === location.hash;
    const data = valid && read(state.id);
    try {
      if (data) {
        entry = state;
        restore(data);
        document
          .querySelectorAll("#app details")
          .forEach((el, i) => (el.open = !!data.open?.[i]));
        document
          .querySelectorAll("#app .transport input,#slices")
          .forEach((el, i) => {
            if (data.sliders?.[i] !== undefined) {
              el.value = data.sliders[i];
              el.oninput?.({ target: el });
            }
          });
        const draft = $(
          "#rated-form input, #probeForm input, #knowledge input",
        );
        if (draft && data.draft) draft.value = data.draft;
        header(describe(capture()), reload);
        window.scrollTo(0, data.scroll || 0);
      } else {
        enter(location.hash);
        visit(snapshot(), false);
      }
    } catch {
      enter("");
      visit(snapshot(), false);
    } finally {
      restoring = false;
    }
    scroll = scrollY;
  }
  function sync() {
    queued = false;
    if (restoring) return;
    const s = snapshot(),
      d = describe(s);
    if (d.hash !== entry.hash) {
      if (before) write(entry.id, before);
      visit(s, true);
      if (!s.query && document.activeElement === document.body) {
        const h = $("#app h1, #app h2") || $("#goBack");
        if (h) {
          h.tabIndex = -1;
          h.focus({ preventScroll: true });
        }
      }
    } else {
      if (entry.title !== d.title) {
        entry.title = d.title;
        header(d);
      }
      write(entry.id, s);
    }
    before = null;
  }
  function queue() {
    if (!queued) {
      queued = true;
      queueMicrotask(sync);
    }
  }
  history.scrollRestoration = "manual";
  for (const type of ["click", "submit", "change", "input"])
    document.addEventListener(
      type,
      (e) => {
        if (restoring || e.target.closest("#context")) return;
        if (!before) before = snapshot();
        if (
          e.target.closest(
            '[data-act^="concept:"],[data-act^="study:"],[data-act^="example:"],[data-act="nav:reference"]',
          ) &&
          before.practice?.session
        ) {
          StepUp.studio.assist();
          before = snapshot();
        }
      },
      true,
    );
  for (const type of ["click", "submit", "change", "input"])
    document.addEventListener(type, queue);
  // A timer may complete Rush independently of user input.
  new MutationObserver(() => {
    if ($("#app .study h1") && StepUp.rushState?.ended) queue();
  }).observe($("#app"), { childList: true, subtree: true });
  window.addEventListener("scroll", () => (scroll = scrollY), {
    passive: true,
  });
  window.addEventListener("pagehide", () => write(entry.id, snapshot()));
  window.addEventListener("popstate", (e) => {
    if (e.state?.id === entry.id && entry.hash === location.hash) return;
    const s = snapshot();
    s.scroll = scroll;
    write(entry.id, s);
    load(e.state);
  });
  let initial = history.state;
  if (!owner && !initial)
    try {
      const saved = JSON.parse(sessionStorage.getItem(ns + "current"));
      if (saved?.scope === ns && saved.hash === location.hash) {
        initial = saved;
        history.replaceState(saved, "");
      }
    } catch {}
  load(initial, true);
};
