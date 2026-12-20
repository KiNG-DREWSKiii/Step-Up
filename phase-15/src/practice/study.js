// Rush uses authored recognition prompts. It never writes to mastery or ratings.
StepUp.study = (() => {
  const { templates, levels, generate } = StepUp.practice;
  const decks = {
    "Integration Rush":
      "primitive substitution parts fractions half-angle trig-sub tail repeated logparts odd-sine improper",
    "Differential Equation Rush":
      "blowup forcing oscillator laplace reciprocal double-root modes",
    "Fourier and Laplace Rush": "laplace harmonics alias cascade phase",
    "Circuit Rush": "ohm node loading discharge inductive impedance resonance",
    "Physics Rush":
      "trajectory collision torque impact stored induction interference lens flux sphere",
    "Algorithm Rush":
      "recurrence inversions routing knapsack prefix greedy amortized",
    "Mixed Mathematical Tactics": templates.map((t) => t.id).join(" "),
  };
  function round(deck, random = Math.random) {
    const pool = decks[deck].split(" ").map(StepUp.training.find);
    const pick = (items) => items[Math.floor(random() * items.length)];
    const ranks = [...new Set(pool.map((t) => levels.indexOf(t.level)))].sort();
    const seen = new Set();
    return Array.from({ length: 10 }, (_, i) => {
      const rank = ranks[Math.floor((i * ranks.length) / 10)];
      const t = pick(pool.filter((t) => levels.indexOf(t.level) === rank));
      let seed = Math.floor(random() * 25);
      while (seen.has(t.id + seed)) seed = (seed + 1) % 25;
      seen.add(t.id + seed);
      const ex = generate(t.id, seed);
      return {
        ex,
        options:
          random() < 0.5
            ? [pick(ex.methods), ex.trap]
            : [ex.trap, pick(ex.methods)],
      };
    });
  }
  // Parallel forms use the same operation counts and units within each pair.
  const item = (topic, problem, answer, why) => ({
    topic,
    problem,
    answer: String(answer),
    why,
  });
  const forms = [
    [
      item(
        "Integration",
        "Find ∫₀¹ 2x(x²+2)² dx.",
        19 / 3,
        "With u = x² + 2 integrate u² from 2 to 3.",
      ),
      item(
        "Circuits",
        "Two ideal resistors of 2 Ω and 4 Ω in series span a 9 V source. Find the drop across 4 Ω in volts.",
        6,
        "Multiply 9 by the divider fraction 4/6.",
      ),
      item(
        "Momentum",
        "A 2 kg cart at 6 m/s sticks to a stationary 4 kg cart. With negligible external impulse, find their speed in m/s.",
        2,
        "Divide total momentum 12 by the combined mass 6.",
      ),
    ],
    [
      item(
        "Integration",
        "Find ∫₀¹ 2(1−x)(4−(1−x)²)² dx.",
        37 / 3,
        "With u = 4 − (1−x)² integrate u² from 3 to 4.",
      ),
      item(
        "Circuits",
        "A +12 V node feeds a 6 Ω resistor followed by a 2 Ω resistor to ground. Find the junction voltage relative to ground in volts.",
        3,
        "The lower resistor gets the fraction 2/8 of 12 V.",
      ),
      item(
        "Momentum",
        "A stationary 3 kg sled catches a 1 kg parcel moving horizontally at 12 m/s. With negligible external horizontal impulse, find their common horizontal speed in m/s.",
        3,
        "The parcel brings 12 kg m/s to a combined mass of 4 kg.",
      ),
    ],
  ];
  // A seed change reduces simple answer recall. It cannot guarantee novelty.
  function followUps(rows, now = Date.now()) {
    const latest = new Map(),
      delayed = [];
    const due = (row, time) =>
      row &&
      Number.isInteger(row.seed) &&
      Number.isFinite(row.finishedAt) &&
      row.finishedAt >= row.time &&
      time - row.finishedAt >= 86400000;
    for (const row of rows) {
      if (row.mode !== "Independent Practice") continue;
      const previous = latest.get(row.id);
      if (
        due(previous, row.time) &&
        Number.isInteger(row.seed) &&
        previous.seed !== row.seed
      )
        delayed.push(row);
      if (row.done) latest.set(row.id, row);
    }
    return {
      delayed,
      ready: [...latest.values()].filter((row) => due(row, now)),
    };
  }
  function measures(rows) {
    const sum = (k, list = rows) => list.reduce((n, r) => n + r[k], 0);
    const independent = rows.filter((r) => r.mode === "Independent Practice");
    const { delayed } = followUps(independent);
    const success = (list) => [
      list.filter((r) => StepUp.independence.qualifies(r)).length,
      list.length,
    ];
    return {
      "First attempts correct": [sum("correct"), sum("moves")],
      "First attempts with hints": [sum("hints"), sum("moves")],
      "Unaided technique recognition": [sum("recognized"), sum("methods")],
      "Independent solutions without retries or help": success(independent),
      "Delayed independent success (24h+)": success(delayed),
      "Completed sessions": [rows.filter((r) => r.done).length, rows.length],
    };
  }
  // First recorded encounter with a different structure sharing a tactic.
  function transfer(rows) {
    const seen = new Set(),
      prior = new Map(),
      groups = [
        [0, 0],
        [0, 0],
      ];
    for (const row of rows) {
      const t = StepUp.training.find(row.id);
      if (!t || !row.moves || row.mode === "Exam Mode") continue;
      const tags = StepUp.training.tags(t);
      const last = tags
        .map((tag) => prior.get(tag.name))
        .filter(Boolean)
        .sort((a, b) => b.finishedAt - a.finishedAt)[0];
      if (
        !seen.has(row.id) &&
        last &&
        row.mode === "Independent Practice" &&
        row.time >= last.finishedAt
      ) {
        const pair = groups[Number(last.hints > 0)];
        pair[1]++;
        if (StepUp.independence.qualifies(row)) pair[0]++;
      }
      seen.add(row.id);
      if (row.done && row.finishedAt)
        for (const tag of tags) prior.set(tag.name, row);
    }
    return groups;
  }
  return { transfer, decks, round, forms, measures, followUps };
})();
