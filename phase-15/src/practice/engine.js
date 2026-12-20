StepUp.practice = (() => {
  const levels = [
    "Foundation",
    "Application",
    "Intermediate",
    "Exam",
    "Mastery",
  ];
  const templates = [];
  // Seed is a stable index into the Cartesian product. No hidden random draws.
  function generate(id, seed) {
    const template =
      templates.find((t) => t.id === id) ??
      StepUp.capstones?.find((t) => t.id === id);
    if (!template || !Number.isInteger(seed) || seed < 0 || seed >= 25)
      throw RangeError("Unknown exercise");
    const a = 2 + (seed % 5),
      b = 7 + Math.floor(seed / 5);
    const [problem, method, trap, rule, moves, alternate] = template.build(
      a,
      b,
    );
    const other = alternate ?? StepUp.alternatives[id]?.(a, b, moves);
    const routes = [{ method, moves }, ...(other ? [other] : [])];
    const paths = routes.map((route) =>
      route.moves.map(([q, answer, wrong, why, unit = ""]) => {
        const constant = String(answer).endsWith("+C");
        const step = {
          q,
          answer: String(answer).replace(/\+C$/, ""),
          constant,
          exact: [
            "tree",
            "greedy",
            "amortized",
            "prefix",
            "basis",
            "ordered",
            "recurrence",
            "inversions",
            "signed",
            "indexing",
            "adder",
            "counter",
            "stride",
            "recursive",
            "remainder",
            "pipeline",
            "cache",
            "fifo",
            "probing",
            "knapsack",
            "round-robin",
            "splice-list",
            "sift",
            "edges",
            "breadth",
            "binary-locate",
            "gates",
            "branch",
            "stack",
            "invariant",
            "implication",
            "blocks",
            "endpoints",
            "mutation",
            "deleted",
            "routing",
            "bipartite",
            "union",
          ].includes(id),
          why,
          unit,
        };
        const choices = [
          answer,
          wrong,
          ...(constant
            ? [step.answer]
            : [
                ...(step.exact
                  ? [Number(answer) + 1, Math.max(0, Number(answer) - 1)]
                  : []),
                ...(unit && Number(answer) > 0 ? [Number(answer) * 2] : []),
                -Number(answer),
                Number(answer) * 2,
                Number(answer) / 2,
                Number(answer) + 1,
                Number(answer) - 1,
                Number(answer) + 2,
              ]),
        ];
        step.options = [];
        for (const item of choices) {
          const option = String(item);
          if (step.options.length === 3) break;
          const reference = {
            answer: option.replace(/\+C$/, ""),
            constant: option.endsWith("+C"),
          };
          if (
            step.options.some((other) => StepUp.answers.match(other, reference))
          )
            continue;
          step.options.push(option);
        }
        if (
          step.options.length !== 3 ||
          step.options.filter((x) => StepUp.answers.match(x, step)).length !== 1
        )
          throw Error(id + " ambiguous choices");
        return step;
      }),
    );
    return {
      graph: StepUp.graph(routes, paths),
      template,
      id,
      seed,
      a,
      b,
      problem,
      rule,
      trap,
      paths,
      methods: routes.map((r) => r.method),
    };
  }
  function register(
    id,
    topic,
    course,
    unit,
    level,
    prerequisite,
    build,
    model,
  ) {
    if (
      templates.some((t) => t.id === id) ||
      !StepUp.curriculum.courses[course]?.includes(unit) ||
      !levels[level - 1]
    )
      throw Error(id);
    templates.push({
      topic,
      id,
      course,
      unit,
      level: levels[level - 1],
      prerequisite,
      build,
      model,
    });
  }
  return { levels, register, templates, generate };
})();
