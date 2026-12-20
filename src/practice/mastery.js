StepUp.mastery = (() => {
  const key = "stepup-practice-v1",
    day = 86400000;
  const { templates, levels } = StepUp.practice;
  let skills = {};
  try {
    skills = JSON.parse((StepUp.store ?? localStorage).getItem(key)) || {};
  } catch {}
  function emptySkill() {
    return {
      n: 0,
      first: 0,
      hints: 0,
      misses: 0,
      methods: 0,
      recognized: 0,
      typed: 0,
      unassisted: 0,
      retakes: 0,
      retained: 0,
      repeats: 0,
      errors: {},
    };
  }
  // Upgrade partial records lazily, preserving the original key until the next save.
  for (const [id, old] of Object.entries(skills)) {
    const skill = { ...emptySkill(), ...old };
    if (skill.review && !skill.pending) {
      const { kind, route, index } = skill.review;
      skill.pending = {
        [kind === "method" ? kind : kind + ":" + (route ?? 0) + ":" + index]:
          skill.review,
      };
    }
    skills[id] = skill;
  }
  const prerequisites = {
    scope:"remainder", "round-robin":"fifo","splice-list":"indexing",sift:"tree",edges:"indexing",breadth:"edges","binary-locate":"stride",gates:"union",fit:"variance",loss:"chain",matvec:"dot",divider:"ohm",
    logparts: "substitution",
    "odd-sine": "half-angle",
    improper: "tail",
    reciprocal: "fractions",
    "double-root": "oscillator",
    modes: "forcing",
    cascade: "laplace",
    phase: "impedance",
    shift: "overlap",
    sphere: "flux",
    impact: "collision",
    prefix: "recurrence",
    basis: "eigendirection",
    stokes: "circulation",
    amortized: "fifo",
    repeated: "parts",
    cyclic: "parts",
    division: "fractions",
    nested: "substitution",
    "trig-sub": "half-angle",
    directional: "dot",
    projection: "dot",
    work: "dot",
    oscillator: "chain",
    quadrature: "rectangles",
    gradient: "chain",
    backprop: "chain",
    alias: "sidebands",
    node: "ohm",
    loading: "node",
    discharge: "ohm",
    inductive: "ohm",
    resonance: "impedance",
    gain: "impedance",
    saturation: "ohm",
    inverter: "node",
    probing: "remainder",
    cache: "remainder",
    counter: "remainder",
    tree: "recurrence",
    wavefunction: "half-angle",
    zero: "laplace",
    polar: "triangle",
  };
  function stats(id, now = Date.now()) {
    const s = skills[id] || {};
    const n = s.n || 0;
    const accuracy = n ? s.first / n : 0;
    const independence = s.typed ? s.unassisted / s.typed : 0;
    const recognition = s.methods ? s.recognized / s.methods : 0;
    const age =
      n && Number.isFinite(s.last) ? Math.max(0, (now - s.last) / day) : 0;
    const retention = s.retakes ? s.retained / s.retakes : 0;
    const score = n
      ? Math.round(
          100 *
            (0.4 * accuracy +
              0.2 * independence +
              0.2 * recognition +
              0.1 * retention +
              0.1 * (1 - s.hints / n)) *
            Math.min(1, n / 5) *
            Math.pow(0.95, age),
        )
      : 0;
    return {
      ...s,
      n,
      score: s.unassisted ? score : Math.min(score, 49),
      age,
      accuracy,
      recognition,
      independence,
      retention,
    };
  }
  function record(
    ex,
    { right, help = false, kind, index, route, error },
    now = Date.now(),
  ) {
    const s = (skills[ex.id] ??= emptySkill());
    if (s.last != null && now - s.last >= day) {
      s.retakes++;
      if (right && !help) s.retained++;
    }
    s.n++;
    s.last = now;
    s.lastSeed = ex.seed;
    s.first += Number(right);
    s.hints += Number(help);
    if (kind === "method") {
      s.methods++;
      s.recognized += Number(right && !help);
    }
    if (kind === "typed") {
      s.typed++;
      s.unassisted += Number(right && !help);
    }
    // Keep one review per decision across multiple attempts, in arrival order.
    // Strategy selection precedes the branch, so either route can clear it.
    const tag = kind === "method" ? kind : kind + ":" + route + ":" + index;
    s.pending ??= {};
    if (!right) {
      s.misses++;
      if (s.errors[tag]) s.repeats++;
      s.errors[tag] = (s.errors[tag] || 0) + 1;
      s.pending[tag] = { seed: ex.seed, route, index, kind, error };
    } else if (!help) delete s.pending[tag];
    s.review = Object.values(s.pending)[0];
    try {
      (StepUp.store ?? localStorage).setItem(key, JSON.stringify(skills));
    } catch {}
  }
  function recommend(pool = templates) {
    const weak = pool
      .filter((t) => skills[t.id]?.review)
      .sort((x, y) => stats(x.id).score - stats(y.id).score)[0];
    if (weak) {
      const base = templates.find((t) => t.id === prerequisites[weak.id]);
      if (base && stats(weak.id).repeats && stats(base.id).score < 60)
        return [
          base,
          "Repeated misses on " +
            weak.topic +
            ". Revisit the prerequisite first.",
        ];
      return [weak, "Retry a missed decision with new values."];
    }
    const due = pool.find((t) => stats(t.id).age >= 1);
    if (due) return [due, "Check recall after a day away."];
    const tried = pool.filter((t) => skills[t.id]);
    const recent = tried.sort(
      (x, y) => skills[y.id].last - skills[x.id].last,
    )[0];
    if (recent && !stats(recent.id).typed && stats(recent.id).n >= 3)
      return [
        recent,
        "Try solving with typed answers after choosing a strategy.",
        "Independent Practice",
      ];
    if (recent && stats(recent.id).score < 55)
      return [
        recent,
        "Build fluency with a new seed. Try a move without hints.",
      ];
    if (recent && !stats(recent.id).typed)
      return [
        recent,
        "Try this skill without answer choices to check independent reasoning.",
        "Independent Practice",
      ];
    const rank = recent ? Math.min(4, levels.indexOf(recent.level) + 1) : 0;
    const next =
      pool.find((t) => t.level === levels[rank] && !skills[t.id]) ||
      pool.find((t) => !skills[t.id]);
    return next
      ? [next, "Practice a new structure at the next available level."]
      : [
          tried.at(-1),
          "Revisit the least recently practiced skill with different values.",
          "Independent Practice",
        ];
  }
  function nextSeed(id) {
    const s = stats(id);
    return Number.isInteger(s.lastSeed) ? (s.lastSeed + 1) % 25 : s.n % 25;
  }
  function milestones(rows) {
    const evidence = new Map();
    for (const r of rows) {
      if (
        r.mode !== "Independent Practice" ||
        !r.done ||
        !StepUp.independence.qualifies(r) ||
        !r.moves
      )
        continue;
      if (!evidence.has(r.id)) evidence.set(r.id, new Set());
      evidence.get(r.id).add(r.seed);
    }
    return templates.filter(
      (t) => evidence.get(t.id)?.size >= 2 && stats(t.id).score >= 70,
    );
  }
  return { stats, record, recommend, prerequisites, nextSeed, milestones };
})();
