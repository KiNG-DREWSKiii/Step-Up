// These are descriptions of recorded actions, never a grade for open prose.
StepUp.independence = (() => {
  const plans = {
    logparts: [
      [
        "Replace x² by u and map both limits",
        "Integrate ln u by parts",
        "Evaluate the transformed boundary difference",
      ],
      [
        "Differentiate the logarithm in parts",
        "Integrate the remaining multiple of x",
        "Combine with the original boundary term",
      ],
    ],
    division: [
      [
        "Extract the polynomial part",
        "Resolve the proper fraction into simple poles",
        "Integrate each term between the original limits",
      ],
    ],
    sphere: [
      [
        "Choose a concentric Gaussian surface",
        "Count charge only inside that radius",
        "Divide the enclosed charge by permittivity and area",
      ],
      [
        "Write radial divergence in spherical coordinates",
        "Integrate the source weighted by r²",
        "Enforce a finite field at the origin",
      ],
    ],
    invariant: [
      [
        "State the completed prefix count",
        "Add one pass and verify preservation",
        "Compare terminal counts at both bounds",
      ],
    ],
    seriesode: [
      [
        "Expand both sides about zero",
        "Shift indices to match powers",
        "Propagate the recurrence from the given value",
      ],
      [
        "Separate and integrate near zero",
        "Normalize the exponential at zero",
        "Collect the fourth power in its expansion",
      ],
    ],
    optimize: [
      [
        "Express length using the budget",
        "Differentiate the feasible area",
        "Check the interior maximum against the endpoints",
      ],
      [
        "Group costs by direction",
        "Bound the product at fixed total cost",
        "Check equality is feasible and convert to area",
      ],
    ],
    mesh: [
      [
        "Orient both currents clockwise",
        "Balance voltage drops around each loop",
        "Subtract currents in the common branch",
      ],
      [
        "Combine the two return resistors in parallel",
        "Find the current through the private source branch",
        "Divide it between the returns",
      ],
    ],
    span: [
      [
        "Resolve in Cartesian components",
        "Add and subtract the equations",
        "Square and sum the two coefficients",
      ],
      [
        "Check that the directions are perpendicular",
        "Find their common squared length",
        "Divide the original squared norm by this scale",
      ],
    ],
    forcing: [
      [
        "Find the constant equilibrium",
        "Evolve the initial deviation exponentially",
        "Restore the equilibrium level",
      ],
      [
        "Choose the factor that creates a product derivative",
        "Integrate the weighted source from zero",
        "Undo the factor with the initial value included",
      ],
    ],
  };
  function match(ex, picks) {
    if (picks.length !== 3) return null;
    return (
      ex.graph.nodes.start.edges.find((e) =>
        plans[ex.id]?.[e.route]?.every((label, i) => label === picks[i]),
      ) ?? null
    );
  }
  function classify(s, prior) {
    const first = s.log.filter((x) => x.first),
      typed = first.filter((x) => x.kind === "typed");
    const replay = prior.some(
      (r) =>
        r.time !== s.time &&
        (r.moves || r.planFirst !== undefined || r.assisted) &&
        r.id === s.ex.id &&
        r.seed === s.ex.seed,
    );
    const assisted = !!(
      s.conceptUsed ||
      s.usedTool ||
      s.hint ||
      s.planMiss ||
      s.log.some((x) => x.help)
    );
    return {
      replay,
      assisted,
      typedMoves: typed.length,
      typedFirst: typed.filter((x) => x.right && !x.help).length,
      corrected: s.log.filter((x) => !x.first && x.status === "correct").length,
      planned: s.planRoute != null,
      planFirst: s.planFirst,
      reflection: !!s.reflection?.trim(),
      unassisted: !assisted && first.every((x) => x.right),
    };
  }
  const qualifies = (r) =>
    r.done &&
    r.unassisted &&
    !r.replay &&
    r.mode === "Independent Practice" &&
    (r.typedMoves === undefined || r.typedMoves > 0);
  return { plans, match, classify, qualifies };
})();
