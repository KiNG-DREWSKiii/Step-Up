// A node is the state BEFORE an answer. Only deliberately shared steps
// (same authored tuple) share a node. Equal numbers alone imply nothing.
StepUp.graph = function (routes, paths) {
  const nodes = { start: { edges: [] }, goal: { edges: [] } },
    keys = new Map();
  const states = routes.map(({ moves }, r) =>
    moves.map((move, i) => {
      if (!keys.has(move)) keys.set(move, r + "." + i);
      const id = keys.get(move);
      nodes[id] ??= { edges: [] };
      return id;
    }),
  );
  routes.forEach(({ method }, r) => {
    nodes.start.edges.push({
      label: method,
      to: states[r][0],
      route: r,
      index: 0,
    });
    states[r].forEach((id, i) => {
      const step = paths[r][i];
      nodes[id].edges.push({
        label: step.why,
        step,
        to: states[r][i + 1] ?? "goal",
        route: r,
        index: i + 1,
      });
    });
  });
  return { nodes, states };
};
