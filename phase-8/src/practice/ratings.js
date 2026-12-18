// Item estimates are authored starting points. Keep update math independent
// of storage and scheduling so it can be replaced after a calibration study.
StepUp.ratings = (() => {
  const { find, tags } = StepUp.training;
  const { levels, templates, generate } = StepUp.practice;
  const divisions = [
    "Foundation",
    "Intermediate",
    "Advanced",
    "Expert",
    "Master",
    "Grandmaster",
  ];
  const division = (r) =>
    divisions[[1050, 1150, 1250, 1350, 1500].filter((x) => r >= x).length];
  const uncertainty = (n) =>
    Math.max(70, Math.round(350 / Math.sqrt(1 + n / 3)));
  function update(before, n, item, score) {
    const expected = 1 / (1 + 10 ** ((item - before) / 400));
    return Math.round(before + (n < 6 ? 64 : 32) * (score - expected));
  }
  function difficulty(ex) {
    const t = ex.template,
      level = levels.indexOf(t.level);
    let depth = 0,
      key = t.id;
    while (StepUp.mastery.prerequisites[key] && depth < 3) {
      depth++;
      key = StepUp.mastery.prerequisites[key];
    }
    return (
      750 +
      165 * level +
      20 * depth +
      20 * Math.max(0, tags(t).length - 1) +
      25 * (ex.paths.length - 1) +
      15 * (Math.max(...ex.paths.map((p) => p.length)) - 1)
    );
  }
  const storage = "stepup-assessment-v1";
  function create(store) {
    const read = () => {
      try {
        return JSON.parse(store.getItem(storage)) || { history: [], seen: {} };
      } catch {
        return { history: [], seen: {} };
      }
    };
    let state = read();
    function save() {
      try {
        store.setItem(storage, JSON.stringify(state));
      } catch {
        state.temporary = true;
      }
    }
    function sync() {
      if (!state.temporary) state = read();
    }
    function profile(course, skill) {
      const entries = state.history.filter(
        (h) => h.course === course && (!skill || skill === h.id),
      );
      const n = entries.length,
        rating = entries.at(-1)?.[skill ? "skillAfter" : "courseAfter"] ?? 1000;
      return {
        entries,
        n,
        rating,
        division: division(rating),
        uncertainty: uncertainty(n),
        placed: n >= 3,
      };
    }
    function seen(ex) {
      sync();
      const key = ex.id + "/" + ex.seed;
      state.seen[key] = true;
      if (state.active === key) state.active = null;
      save();
    }
    function start(course, stretch = false) {
      sync();
      if (state.active) {
        const [id, n] = state.active.split("/");
        return generate(id, Number(n));
      }
      const p = profile(course);
      if (stretch && (!p.placed || p.rating < 1050)) return null;
      const options = templates
        .filter((t) => t.course === course)
        .map((t) => {
          const skill = profile(course, t.id);
          if (
            skill.entries.filter((e) => Date.now() - e.time < 86400000)
              .length >= 3
          )
            return null;
          const seed = Array.from(
            { length: 25 },
            (_, i) => (i * 7 + 13) % 25,
          ).find((n) => !state.seen[t.id + "/" + n]);
          if (seed == null) return null;
          const ex = generate(t.id, seed),
            rating = difficulty(ex);
          const distance = Math.abs(rating - p.rating - (stretch ? 200 : 0));
          return { ex, cost: distance + skill.n * (p.placed ? 45 : 1000) };
        })
        .filter(Boolean)
        .sort((a, b) => a.cost - b.cost);
      if (!options.length) return null;
      const ex = options[0].ex;
      state.active = ex.id + "/" + ex.seed;
      save();
      return ex;
    }
    function submit(ex, value, pass = false) {
      sync();
      const key = ex.id + "/" + ex.seed;
      if (state.active !== key || state.seen[key])
        return { status: "ineligible" };
      const status = pass
        ? "incorrect"
        : StepUp.answers.grade(value, ex.paths[0].at(-1));
      if (status === "unverified") return { status };
      const {
        id,
        seed,
        template: { course },
      } = ex;
      const p = profile(course),
        s = profile(course, id),
        item = difficulty(ex),
        score = Number(status === "correct");
      const event = {
        id,
        seed,
        course,
        item,
        score,
        time: Date.now(),
        courseBefore: p.rating,
        skillBefore: s.rating,
        courseAfter: update(p.rating, p.n, item, score),
        skillAfter: update(s.rating, s.n, item, score),
      };
      state.history.push(event);
      state.seen[key] = true;
      state.active = null;
      save();
      return { status, event };
    }
    return {
      profile,
      start,
      seen,
      available: (id, n) =>
        !state.seen[id + "/" + n] && state.active !== id + "/" + n,
      submit,
      get active() {
        return state.active;
      },
      get temporary() {
        return state.temporary;
      },
    };
  }
  const local = create({
    getItem: (k) => (StepUp.store ?? localStorage).getItem(k),
    setItem: (k, v) => (StepUp.store ?? localStorage).setItem(k, v),
  });
  return {
    create,
    local,
    division,
    divisions,
    difficulty,
    update,
    uncertainty,
  };
})();
