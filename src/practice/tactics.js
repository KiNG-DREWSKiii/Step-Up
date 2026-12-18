StepUp.training = (() => {
  const { templates } = StepUp.practice;
  const find = (id) => templates.find((t) => t.id === id);
  const motifs = [];
  function tactic(name, cue, trap, identity, ids) {
    const items = ids.split(" ").map(find);
    if (items.includes(undefined)) throw Error(name);
    motifs.push({ name, cue, trap, identity, items });
  }
  tactic(
    "Substitution",
    "Look for an inner derivative or a reciprocal that linearizes an equation.",
    "Keeping the original bounds after changing variables.",
    "du=g′(x) dx",
    "substitution nested logparts trig-sub reciprocal blowup",
  );
  tactic(
    "Intermediate transformations",
    "A direct expression hides a simpler state or recurrence.",
    "Forgetting to undo a shift.",
    "If T′=2T+1 is the update, then T′+1=2(T+1).",
    "recurrence forcing double-root logparts nested division",
  );
  tactic(
    "Hidden identities",
    "Look for paired squares, conjugates or harmonics.",
    "Squaring a sum term by term.",
    "sin² x + cos² x = 1",
    "half-angle odd-sine harmonics conjugate removable",
  );
  tactic(
    "Decomposition",
    "Several poles or modes contribute independently.",
    "Dropping a repeated pole or the polynomial part.",
    "1/((s+a)(s+b)) = (1/(s+a)−1/(s+b))/(b−a) for a≠b",
    "fractions division cascade modes double-root zero",
  );
  tactic(
    "Symmetry",
    "Identify quantities unchanged by rotation or exchange.",
    "Assuming a field is constant on an arbitrary surface.",
    "For radial E on a centered sphere, flux = 4πr²E.",
    "sphere flux polar basis prefix",
  );
  tactic(
    "Change of basis",
    "Choose directions that uncouple the action of an operator.",
    "Changing coordinates without transforming back.",
    "A = PDP⁻¹ implies Aⁿ = PDⁿP⁻¹.",
    "basis eigendirection projection expectation harmonics",
  );
  tactic(
    "Coordinate transformations",
    "A radial or directional constraint suggests adapted axes.",
    "Omitting the scale factor or normalizing incorrectly.",
    "dA=r dr dθ in polar coordinates.",
    "polar stokes directional projection sphere",
  );
  tactic(
    "Domain transformations",
    "Differentiation in time can become multiplication in frequency.",
    "Losing initial terms or ignoring the region of convergence.",
    "ℒ{y′}=sY−y(0) for a one-sided transform with regular initial data.",
    "laplace cascade phase oscillator double-root gain",
  );
  tactic(
    "Invariants",
    "Track a quantity preserved across an update, collision or circuit junction.",
    "Checking one example in place of proving preservation.",
    "Total momentum is constant when net external impulse is zero.",
    "prefix amortized inversions collision impact node",
  );
  tactic(
    "Boundary and initial conditions",
    "Determine free coefficients or the support of an integral.",
    "Using the final state as the initial state.",
    "For y′=−ky, y(t)=y(0) exp(−kt).",
    "double-root oscillator modes discharge inductive wavefunction shift overlap",
  );
  tactic(
    "Reverse reasoning",
    "Start from the target constraint and solve backward.",
    "Assuming the inverse exists in every case.",
    "At an interior differentiable extremum f′=0. Verify the sign change.",
    "trajectory zero loading lens splice eigendirection",
  );
  tactic(
    "Dimensional analysis",
    "Check scales and prefixes before substituting numbers.",
    "Squaring a quantity without squaring its unit conversion.",
    "Ω·F=s and V/Ω=A.",
    "discharge ohm stored per-unit interference flux bernoulli",
  );
  tactic(
    "Verification",
    "Try a boundary case, a counterexample or substitution in the original equation.",
    "Treating a necessary condition as sufficient.",
    "A single counterexample refutes a universal statement.",
    "greedy prefix routh saturation elimination primitive reciprocal",
  );
  tactic(
    "Approximation and limiting behavior",
    "Check what vanishes and what survives at a limit.",
    "Exchanging a divergent limit and an algebraic operation.",
    "For p>1, ∫₁^∞ x^(−p) dx=1/(p−1).",
    "tail improper repeated cyclic rectangles taylor newton quadrature gain",
  );
  const sequences = [
    [
      "substitution",
      "parts",
      "logparts",
      "fractions",
      "division",
      "odd-sine",
      "improper",
      "repeated",
      "cyclic",
    ],
    [
      "blowup",
      "reciprocal",
      "forcing",
      "modes",
      "double-root",
      "oscillator",
      "laplace",
    ],
    ["elimination", "projection", "eigendirection", "basis", "singular"],
    ["ohm", "node", "loading", "discharge", "inductive"],
    ["impedance", "resonance"],
    ["overlap", "shift", "harmonics", "cascade", "phase", "alias"],
    ["flux", "sphere", "stokes", "propagation"],
    ["trajectory", "collision", "impact", "torque"],
    ["fifo", "probing", "tree", "amortized"],
    ["inversions", "prefix", "routing", "greedy", "knapsack"],
  ].map((ids) => ids.map(find));
  const tags = (t) => motifs.filter((m) => m.items.includes(t));
  return { find, motifs, tags, sequences };
})();
