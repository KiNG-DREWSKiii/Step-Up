// Course context remains distinct from a portable foundation. A related
// application never certifies another course or an unobserved technique.
StepUp.academic = (() => {
  const { templates, levels, generate } = StepUp.practice;
  const { find, tags } = StepUp.training;
  const rank = (t) => levels.indexOf(t.level);
  const links = [
    [
      "fractions",
      "Partial fraction decomposition",
      "division reciprocal cascade zero",
      "Resolve simple poles before inversion. The same algebra appears in RLC transients and feedback controllers.",
    ],
    [
      "eigendirection",
      "Eigenvalues and modes",
      "basis double-root oscillator closed-loop expectation",
      "Modes connect matrix powers to differential equations, control poles and quantum observables.",
    ],
    [
      "projection",
      "Vector projection",
      "work torque flux directional",
      "Resolve a component along a direction in mechanics, across a surface or onto a graphics plane.",
    ],
    [
      "harmonics",
      "Fourier decomposition",
      "phase sidebands alias interference",
      "Orthogonality separates waves and communication channels. Numerical spectral methods use the same basis idea.",
    ],
    [
      "substitution",
      "Change of variables",
      "logparts odd-sine reciprocal polar",
      "Track the differential and the transformed region together.",
    ],
    [
      "parts",
      "Integration by parts",
      "repeated cyclic improper modes",
      "Moving a derivative connects integration with forced response.",
    ],
    [
      "laplace",
      "Laplace transforms",
      "cascade double-root gain",
      "Transform time evolution into algebra and recover a causal response.",
    ],
    [
      "node",
      "Balance at a junction",
      "loading discharge inductive",
      "Current balance also describes the transient when a branch stores energy.",
    ],
    [
      "collision",
      "Conservation of momentum",
      "impact",
      "Choose the time interval before applying a conservation law.",
    ],
    [
      "recurrence",
      "Recurrences and invariants",
      "prefix amortized recursive",
      "Relate the state after one operation to the next.",
    ],
    [
      "routing",
      "Optimization over paths",
      "knapsack greedy",
      "Track feasible states before comparing candidate values.",
    ],
  ].map(([id, title, ids, why]) => ({ id, title, items: ids.split(" "), why }));
  const parents = (id) => [
    ...new Set(
      [
        StepUp.mastery.prerequisites[id],
        ...links.filter((l) => l.items.includes(id)).map((l) => l.id),
        ...(find(id)?.skills || []),
      ].filter(Boolean),
    ),
  ];
  const all = [...templates, ...StepUp.capstones];
  const children = (id) => all.filter((t) => parents(t.id).includes(id));
  const related = (id) =>
    templates.filter(
      (t) => t.id !== id && tags(find(id)).some((m) => m.items.includes(t)),
    );
  const title = (id) => links.find((l) => l.id === id)?.title || find(id).topic;
  const coursePool = (c) => templates.filter((t) => t.course === c);
  function migrate(p) {
    p.passport ??= {};
    const a = p.passport;
    for (const k of ["status", "topics", "starts", "outcomes", "skipped"])
      a[k] ??= {};
    a.probes ??= [];
    for (const c of p.courses || []) a.status[c] = "Current";
    return a;
  }
  function evidence(p) {
    const a = p.passport,
      wins = new Map(),
      attempts = new Set();
    function add(id, seed, ok) {
      attempts.add(id);
      if (!ok) return;
      if (!wins.has(id)) wins.set(id, new Set());
      wins.get(id).add(seed);
    }
    for (const s of p.sessions)
      if (s.moves)
        add(
          s.id,
          s.seed,
          s.done && s.mode === "Independent Practice" && s.unassisted,
        );
    for (const r of a.probes) add(r.id, r.seed, r.right && r.final);
    for (const course of new Set(templates.map((t) => t.course)))
      for (const r of StepUp.ratings.local.profile(course).entries)
        add(r.id, r.seed, r.score);
    return (id) => {
      if (wins.get(id)?.size >= 2) return "Demonstrated";
      if (attempts.has(id) || StepUp.mastery.stats(id).n) return "Developing";
      if (a.topics[id] || a.status[find(id).course] === "Completed")
        return "Self-reported";
      return "Unassessed";
    };
  }
  function advanced(p, c) {
    const a = p.passport;
    return (
      a.status[c] === "Completed" ||
      a.startAdvanced ||
      /^Year [345]/.test(p.year) ||
      Object.values(a.status).includes("Completed")
    );
  }
  function initial(p, c, items) {
    const known = evidence(p);
    const target =
      advanced(p, c) ||
      items.some((t) => p.passport.topics[t.id] === "Confident")
        ? 3
        : items.some(
              (t) => known(t.id) === "Developing" || p.passport.topics[t.id],
            )
          ? 2
          : 1;
    return p.passport.starts[c]?.level ?? target;
  }
  function plan(p, pool) {
    const a = p.passport,
      known = evidence(p);
    const remaining = pool.filter(
      (t) => !a.skipped[t.id] && known(t.id) !== "Demonstrated",
    );
    const choices = remaining.length ? remaining : pool;
    const courses = [...new Set(choices.map((t) => t.course))];
    const c =
      courses.find((c) => a.starts[c]) ||
      courses.find((c) => advanced(p, c)) ||
      courses[0];
    const group = choices.filter((t) => t.course === c);
    const start = a.starts[c];
    const transfer = (t) =>
      parents(t.id).some((k) => known(k) === "Demonstrated");
    const experienced =
      advanced(p, c) ||
      group.some((t) => a.topics[t.id] === "Confident" || transfer(t));
    if (
      !start &&
      !experienced &&
      remaining.length &&
      !pool.some((t) => a.skipped[t.id])
    ) {
      const result = StepUp.mastery.recommend(choices);
      if (
        !choices.includes(result[0]) &&
        (a.skipped[result[0].id] ||
          known(result[0].id) === "Demonstrated" ||
          a.status[result[0].course] === "Completed")
      )
        return [
          choices[0],
          "Apply your prior work in this course.",
          "Independent Practice",
        ];
      return result;
    }
    const target = start?.level ?? 3;
    const score = (t) =>
      Math.abs(rank(t) - target) +
      (a.topics[t.id] === "Confident" ? 2 : 0) -
      (transfer(t) ? 0.75 : 0);
    const next = group.sort((x, y) => score(x) - score(y))[0];
    if (!remaining.length) {
      const later = coursePool(c).filter(
        (t) => !a.skipped[t.id] && known(t.id) !== "Demonstrated",
      );
      if (later.length) return plan(p, later);
      const boss = StepUp.capstones.find((t) => t.course === c);
      if (boss)
        return [
          boss,
          "Combine several techniques in a single application.",
          "Independent Practice",
        ];
      const outside = [
        ...group.flatMap((t) => children(t.id)),
        ...group.flatMap((t) => related(t.id)),
        ...templates,
      ].filter(
        (t) =>
          !a.skipped[t.id] && known(t.id) !== "Demonstrated" && t.course !== c,
      );
      if (outside.length) {
        const extension = outside.find((t) => rank(t) >= target) || outside[0];
        return [
          extension,
          "Sequence complete. Explore " + extension.course + " next.",
          "Independent Practice",
        ];
      }
      return [
        next,
        "All sequences covered. Optional review.",
        "Independent Practice",
      ];
    }
    return [
      next,
      transfer(next)
        ? "Apply a demonstrated foundation in a new context."
        : start
          ? "Based on your latest independent check."
          : "Start beyond the basics. Review prerequisites whenever useful.",
      "Independent Practice",
    ];
  }
  function begin(p, c, unit = "", skill = "") {
    const pool = coursePool(c).filter(
      (t) => (!unit || t.unit === unit) && (!skill || t.id === skill),
    );
    if (!pool.length) return null;
    return {
      course: c,
      unit,
      skill,
      ids: pool.map((t) => t.id),
      level:
        p.passport.outcomes[JSON.stringify([c, skill || unit || c])]?.level ??
        initial(p, c, pool),
      log: [],
      limit: Math.min(5, Math.max(3, pool.length)),
    };
  }
  function next(p, run, available = () => true) {
    if (run.log.length >= run.limit) return null;
    const a = p.passport,
      known = evidence(p);
    const options = [];
    for (const id of run.ids) {
      const t = find(id);
      const seed = Array.from({ length: 25 }, (_, i) => (i * 11 + 6) % 25).find(
        (n) =>
          available(id, n) &&
          !a.probes.some((r) => r.id === id && r.seed === n) &&
          !p.sessions.some((r) => r.id === id && r.seed === n),
      );
      if (seed === undefined) continue;
      const count = run.log.filter((x) => x.id === id).length;
      const cost =
        10 * count +
        Math.abs(rank(t) - run.level) +
        (known(id) === "Demonstrated" ? 50 : 0) +
        Math.min(2, a.probes.filter((x) => x.id === id).length) * 0.25;
      options.push({ id, seed, cost });
    }
    const fresh = options.filter((x) => known(x.id) !== "Demonstrated");
    if (!fresh.length && run.log.length >= 2 && run.log.every((r) => r.right))
      return null;
    const candidate = (fresh.length ? fresh : options).sort(
      (x, y) => x.cost - y.cost,
    )[0];
    if (!candidate) return null;
    const { id, seed } = candidate;
    const ex = generate(id, seed);
    const path = ex.paths[run.log.length % ex.paths.length];
    const setup =
      (run.log.at(-1)?.right === false ||
        (!run.log.length && run.ids.length === 1)) &&
      rank(ex.template) > run.level &&
      path.length > 1;
    const index = setup ? 0 : path.length - 1;
    return {
      id,
      seed,
      index,
      route: run.log.length % ex.paths.length,
      final: !setup,
    };
  }
  function evaluate(p, run, q, input) {
    if (
      !q ||
      run.current !== q ||
      p.passport.probes.some((x) => x.id === q.id && x.seed === q.seed)
    )
      return "duplicate";
    const ex = generate(q.id, q.seed);
    const step = ex.paths[q.route][q.index];
    const status =
      input === null ? "incorrect" : StepUp.answers.grade(input, step);
    if (status === "unverified") return status;
    const right = status === "correct";
    const item = { ...q, right, level: rank(ex.template), time: Date.now() };
    run.log.push(item);
    p.passport.probes.push(item);
    run.current = null;
    run.level = Math.max(
      0,
      Math.min(4, (q.final ? item.level : run.level) + (right ? 1 : -1)),
    );
    return status;
  }
  function summary(run) {
    const n = run.log.length,
      k = run.log.filter((x) => x.right).length;
    const structures = new Set(run.log.map((x) => x.id)).size;
    return {
      n,
      k,
      structures,
      level: run.level,
      uncertainty: n < 4 || structures < 3 ? "High" : "Moderate",
      passed:
        n >= 2 && k / n >= 0.75 && run.log.some((x) => x.final && x.right),
    };
  }
  function finish(p, run) {
    const a = p.passport,
      result = summary(run);
    if (result.n) {
      const key = run.skill || run.unit || run.course;
      a.outcomes[JSON.stringify([run.course, key])] = result;
      if (!run.unit && !run.skill) a.starts[run.course] = result;
    }
    a.last = run;
    delete a.run;
    return result;
  }
  function bypass(p, run) {
    if (!summary(run).passed) return false;
    for (const id of run.ids) p.passport.skipped[id] = true;
    return true;
  }
  return {
    finish,
    bypass,
    all,
    links,
    parents,
    children,
    related,
    title,
    coursePool,
    migrate,
    evidence,
    advanced,
    initial,
    plan,
    begin,
    next,
    evaluate,
    summary,
    rank,
  };
})();
