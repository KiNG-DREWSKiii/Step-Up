StepUp.semester = (() => {
  const key = "stepup-semester-v1";
  let p = {
    courses: [],
    goal: 5,
    days: {},
    records: {},
    sessions: [],
    units: {},
    theme: "light",
  };
  try {
    Object.assign(p, JSON.parse(StepUp.store.getItem(key)));
  } catch {}
  StepUp.academic.migrate(p);
  function save() {
    try {
      StepUp.store.setItem(key, JSON.stringify(p));
    } catch {}
  }
  function theme() {
    document.documentElement.dataset.theme = p.theme;
    document.querySelector("#theme").textContent =
      p.theme === "light" ? "☾" : "☀";
  }
  theme();
  document.querySelector("#theme").onclick = () => {
    p.theme = p.theme === "light" ? "dark" : "light";
    theme();
    save();
  };
  const { templates, generate } = StepUp.practice;
  function daily(date = StepUp.progress.day()) {
    const n = [...date].reduce(
      (x, c) => (Math.imul(31, x) + c.charCodeAt(0)) >>> 0,
      0,
    );
    return [
      templates[n % templates.length].id,
      Math.floor(n / templates.length) % 25,
    ];
  }
  function track(s) {
    if (!s || s.retry) return;
    const { ex, ...rest } = s;
    const day = StepUp.progress.day();
    const prev = p.sessions.find((x) => x.time === s.time);
    const log = s.log.filter((x) => x.first);
    // Older history entries must never reopen a completed record or
    // decrease its evidence and award the same moves a second time.
    if (prev?.done || (prev && prev.moves > log.length)) return;
    const row = {
      time: s.time,
      id: ex.id,
      seed: ex.seed,
      mode: s.format,
      done: s.done,
      finishedAt: s.done ? (prev?.finishedAt ?? Date.now()) : undefined,
      moves: log.length,
      correct: log.filter((x) => x.right).length,
      hints: log.filter((x) => x.hints).length,
      conceptUsed: !!s.conceptUsed,
      toolUsed: !!s.usedTool || log.some(x=>x.tool),
      unassisted: !s.conceptUsed && log.every((x) => x.right && !x.help),
      methods: log.filter((x) => x.kind === "method").length,
      recognized: log.filter((x) => x.kind === "method" && x.right && !x.help)
        .length,
    };
    if (!prev) {
      p.sessions.push(row);
      p.sessions = p.sessions.slice(-1000);
    }
    p.days[day] =
      (p.days[day] || 0) + Math.max(0, row.correct - (prev?.correct || 0));
    if (prev) Object.assign(prev, row);
    p.units[ex.template.course] = ex.template.unit;
    p.practice = s.done ? null : { ...rest, id: ex.id, seed: ex.seed };
    save();
  }
  function activity(date) {
    return (p.days[date] || 0) + (StepUp.progress.S.days[date] || 0);
  }
  function streak() {
    let d = new Date(),
      i = 0;
    if (!activity(StepUp.progress.day())) d.setDate(d.getDate() - 1);
    while (activity(d.toLocaleDateString("en-CA"))) {
      i++;
      d.setDate(d.getDate() - 1);
    }
    return i;
  }
  return { p, save, daily, track, activity, streak };
})();
