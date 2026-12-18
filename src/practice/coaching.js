StepUp.coaching = (() => {
  // Ask for a structural observation first. Keep worked arithmetic for feedback.
  const cues = {
    "summit-dose": [
      "How does the rate decay at late times?",
      "Use a common finite cutoff before taking any limits. Which terms cancel?",
    ],
    "summit-ramp": [
      "Does the equilibrium stay fixed as time passes?",
      "Compare the actual temperature with the moving target. What initial condition does their difference satisfy?",
    ],
    "summit-mix": [
      "What does the filter do to equal and opposite inputs?",
      "Track the sum and difference of the two channels separately, then reconstruct the first channel.",
    ],
    "summit-filter": [
      "Which frequency components survive a full-period average of the square?",
      "Evaluate the gain separately at each frequency. Test the cross term for orthogonality.",
    ],
    "summit-charge": [
      "Which branches still conduct after a long wait?",
      "Separate the limiting voltage from the time constant. What resistance does the capacitor see with the source shorted?",
    ],
    "summit-field": [
      "Which charge contributes to the radial field inside the sphere?",
      "Distinguish enclosed charge from total charge. Check the sign of the potential change along an outward path.",
    ],
    "summit-cart": [
      "When does the relevant conservation law change?",
      "Separate the sticking collision from the flight. Which component of velocity is shared across the transition?",
    ],
    "summit-network": [
      "Must the cheapest original route still win?",
      "Compare each path with the coupon applied to its largest edge. Can you justify that choice?",
    ],
    logparts: [
      "Which factor could simplify when differentiated?",
      "Compare the factor beside the logarithm with the derivative of its argument.",
    ],
    "odd-sine": [
      "Which trigonometric factor has odd degree?",
      "Reserve one sine for a differential. Express the remaining pair using cosine.",
    ],
    improper: [
      "Which endpoint needs a limit? What might compete with the decay?",
      "Keep the upper bound finite until you have bounded the logarithmic boundary term.",
    ],
    reciprocal: [
      "At which values does growth stop?",
      "Check the initial value against both equilibria before dividing by the growth factors.",
    ],
    "double-root": [
      "How many distinct roots does the characteristic polynomial have?",
      "Test whether your two solutions are linearly independent before fitting the initial data.",
    ],
    modes: [
      "What must happen to the response at time zero?",
      "Compare the decay of the forcing term with that of the unforced system. Fit their amplitudes together.",
    ],
    cascade: [
      "Which time intervals can contribute to a causal response?",
      "Factor the denominator and relate each pole to one decaying exponential. Check the response just after the impulse.",
    ],
    phase: [
      "Does this system lead or lag at positive frequency?",
      "Locate the complex denominator in the plane before taking its reciprocal.",
    ],
    impact: [
      "Where does the physical process change? Sketch the two stages.",
      "Use the velocity just after sticking as the initial condition for the spring. Check which mass is moving.",
    ],
    collision: [
      "Which quantities can change when the bodies stick?",
      "Find a common velocity before comparing the two kinetic energies.",
    ],
    prefix: [
      "What claim would need to remain true after every iteration?",
      "Compare successive totals with the amount added in a single iteration.",
    ],
    knapsack: [
      "Can you take a fraction of an item?",
      "List each feasible subset before comparing the values.",
    ],
    routing: [
      "Does the fewest edges guarantee the lowest cost?",
      "Keep a running distance for every reachable vertex and compare arrivals.",
    ],
    ohm: [
      "How should current change if resistance increases?",
      "Check the powers of ten in kilohms and milliamps before calculating.",
    ],
  };
  function hint(s) {
    const pair = cues[s.ex.id];
    if (s.hint === 1) {
      if (s.kind === "visual")
        return "Predict the direction of change before moving the slider. Which part of the model should stay fixed?";
      if (s.index < 0 || s.index === 0)
        return (
          pair?.[0] ||
          "Name the target and the information you can use. Which operation preserves the stated conditions?"
        );
      return s.step.unit
        ? "What combination of known quantities has units of " +
            s.step.unit +
            "? Check its sign and scale."
        : "Read the last accepted move. Which term can you now eliminate or evaluate?";
    }
    if (s.index < 0)
      return (
        pair?.[1] || "Recall " + s.ex.template.prerequisite + ". " + s.ex.rule
      );
    return s.ex.rule;
  }
  const sequences = {
    "Calculus II": ["logparts", "odd-sine", "improper"],
    "Differential Equations": ["reciprocal", "double-root", "modes"],
    "Signals and Systems": ["shift", "phase", "cascade"],
    "Physics I: Mechanics": ["trajectory", "collision", "impact"],
    Algorithms: ["routing", "prefix", "greedy"],
  };
  function paper(course, pool) {
    const ids = sequences[course];
    if (!ids) return null;
    const items = ids.map((id) => pool.find((t) => t.id === id));
    return items.every(Boolean) ? items : null;
  }
  return { hint, paper };
})();
