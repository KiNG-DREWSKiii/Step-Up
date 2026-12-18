// Shared steps are the same tuple objects on both paths. The learner can
// change strategy at a shared state without discarding accepted evidence.
(() => {
  const add = (id, topic, course, unit, level, pre, model, build) =>
    StepUp.practice.register(
      id,
      topic,
      course,
      unit,
      level,
      pre,
      (a, b) => {
        const [
          prompt,
          trap,
          rule,
          start,
          [method, ...left],
          [other, ...right],
          end,
        ] = build(a, b);
        return [
          prompt,
          method,
          trap,
          rule,
          [start, ...left, end],
          { method: other, moves: [start, ...right, end] },
        ];
      },
      model,
    );
  add(
    "logparts",
    "A logarithm inside a substitution",
    "Calculus II",
    "Integration by parts",
    4,
    "Logarithm laws",
    "bounds",
    (a, b) => [
      `Evaluate ∫₁^${a} ${b}x ln(x²) dx. Show how the limits and differential change, or identify the boundary term. Check the sign of your result.`,
      "Replace ln(x²) by (ln x)²",
      "On the positive interval ln(x²)=2 ln x. The inner square also has derivative 2x.",
      ["Value of the logarithm at the lower endpoint?", 0, 1, "ln 1=0."],
      [
        "Set u=x², then integrate ln u by parts",
        [
          "What is the transformed upper limit for u?",
          a * a,
          a,
          "Transform the upper endpoint as well as the differential.",
        ],
        ["Coefficient outside ∫ln u du?", b / 2, b, "dx times x becomes du/2."],
      ],
      [
        "Integrate by parts with the logarithm as the factor to differentiate",
        [
          "For dv=x dx, value of v at the upper endpoint with zero constant?",
          (a * a) / 2,
          a * a,
          "Integrate the linear factor.",
        ],
        [
          "Integral of v d(ln(x²)) before the outside scale?",
          (a * a - 1) / 2,
          (a * a) / 2,
          "The product reduces to x dx.",
        ],
      ],
      [
        "Original definite integral?",
        b * (a * a * Math.log(a) - (a * a - 1) / 2),
        b * a * a * Math.log(a),
        `The upper boundary contributes ${b}·${a}² ln(${a}). Subtract ${b} times the integral of x from 1 to ${a}. The original integrand is positive in the interior.`,
      ],
    ],
  );
  add(
    "odd-sine",
    "Power reduction and substitution",
    "Calculus II",
    "Trigonometric integrals",
    3,
    "Trigonometric identities",
    null,
    (a, b) => [
      `Evaluate ∫₀^(π/2) ${b} sin³ x cos^${a} x dx. Write a = ${a} for the cosine exponent.`,
      "Replace sin² by 1+cos²",
      "Keep one differential factor and rewrite the remaining square.",
      [
        "Value of cos x at the upper endpoint?",
        0,
        1,
        "At π/2 the horizontal component vanishes.",
      ],
      [
        "Use u=cos x and reverse bounds",
        [
          "After reversing the bounds, what is n in uᵃ − uⁿ?",
          a + 2,
          a + 1,
          "Multiply uᵃ by 1−u².",
        ],
      ],
      [
        "Use v=sin² x and integrate by parts",
        [
          "Exponent of 1−v after factoring out dv?",
          (a - 1) / 2,
          a / 2,
          "dv uses one factor each of sine and cosine.",
        ],
        [
          "Outside coefficient after substitution?",
          b / 2,
          b,
          "dv=2 sin x cos x dx. The remaining integral is ∫₀¹v(1−v)^p dv.",
        ],
      ],
      [
        "Integral?",
        (2 * b) / ((a + 1) * (a + 3)),
        b / (a + 1),
        "The difference of the two power integrals equals 2/((a+1)(a+3)). Equivalently ∫v(1−v)^p on [0,1] is 1/((p+1)(p+2)).",
      ],
    ],
  );
  add(
    "improper",
    "Convergence before evaluation",
    "Calculus II",
    "Improper integrals",
    5,
    "Power tails",
    null,
    (a, b) => [
      `Evaluate ∫₁^∞ ${b} ln(x)/x^${a} dx. Here a = ${a} is the denominator exponent. Justify convergence before removing the cutoff.`,
      "Treat infinity as a finite endpoint",
      "For a>1 the logarithm grows more slowly than every positive power. Compare with x^(-(a+1)/2).",
      [
        "Positive decay margin a−1?",
        a - 1,
        a,
        "A positive margin ensures the boundary logarithm times x^(1−a) tends to zero.",
      ],
      [
        "Integrate by parts at a finite cutoff",
        ["Limit of x^(1−a) ln x?", 0, 1, "Power decay dominates log growth."],
        [
          "Remaining integral of x^(−a) from one to infinity?",
          1 / (a - 1),
          1 / a,
          "Evaluate the negative power primitive.",
        ],
      ],
      [
        "Set u=ln x to obtain an exponential moment",
        [
          "Decay rate after including dx?",
          a - 1,
          a,
          "The Jacobian supplies exp u. The exponential moment converges.",
        ],
      ],
      [
        "Value?",
        b / (a - 1) ** 2,
        b / (a - 1),
        "The exponential first moment is the inverse rate squared. By parts, the inverse margin appears twice.",
      ],
    ],
  );
  add(
    "reciprocal",
    "Bernoulli substitution and equilibrium",
    "Differential Equations",
    "Separable equations",
    4,
    "Partial fractions",
    null,
    (a, b) => [
      `y′=${a}y(1−y), y(0)=1/${b}. Find y(1).`,
      "Divide by y(1−y) even for equilibrium data",
      "Initial data lie strictly between the equilibrium values. Uniqueness prevents crossing either equilibrium.",
      [
        "Upper equilibrium?",
        1,
        a,
        "The positive zero of the right side is one.",
      ],
      [
        "Separate and integrate using partial fractions",
        [
          "Initial odds y/(1−y)?",
          1 / (b - 1),
          1 / b,
          "The log odds grow linearly.",
        ],
        [
          "Odds at t=1?",
          Math.exp(a) / (b - 1),
          Math.exp(-a) / (b - 1),
          "Exponentiate the integrated equation.",
        ],
      ],
      [
        "Solve a linear equation for u=1/y",
        [
          "Initial deviation u(0)−1?",
          b - 1,
          b,
          "u′=a(1−u), so u−1 decays exponentially.",
        ],
      ],
      [
        "Value of y(1)?",
        1 / (1 + (b - 1) * Math.exp(-a)),
        1 / (1 + b * Math.exp(-a)),
        "Invert u or divide odds by one plus odds.",
      ],
    ],
  );
  add(
    "double-root",
    "Repeated root with initial velocity",
    "Differential Equations",
    "Second-order equations",
    4,
    "Initial conditions",
    null,
    (a, b) => [
      `y″+${2 * a}y′+${a * a}y=0, y(0)=1, y′(0)=${b}. Find y(1). In the solution write the repeated root as −a and initial velocity as b.`,
      "Use two constant multiples of the same exponential as independent solutions",
      "The characteristic polynomial is a perfect square. One solution needs an extra factor t.",
      ["Repeated characteristic root?", -a, a, "Factor as (r+a)²."],
      [
        "Use y=(C+Dt) exp(−at)",
        ["Coefficient D?", a + b, b, "The initial derivative is D−aC."],
      ],
      [
        "Transform the initial-value equation",
        [
          "Constant in the numerator of Y over (s+a)²?",
          b + 2 * a,
          b,
          "Include both derivative initial terms.",
        ],
        [
          "Coefficient of the double pole?",
          a + b,
          b + 2 * a,
          "Write s+2a+b as (s+a)+(a+b).",
        ],
      ],
      [
        "Value at one?",
        (1 + a + b) * Math.exp(-a),
        (1 + b) * Math.exp(-a),
        "Both inversions give exp(−at)(1+(a+b)t).",
      ],
    ],
  );
  add(
    "modes",
    "Forced response and transient cancellation",
    "Differential Equations",
    "Linear first-order equations",
    4,
    "Integrating factors",
    null,
    (a, b) => [
      `y′+${a}y=exp(−${b}t), y(0)=0. Evaluate y(1). Denote the two rates by a = ${a} and b = ${b}. Check the initial condition and long-time limit.`,
      "Drop the complementary solution because the initial value is zero",
      "The rates differ, so a nonresonant particular solution exists.",
      [
        "Positive rate gap?",
        b - a,
        a + b,
        "The forcing decays faster than the homogeneous solution.",
      ],
      [
        "Match exponential coefficients",
        [
          "Coefficient on exp(−bt)?",
          1 / (a - b),
          1 / (a + b),
          "Differentiate before matching coefficients.",
        ],
        [
          "Complementary amplitude?",
          1 / (b - a),
          0,
          "Initial cancellation requires opposite amplitudes.",
        ],
      ],
      [
        "Use an integrating factor",
        [
          "Value of exp(at)y at t=1?",
          (1 - Math.exp(a - b)) / (b - a),
          1 / (b - a),
          "Integrate exp((a−b)t) over the finite interval.",
        ],
      ],
      [
        "Response?",
        (Math.exp(-a) - Math.exp(-b)) / (b - a),
        Math.exp(-a) / (b - a),
        "Subtract the faster decay from the slower one and divide by the rate gap. The terms cancel at zero and both vanish at long times.",
      ],
    ],
  );
  add(
    "cascade",
    "Two poles and the causal impulse response",
    "Signals and Systems",
    "Laplace transform",
    5,
    "Laplace transforms",
    null,
    (a, b) => [
      `A causal system at rest satisfies y″+${a + b}y′+${a * b}y=x(t). For a unit impulse at t=0, find y(1). Label the pole locations −a and −b with a < b. Explain why y is continuous across the impulse and verify the jump in its derivative.`,
      "Cancel a pole solely because the initial state is zero",
      "The transfer function is the reciprocal of the characteristic polynomial. Both real poles must be negative for stability here.",
      [
        "Rightmost pole?",
        -a,
        a,
        "Factor the denominator as (s+a)(s+b). Even the slower pole is strictly negative.",
      ],
      [
        "Split the transfer function into simple poles",
        [
          "Residue at the rightmost pole?",
          1 / (b - a),
          1 / (b + a),
          "Multiply by the vanishing factor and evaluate.",
        ],
        [
          "Other residue?",
          -1 / (b - a),
          1 / (b - a),
          "The two residues sum to zero.",
        ],
      ],
      [
        "Convolve two causal exponential responses",
        ["Upper integration bound at t=1?", 1, 0, "Causality forces 0≤τ≤t."],
        [
          "Exponent coefficient of τ in exp(−aτ−b(1−τ))?",
          b - a,
          -b - a,
          "Expand the shifted exponential.",
        ],
      ],
      [
        "Impulse response at one?",
        (Math.exp(-a) - Math.exp(-b)) / (b - a),
        (Math.exp(-a) + Math.exp(-b)) / (b - a),
        "A jump in y would produce a derivative of the impulse. Integrating the equation across zero gives a unit jump in y′. The difference of the two decays divided by b−a satisfies both checks.",
      ],
    ],
  );
  add(
    "phase",
    "Sinusoidal steady-state phase",
    "Signals and Systems",
    "Frequency response",
    4,
    "Complex modulus",
    "phasor",
    (a, b) => [
      `H(s)=${a}/(s+${a}). Input cos(${b}t). Find the signed principal output phase in radians at steady state.`,
      "Add the denominator angle without reversing its sign",
      "At positive frequency the transfer function is in quadrant IV. Choose the argument in (−π,π].",
      [
        "Output amplitude?",
        a / Math.hypot(a, b),
        a / (a + b),
        "Take the ratio of moduli.",
      ],
      [
        "Subtract the denominator argument",
        [
          "Denominator angle in radians?",
          Math.atan(b / a),
          Math.atan(a / b),
          "Its real and imaginary parts are positive.",
        ],
      ],
      [
        "Rationalize and recover the angle from Cartesian components",
        [
          "Real part of the complex gain at the input frequency?",
          (a * a) / (a * a + b * b),
          a / (a * a + b * b),
          "Multiply by a−jω.",
        ],
        [
          "Imaginary part of that complex gain?",
          (-a * b) / (a * a + b * b),
          (a * b) / (a * a + b * b),
          "The conjugate flips the imaginary sign.",
        ],
      ],
      [
        "Output phase?",
        -Math.atan(b / a),
        Math.atan(b / a),
        "The real part is positive, so atan(Im/Re) already gives the principal value.",
        "rad",
      ],
    ],
  );
  add(
    "shift",
    "Shifted pulse convolved with a ramp",
    "Signals and Systems",
    "Convolution",
    4,
    "Support intervals",
    null,
    (a, b) => [
      `x=1 on [${a},${a + 2}] and zero elsewhere. h(t)=max(t,0). Compute (x∗h)(${b}).`,
      "Integrate the ramp outside the pulse support",
      "Causality truncates the pulse at the observation time if the ramp has not reached the later edge.",
      ["Pulse duration?", 2, a + 2, "Subtract the start from the end."],
      [
        "Integrate using pulse time τ",
        ["Lower integration bound?", a, 0, "Respect the delay."],
        ["Upper integration bound?", Math.min(a + 2, b), a, "Use min(t,a+2)."],
      ],
      [
        "Measure trapezoid area in ramp time",
        [
          "Shorter ramp height?",
          Math.max(0, b - a - 2),
          b - a,
          "At the upper overlap edge the ramp cannot be negative.",
        ],
        ["Taller ramp height?", b - a, b, "Evaluate at the earlier edge."],
      ],
      [
        "Convolution?",
        ((b - a) ** 2 - Math.max(0, b - a - 2) ** 2) / 2,
        2 * (b - a),
        "Multiply the average of the two heights by the overlap width min(2,t−a).",
      ],
    ],
  );
  add(
    "sphere",
    "Enclosed charge and spherical flux",
    "Electromagnetics",
    "Electrostatics",
    4,
    "Gauss law",
    "gaussian",
    (a, b) => [
      `Inside a uniformly charged solid sphere of radius ${b} m, ρ/ε₀=${a} V/m². Find the outward field at r=${a} m.`,
      "Use the full charge of the larger sphere at an interior point",
      "Spherical symmetry makes the radial field constant over a concentric sphere. The flux depends only on charge inside it.",
      [
        "Requested radius as a fraction of the outer radius?",
        a / b,
        b / a,
        "This fraction is less than one.",
      ],
      [
        "Apply integral Gauss law on a concentric sphere",
        [
          "Enclosed volume?",
          (4 * Math.PI * a ** 3) / 3,
          (4 * Math.PI * b ** 3) / 3,
          "Only the smaller sphere contributes.",
          "m³",
        ],
        [
          "Flux through its surface?",
          (4 * Math.PI * a ** 4) / 3,
          (4 * Math.PI * a ** 3) / 3,
          "Multiply volume by charge density divided by permittivity.",
          "V·m",
        ],
      ],
      [
        "Integrate radial divergence with a regular origin",
        [
          "Constant in r²E=ρr³/(3ε₀)+C?",
          0,
          1,
          "A nonzero constant would represent a point charge at the center.",
        ],
      ],
      [
        "Field magnitude?",
        (a * a) / 3,
        (a * b) / 3,
        "Divide flux by surface area or divide the integrated radial equation by r².",
        "V/m",
      ],
    ],
  );
  add(
    "impact",
    "Collision followed by a spring compression",
    "Physics I: Mechanics",
    "Momentum",
    5,
    "Energy and momentum",
    "flight",
    (a, b) => [
      `A ${a} kg cart at ${b} m/s sticks to a stationary 1 kg cart. The pair then compresses an initially relaxed horizontal spring of stiffness ${a + 1} N/m without friction. Find the maximum compression. Assume negligible external impulse during impact. Justify each conservation law separately and check the units of the compression.`,
      "Conserve mechanical energy across the sticking impact",
      "Momentum survives the short collision. Mechanical energy is conserved only during the subsequent compression.",
      [
        "Momentum immediately after impact?",
        a * b,
        b,
        "The second cart initially contributes no momentum.",
        "kg·m/s",
      ],
      [
        "Use kinetic energy of the combined mass",
        [
          "Available kinetic energy?",
          (a * b) ** 2 / (2 * (a + 1)),
          (a * b * b) / 2,
          "Use p²/(2M) after the collision.",
          "J",
        ],
      ],
      [
        "Use the amplitude of simple harmonic motion",
        [
          "Angular frequency?",
          1,
          Math.sqrt(a + 1),
          "The spring stiffness and combined mass are numerically equal in SI.",
          "rad/s",
        ],
        [
          "Initial oscillator speed?",
          (a * b) / (a + 1),
          b,
          "Divide the conserved momentum by total mass.",
          "m/s",
        ],
      ],
      [
        "Peak compression?",
        (a * b) / (a + 1),
        b,
        "Set spring energy equal to post-impact energy or divide oscillator speed by angular frequency.",
        "m",
      ],
    ],
  );
  add(
    "prefix",
    "Loop invariant and a counterexample",
    "Algorithms",
    "Complexity",
    4,
    "Loop invariants",
    "trace",
    (a, b) => [
      `An accumulator starts at zero. For i=1,…,${b}, add ${a}i. A proposed shortcut returns ${a}n² for n iterations. Find the true final total.`,
      "Infer correctness from agreement at n=1",
      "After k iterations the accumulator is the sum of the first k scaled indices. Each iteration does constant work.",
      [
        "Smallest positive n refuting the shortcut?",
        2,
        1,
        "At one both return a. At two the sum is 3a rather than 4a.",
      ],
      [
        "Prove the prefix invariant by induction",
        [
          "Initial total before any iteration?",
          0,
          a,
          "The empty prefix contributes zero.",
        ],
        [
          "Increment from k=2 to k=3?",
          3 * a,
          2 * a,
          "Adding a(k+1) turns ak(k+1)/2 into a(k+1)(k+2)/2.",
        ],
      ],
      [
        "Pair the forward sum with its reversal",
        [
          "Value of each paired sum?",
          a * (b + 1),
          a * b,
          "Pair index i with n+1−i. The two sums have equal totals.",
        ],
      ],
      [
        "Total?",
        (a * b * (b + 1)) / 2,
        a * b * b,
        "The invariant gives a·n·(n+1)/2, equivalently half the doubled sum. The loop is linear in n.",
      ],
    ],
  );
})();
StepUp.practice.register(
  "basis",
  "Diagonalization of a symmetric map",
  "Linear Algebra",
  "Eigenvalues",
  4,
  "Eigenvectors",
  (a, b) => [
    `A=[[ ${b}, ${a} ],[ ${a}, ${b} ]]. Find the first coordinate of A³(1,0)ᵀ.`,
    "Resolve the input into symmetric and antisymmetric eigenvectors",
    "Cube each entry separately",
    "A preserves the lines y=x and y=−x. Its powers scale those directions independently.",
    [
      ["Eigenvalue along (1,1)?", a + b, b, "Add either row."],
      [
        "Eigenvalue along (1,−1)?",
        b - a,
        a - b,
        "The off-diagonal term reverses sign.",
      ],
      [
        "Coefficient of (1,1) in the input?",
        0.5,
        1,
        "Half the sum of the two eigenvectors gives (1,0).",
      ],
      [
        "First coordinate after three applications?",
        ((a + b) ** 3 + (b - a) ** 3) / 2,
        b ** 3,
        "Cube each eigenvalue and average the first components.",
      ],
    ],
  ],
);
StepUp.practice.register(
  "stokes",
  "Circulation on a tilted loop",
  "Electromagnetics",
  "Vector calculus",
  4,
  "Cross products",
  (a, b) => [
    `F=(−${a}y, ${a}x,0). A disk of radius ${b} has unit normal (3/5,0,4/5). Find circulation in the right-hand orientation.`,
    "Take the flux of curl through the disk",
    "Use divergence flux for an open surface",
    "Stokes’ theorem relates the tangential integral around a closed boundary to curl projected onto its oriented surface.",
    [
      ["Vertical curl component?", 2 * a, 0, "Subtract ∂Fₓ/∂y from ∂Fᵧ/∂x."],
      [
        "Curl dotted with the unit normal?",
        (8 * a) / 5,
        (6 * a) / 5,
        "Only the vertical component contributes.",
      ],
      [
        "Circulation?",
        (8 * a * b * b * Math.PI) / 5,
        2 * a * b * b * Math.PI,
        "The projected curl is constant. Multiply by the actual disk area.",
      ],
    ],
  ],
);
StepUp.practice.register(
  "greedy",
  "A counterexample to largest-first change",
  "Algorithms",
  "Greedy algorithms",
  4,
  "Optimal substructure",
  (a, b) => [
    `Coins have denominations 1, ${b}, ${b + a - 1}. Compare largest-first greedy and optimal change for ${2 * b}. Find the number of excess coins greedy uses.`,
    "Bound the optimum and construct a matching solution",
    "Assume greedy is optimal because the largest coin fits",
    "A feasible lower bound attained by a construction proves optimality. One failing amount disproves universal correctness.",
    [
      [
        "Remainder after the largest coin?",
        b - a + 1,
        a,
        "The remainder is positive and smaller than the middle coin.",
      ],
      [
        "Greedy coin count?",
        b - a + 2,
        b - a + 1,
        "Pay every remaining unit with ones.",
      ],
      [
        "Minimum coin count?",
        2,
        1,
        "One coin is too small. Two middle coins work.",
      ],
      [
        "Excess count?",
        b - a,
        b - a + 1,
        "Subtract the optimum. Positive excess is a counterexample.",
      ],
    ],
  ],
);
StepUp.practice.register(
  "amortized",
  "Accounting for stack operations",
  "Data Structures",
  "Stacks and queues",
  4,
  "Loop invariants",
  (a, b) => [
    `An empty stack receives ${b} pushes and then a request that pops ${a} items or stops if empty. Count each push and successful pop as one. Using potential Φ=size, find total amortized cost.`,
    "Add the net potential change to actual cost",
    "Charge each drain as if it always empties a full stack",
    "A pop spends the potential created by an earlier push. Nonnegative final potential gives an upper bound for actual work.",
    [
      [
        "Actual operations?",
        a + b,
        b,
        "The stack contains enough entries for every requested pop.",
      ],
      ["Final potential?", b - a, b, "Each pop removes one stored credit."],
      [
        "Total amortized cost?",
        2 * b,
        b + a,
        "Actual cost plus the telescoping change is twice the push count. Across arbitrary such sequences a drain has zero amortized cost.",
      ],
    ],
  ],
);
