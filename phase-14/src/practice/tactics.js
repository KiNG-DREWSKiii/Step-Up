StepUp.training = (() => {
  const { templates } = StepUp.practice;
  const find = (id) =>
    templates.find((t) => t.id === id) ??
    StepUp.capstones?.find((t) => t.id === id);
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
    "half-angle odd-sine harmonics conjugate removable sidebands",
  );
  tactic(
    "Decomposition",
    "Several poles or modes contribute independently.",
    "Dropping a repeated pole or the polynomial part.",
    "1/((s+a)(s+b)) = (1/(s+a)−1/(s+b))/(b−a) for a≠b",
    "fractions division cascade modes double-root zero residue",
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
    "laplace cascade phase oscillator double-root gain impedance closed-loop",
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
    "discharge ohm stored per-unit interference flux bernoulli propagation wye entropy",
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
  tactic(
    "Local linearization",
    "Follow how a small change propagates through a slope, a nested function or an update.",
    "Using the outer derivative without the inner rate.",
    "(f∘g)′(x)=f′(g(x))g′(x).",
    "chain tangent interpolation gradient backprop newton",
  );
  tactic(
    "Product rule and its inverse",
    "A product changes through both factors. In integrals, shifting a derivative can simplify the expression.",
    "Losing the boundary term or the minus sign.",
    "∫u dv = uv − ∫v du.",
    "parts repeated cyclic logparts improper forcing",
  );
  tactic(
    "Projection and orientation",
    "Resolve a vector onto a direction or orient a surface before integrating.",
    "Substituting total magnitude for the relevant component.",
    "The signed component along a unit vector u is v·u.",
    "dot projection directional work torque stokes induction area singular",
  );
  tactic(
    "Balance and constraints",
    "Write a balance law, identify what enters and leaves, then solve for the unknown.",
    "Assuming a term vanishes without checking the physical regime.",
    "At a node in a lumped circuit, the signed sum of currents is zero.",
    "node diode inverter resonance lagrange carnot collision divergence circulation",
  );
  tactic(
    "Conditional counting",
    "Decide which outcomes remain possible after conditioning or assigning earlier choices.",
    "Using the original denominator after the sample space changes.",
    "P(A∩B)=P(A)P(B given A) for P(A)>0.",
    "ordered draws waiting binomial posterior fscore union bipartite",
  );
  tactic(
    "Normalization and rates",
    "Rescale to a reference level or compare measurements on a common scale.",
    "Confusing a ratio with its logarithm or a variance with a standard deviation.",
    "Standardization gives (x−μ)/σ when σ>0.",
    "variance z-score logit capacity wavefunction per-unit",
  );
  tactic(
    "Quotients and remainders",
    "Identify full blocks and the offset that remains.",
    "Confusing the block number with the location inside a block.",
    "For positive d, n=d⌊n/d⌋+r with 0≤r<d.",
    "remainder stride indexing cache probing signed counter alias",
  );
  tactic(
    "Counting work",
    "Track the cost of each layer, repeated call or operation.",
    "Counting the final index as the number of iterations.",
    "For a nonempty ideal pipeline, cycles = depth + instruction count − 1.",
    "recursive fifo tree pipeline adder prefix amortized",
  );
  tactic(
    "Comparing feasible solutions",
    "Compare legal decompositions into smaller problems before choosing one.",
    "Assuming a locally cheap step gives the best complete answer.",
    "For a reachable non-source vertex, shortest distance is the minimum predecessor distance plus the connecting edge cost over all incoming edges.",
    "knapsack routing greedy loading",
  );
  tactic(
    "Support and integration bounds",
    "Draw where both factors are nonzero before choosing the limits.",
    "Using the full interval when the second function cuts it short.",
    "The common interval runs from the larger lower bound to the smaller upper bound, if these bounds are ordered.",
    "triangle shift overlap polar logparts",
  );
  tactic(
    "State and ownership",
    "Which quantities belong to each object before the next operation?",
    "Updating an unrelated object or reusing a discarded entry.",
    "Write the state before and after one operation.",
    "scope round-robin splice-list sift edges breadth binary-locate gates",
  );
  tactic(
    "Weighted inputs",
    "Which inputs contribute to the measured output, and with what weights?",
    "Ignoring the scale or sign of an input.",
    "Form a sum of weighted contributions before interpreting it.",
    "fit loss matvec divider",
  );
  tactic(
    "Boundaries and scale",
    "Which interval or scale controls the result?",
    "Using an endpoint without checking the domain.",
    "Apply the same change of variable to both endpoints.",
    "bounds geometric interval warp spectrum",
  );
  tactic(
    "Decompose a system",
    "Can contributions be solved separately?",
    "Combining nonlinear outputs too early.",
    "Check reconstructed quantities against the original constraints.",
    "span decouple payout mesh sources damping phasor",
  );
  tactic(
    "Prefix invariants",
    "What remains true after each pass?",
    "Counting a final state twice.",
    "Prove the empty case and preserve the claim through one update.",
    "branch stack invariant",
  );
  tactic(
    "Witness and count",
    "Which objects actually satisfy the condition?",
    "Counting ineligible cases.",
    "Restrict the domain before counting.",
    "implication blocks endpoints mutation deleted",
  );
  tactic(
    "Eliminate a constraint",
    "Which relation removes an unknown?",
    "Forgetting a constraint after substitution.",
    "Reconstruct and check the original equations.",
    "optimize sector orthogonal potential seriesode ports state locus",
  );
  tactic(
    "Identify the scale",
    "What does the requested quantity measure?",
    "Combining incompatible units or denominators.",
    "Check the scale before interpreting a statistic or output.",
    "joint student watts pid",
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
  const tags = (t) =>
    motifs.filter(
      (m) =>
        m.items.includes(t) ||
        t?.skills?.some((id) => m.items.includes(find(id))),
    );
  return { find, motifs, tags, sequences };
})();
