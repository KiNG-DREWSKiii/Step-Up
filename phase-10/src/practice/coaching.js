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
  // These prompts describe the structure, never interpolate a keyed result.
  const lessons = {
    substitution: [
      "Which expression appears inside the power? Compare its derivative with the factor outside.",
      "A chain rule read backwards can replace both the inner expression and its differential.",
      "Expanding is possible, but the number of terms grows with the exponent. A change of variable leaves a single power.",
      "Set u equal to the base. Map both endpoints through u, then integrate the power in u. For exponent −1 use a logarithm instead.",
    ],
    parts: [
      "Where could you find a second factor beside the logarithm?",
      "A constant can be the factor you integrate while the logarithm is differentiated.",
      "Differentiation turns a logarithm into a reciprocal. Multiplication by the new linear factor cancels that denominator on this positive interval.",
      "Write u = ln x and dv = dx. Evaluate uv at both ends before subtracting the integral of v du. Keep the original multiplier.",
    ],
    fractions: [
      "Which denominator factors vanish at different points?",
      "Distinct linear factors suggest a sum of simple fractions.",
      "Clearing the denominator creates a polynomial identity. Testing its roots isolates coefficients even though the original fraction is undefined there.",
      "Check the degree first. Give each simple factor a constant numerator, clear denominators and solve one coefficient at a time.",
    ],
    harmonics: [
      "Which frequencies make whole cycles in the stated interval?",
      "Look for orthogonality when you average the product of different harmonics.",
      "Over a common period positive and negative contributions from each nonconstant harmonic balance. A shorter interval may leave a residual.",
      "Expand the square. Rewrite the mixed product using sum and difference frequencies, then average each squared term separately.",
    ],
    eigendirection: [
      "Which component of the input vector is already fixed?",
      "For an eigenvector a single scalar must scale both components.",
      "A triangular matrix lets one row determine the scale before you solve the other. Computing a whole characteristic polynomial is optional.",
      "Write Av = λv. Compare the bottom components first and substitute that scale into the top equation.",
    ],
    basis: [
      "What stays the same if the two coordinates trade places?",
      "Equal and opposite coordinate pairs give two useful directions.",
      "The symmetric matrix scales these directions without mixing them. Repeated multiplication works too, but hides what happens at high powers.",
      "Apply the matrix once to each direction. Decompose the input, raise each scale to the required power and recombine.",
    ],
    node: [
      "Imagine a test voltage at the junction. Which branches carry current away?",
      "A steady junction cannot keep accumulating charge.",
      "Writing every branch with the same outward sign makes an incoming current negative. A divider shortcut needs the correct load.",
      "Write each current as the node voltage minus its neighbor, divided by the branch resistance. Sum to zero and collect voltage terms.",
    ],
    flux: [
      "What changes when you rotate around the line or slide along it?",
      "An infinite uniform line has cylindrical symmetry.",
      "On a coaxial cylinder the field is normal to the wall and tangent to the caps. A finite wire would lose that symmetry.",
      "Choose a cylinder of convenient length. Equate radial field times wall area to enclosed charge divided by permittivity.",
    ],
    forcing: [
      "Which part of this equation would remain if the input vanished?",
      "A linear response can be split into a forced part and a free part.",
      "The free solution lets you fit the initial condition without changing the forcing. A trial term that already solves the homogeneous equation needs adjustment.",
      "Solve the homogeneous equation, find a particular solution, then apply the initial condition to their sum.",
    ],
    trajectory: [
      "At the highest point, which quantity changes sign?",
      "The direction of motion reverses while gravity keeps pulling downward.",
      "Velocity passes through zero at the peak. Acceleration does not. With no drag you can also trade kinetic energy for potential energy.",
      "Set the upward velocity v₀ − gt to zero and use that time in the height equation. Include the launch height.",
    ],
  };
  const reasons = {
    "summit-network":
      "A discount changes routes unequally. Settling each vertex only once can discard a more useful arrival with a coupon left.",
    "summit-dose":
      "The two tails can cancel after decomposition. Taking limits separately could lead to an undefined difference of infinities.",
    "summit-ramp":
      "The target moves at constant speed. Subtracting it makes the forcing in the lag equation constant.",
    "summit-field":
      "Spherical symmetry fixes the direction of the field. Outside shells contribute to potential but exert no net field inside.",
    "summit-cart":
      "Sticking dissipates kinetic energy. Momentum across contact and energy during free flight apply on different intervals.",
    "summit-mix":
      "A symmetric exchange treats equal inputs and opposing inputs separately. Repeated multiplication is a useful check for a small power.",
    "summit-filter":
      "A linear time-invariant filter scales and shifts each sinusoid independently. Different harmonics remain orthogonal over a common period.",
    "summit-charge":
      "The shunt changes both the final voltage and the decay rate. Using the series resistor alone misses the discharge path.",
    collision:
      "Sticking removes relative motion and dissipates energy, but internal forces cancel in the total impulse balance.",
    routing:
      "Once the shortest tentative distance is reached, nonnegative remaining edges cannot improve it. Negative edges invalidate this argument.",
    knapsack:
      "Choosing the best value per unit weight can leave unusable space when you cannot split an item.",
    cascade:
      "Each simple pole contributes a decaying mode. Repeated poles would require extra powers of time.",
    phase:
      "The denominator rotates a complex quotient in the opposite direction. A plain arctangent can lose quadrant information.",
  };
  function layers(ex) {
    const motif = StepUp.training.tags(ex.template)[0];
    const pair = cues[ex.id];
    return (
      lessons[ex.id] || [
        pair?.[0] ||
          "Before calculating, name the quantity you need. Which given condition would change it if removed?",
        pair?.[1] ||
          motif?.cue ||
          "Which given quantities belong to the same relationship?",
        reasons[ex.id] || ex.rule,
        "Try this starting move — " +
          ex.methods[0] +
          ". " +
          (motif
            ? "Watch for this trap — " + motif.trap
            : "Check the conditions before simplifying."),
      ]
    );
  }
  const names = ["Observe", "Recognize", "Reason", "Execute"];
  function hint(s) {
    const list = layers(s.ex);
    if (s.kind === "visual")
      return [
        "Predict which feature should move as you change the parameter.",
        "Compare the moving mark with the target, including its units.",
        list[2],
        "Try two neighboring positions. Which direction reduces the discrepancy?",
      ][s.hint - 1];
    if (s.index >= 0 && s.route > 0 && s.hint === 4)
      return (
        "On your chosen route, " +
        s.ex.methods[s.route] +
        ". " +
        s.step.q +
        " Write the defining relation before inserting values."
      );
    if (s.index > 0 && s.step) {
      if (s.hint === 1)
        return (
          "Look back at your last accepted line. " +
          (s.step.unit
            ? "Which combination gives " + s.step.unit + "?"
            : "Which quantities are now known?")
        );
      if (s.hint === 4)
        return (
          s.ex.methods[s.route] +
          " — " +
          s.step.q +
          " Substitute your previous result before rounding. " +
          list[3]
        );
    }
    return list[s.hint - 1];
  }
  const library = {
    "Polynomial × exponential": [
      "Which factor loses a degree when you differentiate it?",
      "Try moving a derivative from the exponential to the polynomial.",
      "Integrating an exponential preserves its shape, while differentiating a polynomial eventually eliminates it.",
    ],
    "Repeated IBP": [
      "Count the degree of the polynomial before expanding anything.",
      "Each application of integration by parts can lower that degree.",
      "Keeping a table of signs and derivatives avoids losing a minus sign during the second pass.",
    ],
    "Distinct linear factors": lessons.fractions,
    "Composite power": lessons.substitution,
    "Exponential growth IVP": [
      "Is the rate proportional to the current amount?",
      "A constant relative growth rate suggests an exponential.",
      "Division by the unknown quantity can discard a zero solution. Check it separately against the initial value.",
    ],
    "Integrating factor IVP": [
      "What coefficient multiplies the unknown function after normalizing the derivative?",
      "Look for the two terms of a product derivative.",
      "The right multiplier turns the left side into a single derivative. Its own derivative must reproduce the coefficient term.",
    ],
    "Charging capacitor": [
      "What voltage can the capacitor have immediately after switching?",
      "Compare the initial voltage with the long-time limit.",
      "For finite current the voltage is continuous. The difference from equilibrium decays rather than jumping to zero.",
    ],
    "Constant force from rest": [
      "Do you know distance or time?",
      "Work relates displacement to kinetic energy.",
      "Only the component along displacement contributes. Work avoids solving for the elapsed time.",
    ],
    "Triangular matrix eigenvalues": [
      "Which entries are zero on one side of the diagonal?",
      "Subtracting a scalar identity preserves the triangular pattern.",
      "The determinant of a triangular matrix is a product. Look for factors that can vanish.",
    ],
    "First-order low-pass sinusoid": [
      "Separate the input frequency from its amplitude.",
      "A sinusoid at steady state keeps its frequency through a stable linear time-invariant filter.",
      "The complex gain encodes two effects. Its length changes amplitude while its angle shifts phase.",
    ],
    "Binary search trace": [
      "Are both ends of the current interval included?",
      "Sorted order lets a single comparison rule out a whole region.",
      "If the midpoint misses, it cannot remain in the next interval. Retaining it can prevent termination.",
    ],
    "Bayes with rare event": [
      "Which population is the question conditioning on?",
      "Draw branches for the event and its complement.",
      "A positive test can come from either branch. Counting only true positives gives the wrong denominator.",
    ],
    "Fixed bias and region check": [
      "Which device region does the proposed equation assume?",
      "Compare the predicted current with what the supply and load allow.",
      "The assumed region determines the equation. A result outside that region means you must change the model.",
    ],
    "Two-resistor loaded node": lessons.node,
    "Spherical charge symmetry": [
      "Which charge lies inside your chosen radius?",
      "A concentric Gaussian sphere makes the field magnitude constant across the surface.",
      "Gauss’s law counts enclosed charge. Using the whole charge inside the object changes the radial dependence.",
    ],
  };
  function fixed(b, i, n) {
    const guide = library[b.type];
    if (guide && n < 4) return guide[n - 1];
    if (n === 1 && i > 0)
      return "Read your last accepted line. What does it tell you about the next quantity?";
    return [
      "What are you solving for? Which information has already been used?",
      "Look for the relationship behind this step — " + b.type,
      "Why is this move allowed? Check the assumptions against the original question before simplifying.",
      b.tip,
    ][n - 1];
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
  return { hint, paper, names, fixed, layers };
})();
