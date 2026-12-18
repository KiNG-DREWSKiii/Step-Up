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
      `Evaluate ∫₁^${a} ${b}x ln(x²) dx over real x.`,
      "Replace ln(x²) by (ln x)²",
      "On the positive interval ln(x²)=2 ln x. The inner square also has derivative 2x.",
      ["Value of the logarithm at the lower endpoint?", 0, 1, "ln 1=0."],
      [
        "Set u=x², then integrate ln u by parts",
        [
          "Upper u?",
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
        "The boundary term is b·a² ln a. Subtract b times the integral of x.",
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
      `Evaluate ∫₀^(π/2) ${b} sin³ x cos^${a} x dx.`,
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
        ["Higher exponent in uᵃ−uⁿ?", a + 2, a + 1, "Multiply uᵃ by 1−u²."],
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
      `Evaluate ∫₁^∞ ${b} ln(x)/x^${a} dx. Establish convergence before removing the cutoff.`,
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
      `y″+${2 * a}y′+${a * a}y=0, y(0)=1, y′(0)=${b}. Find y(1).`,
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
      `y′+${a}y=exp(−${b}t), y(0)=0. Evaluate y(1).`,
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
        "Subtract the two decays before dividing by the rate gap.",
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
      `A causal system at rest satisfies y″+${a + b}y′+${a * b}y=x. Find its impulse response at t=1.`,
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
        "Both residues contribute. The difference gives zero response at the initial instant.",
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
          "Real part?",
          (a * a) / (a * a + b * b),
          a / (a * a + b * b),
          "Multiply by a−jω.",
        ],
        [
          "Imaginary part?",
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
      "Here the observation time exceeds the entire pulse support. The integrand is linear throughout the overlap.",
      ["Pulse duration?", 2, a + 2, "Subtract the start from the end."],
      [
        "Integrate using pulse time τ",
        ["Lower integration bound?", a, 0, "Respect the delay."],
        ["Upper integration bound?", a + 2, b, "Use min(t,a+2)."],
      ],
      [
        "Measure trapezoid area in ramp time",
        [
          "Shorter ramp height?",
          b - a - 2,
          b - a,
          "Evaluate at the later pulse edge.",
        ],
        ["Taller ramp height?", b - a, b, "Evaluate at the earlier edge."],
      ],
      [
        "Convolution?",
        2 * (b - a - 1),
        2 * (b - a),
        "The area is width two times the ramp height at the midpoint.",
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
      `A ${a} kg cart at ${b} m/s sticks to a stationary 1 kg cart. The pair then compresses a spring of stiffness ${a + 1} N/m without friction. Find the maximum compression. Assume negligible external impulse during impact.`,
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
