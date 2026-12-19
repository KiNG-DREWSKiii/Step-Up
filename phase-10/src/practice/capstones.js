// A common checkpoint keeps both routes available until their methods diverge.
// Kept out of the rated bank so authored difficulty and placement histories stay stable.
StepUp.capstones = (() => {
  const bank = [];
  function add(id, topic, course, unit, skills, build) {
    bank.push({
      id: "summit-" + id,
      topic,
      course,
      unit,
      skills,
      level: "Mastery",
      prerequisite: skills
        .map((k) => StepUp.training.find(k).topic)
        .join(" · "),
      build(a, b) {
        const [
          problem,
          rule,
          trap,
          start,
          [method, ...left],
          [other, ...right],
          end,
        ] = build(a, b);
        return [
          problem,
          method,
          trap,
          rule,
          [start, ...left, end],
          { method: other, moves: [start, ...right, end] },
        ];
      },
    });
  }
  add(
    "dose",
    "Total dose from a decaying infusion",
    "Calculus II",
    "Improper integrals",
    ["fractions", "substitution", "improper"],
    (a, b) => [
      `At time t ≥ 0 in hours, a pump delivers ${b}/((t+${a})(t+${a + 1})) mg per hour. Determine whether the total dose is finite and calculate it over the entire treatment.`,
      "Study the tail first. Keep both terms under one cutoff or map infinity to a finite boundary.",
      "Evaluate the two divergent integrals separately and subtract their values",
      [
        "For large t the rate behaves like a constant times t⁻ᵖ. What is p?",
        2,
        1,
        "Two linear factors give quadratic decay, so the tail converges.",
      ],
      [
        "Split into partial fractions with one cutoff",
        [
          "Coefficient of 1/(t+" + a + ")?",
          b,
          -b,
          "Clear the denominator and evaluate at the first pole.",
        ],
        [
          "Limit of (T+" + a + ")/(T+" + (a + 1) + ") as T grows?",
          1,
          0,
          "Both leading coefficients are one. The upper log ratio therefore vanishes.",
        ],
      ],
      [
        "Substitute u = 1/(t+" + a + ")",
        [
          "Value of u at t = 0?",
          1 / a,
          a,
          "Reciprocate the shifted lower bound.",
        ],
        [
          "After reversing the limits, what multiplies 1/(1+u)?",
          b,
          -b,
          "The derivative cancels the reciprocal square. Reversing limits removes the minus sign.",
        ],
      ],
      [
        "Total dose?",
        b * Math.log1p(1 / a),
        b / a,
        "Integrate the log derivative. The result is positive and smaller than " +
          b +
          "/" +
          a +
          ".",
        "mg",
      ],
    ],
  );
  add(
    "ramp",
    "Thermal response to a ramp",
    "Differential Equations",
    "Linear first-order equations",
    ["forcing", "parts", "modes"],
    (a, b) => [
      `Temperature rise y in K satisfies y′ + ${a}y = ${b}t with t in minutes and y(0)=0. Find the lag behind the instantaneous equilibrium temperature at one minute.`,
      "Compare the evolving temperature with the temperature that would make the derivative vanish at this instant.",
      "Set the derivative to zero throughout the experiment",
      [
        "Equilibrium temperature rise if the input freezes at t=1?",
        b / a,
        b,
        "Balance the source with the cooling term.",
        "K",
      ],
      [
        "Solve for the temperature with an affine particular solution",
        [
          "Slope of the particular solution?",
          b / a,
          b,
          "Match the coefficients of t.",
        ],
        [
          "Coefficient on the decaying exponential?",
          b / a ** 2,
          -b / a ** 2,
          "The particular intercept is negative. The transient cancels it at zero.",
        ],
      ],
      [
        "Solve directly for equilibrium minus actual temperature",
        [
          "Constant forcing in the lag equation?",
          b / a,
          b,
          "Differentiate the moving equilibrium and substitute for y′.",
        ],
        [
          "Long-time lag for a continuing ramp?",
          b / a ** 2,
          b / a,
          "Divide the forcing by the decay rate.",
        ],
      ],
      [
        "Temperature lag at one minute?",
        (b * (1 - Math.exp(-a))) / a ** 2,
        b / a ** 2,
        "The lag grows from zero toward the steady offset with a single exponential transient.",
        "K",
      ],
    ],
  );
  add(
    "mix",
    "Three rounds of coupled mixing",
    "Linear Algebra",
    "Eigenvalues",
    ["elimination", "projection", "basis"],
    (a, b) => {
      const x = a ** 3 + 3 * a,
        y = 3 * a * a + 1;
      return [
        `A two-channel filter repeatedly applies M = [[${a},1],[1,${a}]] / ${b} to the column (1,0). Find the first component after three applications. Determine which modes decay under repeated application.`,
        "The sum and difference evolve independently. Direct multiplication provides a separate check.",
        "Cube every entry of M separately",
        [
          "Largest eigenvalue of M?",
          (a + 1) / b,
          a / b,
          a + 1 === b
            ? "Equal inputs give the row sum. The symmetric mode persists because its scale is exactly one. The difference mode decays."
            : "Equal inputs give the row sum. Both eigenvalues lie strictly between zero and one, so both modes decay.",
        ],
        [
          "Decompose into symmetric and antisymmetric modes",
          [
            "Smaller eigenvalue?",
            (a - 1) / b,
            -1 / b,
            "Test the vector (1,−1).",
          ],
          [
            "Coefficient of (1,1) in the initial vector using (1,±1)?",
            0.5,
            1,
            "The two coefficients sum to one and their difference is zero.",
          ],
        ],
        [
          "Track both channels by matrix products",
          [
            "First component after two rounds?",
            (a * a + 1) / b ** 2,
            (a * a) / b ** 2,
            "Include the path that returns through the other channel.",
          ],
          [
            "Second component after two rounds?",
            (2 * a) / b ** 2,
            a / b ** 2,
            "There are two equal cross-channel contributions.",
          ],
        ],
        [
          "First component after three rounds?",
          x / b ** 3,
          y / b ** 3,
          "Average the cubes of the eigenvalues, or apply the first row to the two-round output.",
        ],
      ];
    },
  );
  add(
    "filter",
    "Power after a low-pass filter",
    "Signals and Systems",
    "Fourier series",
    ["harmonics", "phase", "impedance"],
    (a, b) => [
      `A stable filter H(s)=1/(1+s) receives ${a} cos t + ${b} sin(2t). Find the steady-state mean square of the output over 2π.`,
      "Each frequency has its own gain. Average the product of different harmonics over a common period.",
      "Multiply the entire input power by the gain at frequency one",
      [
        "Period average of the cross product of the two output harmonics?",
        0,
        1,
        "Different integer frequencies remain orthogonal under phase shifts.",
      ],
      [
        "Use the squared magnitude at each frequency",
        [
          "Squared gain at angular frequency 1?",
          0.5,
          Math.SQRT1_2,
          "Use the squared modulus of 1+j.",
        ],
        [
          "Squared gain at angular frequency 2?",
          0.2,
          0.25,
          "The squared denominator magnitude includes the real part.",
        ],
      ],
      [
        "Solve y′+y=x by matching sine and cosine coefficients",
        [
          "Cosine coefficient at frequency 1?",
          a / 2,
          a,
          "The cosine and sine coefficients are equal for a cosine drive at frequency one.",
        ],
        [
          "Sine coefficient at frequency 2?",
          b / 5,
          b / 2,
          "The cosine coefficient is minus twice the sine coefficient. Substitute into the sine equation.",
        ],
      ],
      [
        "Output mean square?",
        (a * a) / 4 + (b * b) / 10,
        (a * a) / 2 + (b * b) / 5,
        "Add the two squared output amplitudes and divide by two. Each sinusoid has mean square equal to half its amplitude squared.",
      ],
    ],
  );
  add(
    "charge",
    "Energy in a loaded RC sensor",
    "Circuits I",
    "RC circuits",
    ["node", "loading", "discharge"],
    (a, b) => [
      `At t=0 a ${b} V ideal source connects through ${a} kΩ to an uncharged 2 μF capacitor. A second ${a} kΩ resistor shunts the capacitor. Find stored energy after 1 ms.`,
      "Both resistors shape the transient. Find the final voltage and how quickly the gap closes.",
      "Treat the shunt as disconnected during charging",
      [
        "Final capacitor voltage?",
        b / 2,
        b,
        "At DC the capacitor draws no current. The equal resistors divide the source.",
        "V",
      ],
      [
        "Replace the network by its Thévenin equivalent",
        [
          "Resistance seen with the source shorted?",
          a / 2,
          2 * a,
          "Both resistors now connect to ground.",
          "kΩ",
        ],
        [
          "Time constant?",
          a,
          2 * a,
          "Kilohms times microfarads give milliseconds.",
          "ms",
        ],
      ],
      [
        "Apply current balance at the capacitor",
        [
          "Initial voltage slope?",
          b / (2 * a),
          b / a,
          "Initially the shunt carries no current. Divide the source current by capacitance.",
          "V/ms",
        ],
        [
          "Decay rate of the voltage deficit?",
          1 / a,
          1 / (2 * a),
          "Both conductances contribute to the coefficient on voltage.",
          "ms⁻¹",
        ],
      ],
      [
        "Stored energy at 1 ms?",
        ((b * (1 - Math.exp(-1 / a))) / 2) ** 2,
        (b / 2) ** 2,
        "The voltage grows by the factor 1−exp(−1/τ) relative to its final value. Use CV²/2 in microjoules.",
        "μJ",
      ],
    ],
  );
  add(
    "field",
    "Potential inside a graded sphere",
    "Electromagnetics",
    "Electrostatics",
    ["flux", "sphere", "primitive"],
    (a, b) => [
      `An insulating sphere of radius ${a} m in vacuum has spherical charge density ρ(r)/ε₀ = ${b}r in SI units inside and zero outside. Find V(center) − V(surface).`,
      "Exploit spherical symmetry. Only charge inside each Gaussian surface produces its radial field.",
      "Use a point charge at the center for every radius",
      [
        "Power of r in the enclosed charge inside the sphere?",
        4,
        3,
        "The density adds one power to the radial volume element before integration.",
      ],
      [
        "Integrate the radial electric field",
        [
          "Coefficient of r² in the interior radial field in SI units?",
          b / 4,
          b / 3,
          "Divide enclosed charge by the Gaussian area and permittivity.",
        ],
        [
          "Outward surface field?",
          (b * a * a) / 4,
          (b * a) / 4,
          "Evaluate the interior field at the radius.",
          "V/m",
        ],
      ],
      [
        "Sum spherical shell potentials with zero at infinity",
        [
          "Potential at the center?",
          (b * a ** 3) / 3,
          (b * a ** 3) / 4,
          "Each shell contributes its charge divided by 4πε₀ times its radius.",
          "V",
        ],
        [
          "Potential at the surface?",
          (b * a ** 3) / 4,
          (b * a ** 3) / 3,
          "At the surface all shells act like a central charge.",
          "V",
        ],
      ],
      [
        "Potential difference, center minus surface?",
        (b * a ** 3) / 12,
        (-b * a ** 3) / 12,
        "The outward field means potential decreases outward. Integrate E from center to surface or subtract shell potentials.",
        "V",
      ],
    ],
  );
  add(
    "cart",
    "Impact at a cliff edge",
    "Physics I: Mechanics",
    "Momentum",
    ["collision", "trajectory", "impact"],
    (a, b) => [
      `A ${a} kg cart moving at ${b} m/s sticks to a stationary 1 kg cart at the edge of a 5 m platform. They immediately leave horizontally. Ignore drag and external horizontal impulse. Use g=10 m/s². Find the impact speed at the ground.`,
      "Separate the brief collision from free flight. Track what is conserved in each interval.",
      "Conserve kinetic energy through the sticking collision",
      [
        "Horizontal launch speed?",
        (a * b) / (a + 1),
        b,
        "Both carts move together after horizontal momentum is shared.",
        "m/s",
      ],
      [
        "Resolve the velocity into components",
        [
          "Flight time?",
          1,
          0.5,
          "The initial vertical speed is zero. Use the vertical displacement.",
          "s",
        ],
        [
          "Downward speed at landing?",
          10,
          5,
          "Integrate the constant acceleration over the flight.",
          "m/s",
        ],
      ],
      [
        "Conserve mechanical energy during flight only",
        [
          "Kinetic energy just after sticking?",
          (a * b) ** 2 / (2 * (a + 1)),
          (a * b * b) / 2,
          "Use the combined mass at launch.",
          "J",
        ],
        [
          "Gravitational potential energy lost?",
          50 * (a + 1),
          50 * a,
          "Both carts descend through the same height.",
          "J",
        ],
      ],
      [
        "Speed immediately before ground contact?",
        Math.hypot((a * b) / (a + 1), 10),
        b + 10,
        "The vertical and horizontal components are perpendicular. Energy balance gives the same squared speed.",
        "m/s",
      ],
    ],
  );
  add(
    "network",
    "Routing with a one-use discount",
    "Algorithms",
    "Graph algorithms",
    ["routing", "knapsack", "greedy"],
    (a, b) => {
      const left = 2 * b + a - 1,
        right = b + 2 * a;
      return [
        `A directed network has only S→A (${2 * b}), A→T (${a - 1}), S→B (${b}), B→T (${2 * a}). A coupon halves exactly one edge cost, with no rounding. Find the minimum S-to-T cost.`,
        "The cheapest undiscounted path need not remain best. Track whether the coupon is still available.",
        "Choose the cheapest ordinary path first and never reconsider it",
        [
          "Minimum cost without a coupon?",
          Math.min(left, right),
          Math.max(left, right),
          "Compare both path sums before applying any discount.",
        ],
        [
          "Enumerate paths and discount each largest edge",
          [
            "Best cost through A?",
            b + a - 1,
            left,
            "For a fixed path the largest cost gives the largest saving.",
          ],
          [
            "Best cost through B?",
            right - Math.max(b, 2 * a) / 2,
            right,
            "Compare both possible coupon placements.",
          ],
        ],
        [
          "Use two distance states per vertex",
          [
            "Cost reaching A with the coupon spent?",
            b,
            2 * b,
            "The only incoming edge must have used the coupon.",
          ],
          [
            "Cost reaching T if saving the coupon until the last edge on either route?",
            Math.min(2 * b + (a - 1) / 2, b + a),
            right,
            "Compare each full first edge plus half its last edge.",
          ],
        ],
        [
          "Optimal discounted cost?",
          Math.min(b + a - 1, b / 2 + 2 * a),
          right,
          "Minimize over both paths and both coupon states. A tie is allowed because the target is the cost.",
        ],
      ];
    },
  );
  return bank;
})();
