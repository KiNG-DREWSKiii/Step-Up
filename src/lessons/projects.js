// Optional applications. A checkpoint is a reproducible observation, never a rating event.
StepUp.applied = (() => {
  const projects = [
    {
      id: "calibrate",
      title: "Calibrate a temperature probe",
      lessons: ["affine", "matvec", "fit", "loss"],
      lab: "fit",
      purpose:
        "Convert a dimensionless sensor signal into °C. Use the lab’s three calibration points (0,1), (1,4), (2,4) and reserve (3,6.5) for validation.",
      model:
        "Fit y = mx + b by minimizing squared vertical error. Set b = ȳ − mx̄ at each slope.",
      steps: [
        [
          "Center both columns. What is the sum of products of centered readings?",
          3,
          "Multiply matching deviations, then add.",
          "The pairs (−1,−2), (0,1), (1,1) contribute 2, 0 and 1.",
        ],
        [
          "Divide by the squared input spread. What slope in °C per signal unit minimizes error?",
          1.5,
          "Use the sum of squares of −1, 0, 1.",
          "Set the slider to 15 tenths. Moving it either way increases error.",
        ],
        [
          "Use the mean point to recover the intercept. Predict at signal 3 in °C.",
          6,
          "Continue the line two signal units beyond the mean input.",
          "The intercept is 1.5 °C. This prediction extrapolates.",
        ],
        [
          "What is the absolute error in °C on the reserved reading?",
          0.5,
          "Compare with the held-out measurement.",
          "A single holdout tests the calculation but cannot establish reliability across the operating range.",
        ],
      ],
    },
    {
      id: "timer",
      title: "Build a threshold timer",
      lessons: ["divider", "node", "storage", "logs"],
      lab: "storage",
      purpose:
        "Select a resistor for an ideal 6 V step charging an empty 1 μF capacitor. A high-impedance detector must trip at 3 V after 2.77 ms within 0.02 ms.",
      model:
        "V(t) = 6(1−exp(−t/RC)). With kΩ and μF the time constant is in ms. Available resistances are 1 through 8 whole kΩ.",
      steps: [
        [
          "What fraction of the source remains across the resistor at trip?",
          0.5,
          "Subtract the capacitor voltage first.",
          "The two drops add to 6 V.",
        ],
        [
          "Solve for RC using natural logs. Which whole resistance in kΩ comes closest?",
          4,
          "Divide the required time by ln 2.",
          "For 4 kΩ, move the marker between 16% and 18% of the 16 ms window to bracket the threshold.",
        ],
        [
          "Verify the crossing time in ms to two decimals.",
          2.77,
          "Multiply the time constant by ln 2.",
          "4 ln 2 ≈ 2.7726 ms, inside tolerance.",
        ],
        [
          "Check the maximum current in mA just after connection.",
          1.5,
          "At time zero all 6 V appear across the resistor.",
          "6 V / 4 kΩ = 1.5 mA. Real component tolerances require a new timing check.",
        ],
      ],
    },
    {
      id: "filter",
      title: "Reject a harmonic in a signal",
      lessons: ["identity", "harmonics", "alias"],
      lab: "harmonics",
      purpose:
        "Recover a 1 Hz sine from a mixture with a 3 Hz tone. Set n to 3 in the lab. One turn represents one second.",
      model:
        "Take eight equally spaced samples at t = j/8 seconds for j from 0 to 7. For a pure sine basis, multiply samples by sin(2πkt), sum and scale by 2/8. Distinct bins 1 and 3 are orthogonal over this window.",
      steps: [
        [
          "What is the Nyquist frequency in Hz?",
          4,
          "Halve the sample rate.",
          "Both positive frequencies are strictly below 4 Hz.",
        ],
        [
          "At j = 2, what is the mixed sample?",
          0.5,
          "Evaluate both sine terms at a quarter turn.",
          "The third harmonic contributes −0.5.",
        ],
        [
          "Project onto bin 1. What is the unscaled sum of sample times basis?",
          4,
          "The cross term cancels. Sum sin² over eight equally spaced angles.",
          "The mean squared sine is 1/2, giving a sum of 4.",
        ],
        [
          "Keep only the scaled first sine. What value replaces sample 2?",
          1,
          "Multiply the previous sum by 2/8 and evaluate the first sine.",
          "Subtracting the reconstruction leaves only the half-amplitude third harmonic. A noninteger window can leak energy into other bins.",
        ],
      ],
    },
    {
      id: "sort",
      title: "Implement insertion sort by tracing swaps",
      lessons: ["stride", "indexing", "inversions"],
      purpose:
        "Sort job durations [4,2,3,1] in ascending order and check the cost of moving short jobs left.",
      model:
        "For each i from 1 through 3 set j = i. While j > 0 and A[j−1] > A[j], swap those neighbors and decrement j. The prefix through i is then sorted.",
      steps: [
        [
          "Run i = 1. Which value occupies index 1?",
          4,
          "Compare the first two durations.",
          "The state is [2,4,3,1].",
        ],
        [
          "Run i = 2. How many swaps occur during this pass alone?",
          1,
          "Stop as soon as the left neighbor is smaller.",
          "The prefix becomes [2,3,4].",
        ],
        [
          "Run i = 3. How many swaps were needed across all passes?",
          5,
          "Count how many entries the minimum must cross.",
          "[2,3,1,4] becomes [2,1,3,4] then [1,2,3,4]. The initial five inversions have disappeared.",
        ],
        [
          "Verify the worst case. How many swaps for four distinct jobs in reverse order?",
          6,
          "Each pair starts inverted.",
          "1 + 2 + 3 = 6. In general n(n−1)/2 grows quadratically. Strict comparison preserves equal-key order.",
        ],
      ],
    },
  ];
  const transfers = [
    [
      "modes",
      "eigen",
      "A population update sends (x,y) to (3x+y, 2y). A colony starts at (5,0). By what factor does its total grow over two updates?",
      "Eigenvector scaling",
      9,
      "The initial direction is preserved. Each update scales it by 3.",
      "Natural modes in differential equations, feedback controls, quantum observables and principal components.",
    ],
    [
      "dose",
      "fractions",
      "Two mixing chambers give H(s) = 6/((s+1)(s+4)). Split it into first-order terms. What coefficient multiplies 1/(s+1)?",
      "Partial fractions",
      2,
      "Multiply by s+1 and take the limit at −1. The other term vanishes, leaving 6/3.",
      "Transient circuits, signal filters and inverse Laplace transforms.",
    ],
    [
      "power",
      "gradient",
      "A controller spends (u−5)² + 3u² joules per cycle for a real setting u. Which setting minimizes expenditure?",
      "Convex minimization",
      1.25,
      "The derivative 8u−10 vanishes at 1.25. Curvature 8 guarantees the minimum.",
      "Engineering design, statistical fitting and AI training.",
    ],
    [
      "relay",
      "breadth",
      "Undirected equal-delay links join P–Q, P–R, Q–S, R–T, S–U and T–U. From P, how many other stations receive a broadcast within two hops?",
      "Breadth-first layers",
      4,
      "Q and R receive first, then S and T. Both routes to U take three hops.",
      "Network connectivity, electrical layouts and routing in operations research.",
    ],
    [
      "light",
      "harmonics",
      "An optical detector measures 2 + 3 cos θ + 5 cos(2θ) over a full turn. Multiply by cos θ and integrate from 0 to 2π. What is the result divided by π?",
      "Orthogonal harmonic projection",
      3,
      "Only the squared first cosine survives integration. Its integral is π.",
      "Optical fringes, communication channels and signal separation.",
    ],
  ].map(([id, lesson, prompt, method, key, why, uses]) => ({
    id,
    lesson,
    prompt,
    method,
    key,
    why,
    uses,
  }));
  const aliases = {
    fractions: "PFD partial fraction decomposition",
    chain: "derivative differentiation",
    node: "Kirchhoff KCL",
    divider: "Ohm law KVL",
    identity: "trigonometry double angle",
    harmonics: "Fourier series",
    breadth: "BFS graph traversal",
    fit: "OLS ordinary least squares regression",
    gates: "De Morgan",
    storage: "RC time constant",
    stokes: "Stokes theorem",
    newton: "Newton Raphson",
    inversions: "insertion sort",
    feedback: "control systems",
    logs: "natural logarithm",
  };
  const normalize = (s) =>
    s.normalize("NFKC").toLowerCase().replace(/[−–]/g, "-").replace(/\s+/g, "");
  function search(q) {
    const terms = q.trim().split(/\s+/).map(normalize);
    return StepUp.library.modules.filter((m) => {
      const fields = [
        m.id,
        aliases[m.id],
        m.title,
        m.notice,
        m.formula,
        m.why,
        m.condition,
        m.example,
        ...m.steps,
        m.connections,
        ...m.skills.flatMap((id) => {
          const t = StepUp.training.find(id);
          return [id, t.course, t.topic, t.unit];
        }),
      ];
      const body = normalize(fields.join(" | "));
      return terms.every((t) => body.includes(t));
    });
  }
  return { projects, transfers, search };
})();
