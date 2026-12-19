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
  projects.push(
    ...[
      {
        id: "meter",
        title: "Repair a flow meter",
        lessons: [
          "limit",
          "join",
          "tangent",
          "chain",
          "primitive",
          "rectangles",
        ],
        lab: "join",
        purpose:
          "Recover a missing calibration and audit the accumulated volume over a valve change.",
        model:
          "Time t is in minutes and flow in L/min. Before t=3 use (t²−4)/(t−2), filling its hole continuously. From t=3 use (t−3)²+k.",
        steps: [
          [
            "What flow fills the hole in L/min?",
            4.0,
            "Cancel only away from t=2.",
            "The surrounding rule reduces to t+2. At the missing instant its limit is 4.",
          ],
          [
            "What k in L/min prevents a jump?",
            5.0,
            "Match at t=3.",
            "The left value is 5. Rates of change can still differ at the switch.",
          ],
          [
            "Find the slope at t=4 in L/min².",
            2.0,
            "Differentiate the shifted square.",
            "The inner derivative is 1. The outer derivative at 1 is 2.",
          ],
          [
            "Use that tangent to predict the flow at 4.5 minutes in L/min.",
            7.0,
            "Start at the actual value at 4.",
            "The tangent adds 1 to 6. The exact reading is 7.25, revealing curvature.",
          ],
          [
            "How many litres flowed from 0 through 6 minutes?",
            34.5,
            "Integrate each branch on its own interval.",
            "The first interval gives 4.5+6 = 10.5 L. The next adds 9+15 = 24 L.",
          ],
          [
            "Estimate just the last three minutes using three right strips. By how many litres does this exceed the exact result?",
            5.0,
            "Use rates at minutes 4, 5 and 6.",
            "The right sum is 6+9+14 = 29 L. Increasing flow makes it an overestimate.",
          ],
        ],
      },
      {
        id: "echo",
        title: "Budget an echo train",
        lessons: ["geometric", "warp", "spectrum"],
        lab: "spectrum",
        purpose:
          "Plan a pulse capture with a limit on missed energy and a frequency check on the first pulse.",
        model:
          "A 4 s centered 1 V rectangle becomes x(2t−6), with t in seconds. Across 1 Ω this is the first of separated pulses. Later pulses retain the width and halve voltage each time.",
        steps: [
          [
            "Find the transformed center time in seconds.",
            3.0,
            "Solve for the old center.",
            "2t−6 vanishes at 3 s.",
          ],
          [
            "Find the new width in seconds.",
            2.0,
            "Compare transformed endpoints.",
            "The support runs from 2 to 4 s.",
          ],
          [
            "What is the first positive spectral null of this single pulse in Hz?",
            0.5,
            "Only the duration sets the null spacing.",
            "Translation adds a phase. A complete turn across 2 s cancels the integral.",
          ],
          [
            "What fraction of one pulse’s energy does the next carry?",
            0.25,
            "Energy scales with squared voltage at fixed duration.",
            "Halving voltage quarters energy. The first pulse delivers 2 J.",
          ],
          [
            "What minimum number of whole pulses must be captured to miss less than 0.05 J of the infinite train?",
            3.0,
            "The remaining energy is the full sum times the ratio to the number captured.",
            "The total is 8/3 J. After two pulses 1/6 J remains, after three 1/24 J remains.",
          ],
        ],
      },
      {
        id: "thermal",
        title: "Separate thermal modes",
        lessons: ["matvec", "eigen", "span", "decouple"],
        lab: "decouple",
        purpose:
          "Predict two temperatures above ambient using a shared cooling mode and an exchange mode.",
        model:
          "The rate matrix has rows (−2,1) and (1,−2) per second. Initial excess temperatures are (12,4) K. Use basis (1,1) and (1,−1).",
        steps: [
          [
            "What is the initial rate of the first temperature in K/s?",
            -20.0,
            "Multiply the first row by the state.",
            "The exchange contribution partly offsets the diagonal loss.",
          ],
          [
            "Find the signed eigenvalue on the difference direction in inverse seconds.",
            -3.0,
            "Apply the matrix to (1,−1).",
            "The result (−3,3) is −3 times the input.",
          ],
          [
            "What coefficient initially multiplies the common direction in K?",
            8.0,
            "Add temperatures to cancel the other mode.",
            "The initial recipe is 8 common plus 4 difference.",
          ],
          [
            "At ln 2 seconds how many K does the first temperature exceed ambient?",
            4.5,
            "Each mode decays with its own exponential.",
            "Common coefficient falls to 4 K. Difference coefficient falls to 0.5 K.",
          ],
          [
            "Verify the predicted sum at that time in K.",
            8.0,
            "The difference components cancel.",
            "The second temperature is 3.5 K above ambient. The initial sum halves.",
          ],
        ],
      },
      {
        id: "audit",
        title: "Check a manufacturing drift claim",
        lessons: ["variance", "interval", "testmean"],
        lab: "interval",
        purpose:
          "Decide whether to flag a change in mean diameter using a test chosen before sampling.",
        model:
          "Independent normal readings have known SD 6 mm. A sample of 36 has mean 22.5 mm. Test a claimed 20 mm using a two-sided 5% test with cutoff 1.96.",
        steps: [
          [
            "What is the standard error in mm?",
            1.0,
            "Use the spread of an average.",
            "The sample size divides variance by 36.",
          ],
          [
            "What is the signed standardized difference?",
            2.5,
            "Center at the claim.",
            "The departure exceeds 1.96 in magnitude, so flag this batch.",
          ],
          [
            "What is the lower confidence endpoint in mm?",
            20.54,
            "Subtract the two-sided margin.",
            "The interval excludes 20 mm, consistent with rejection.",
          ],
          [
            "How many readings in total would halve the interval width at fixed noise and cutoff?",
            144.0,
            "Width scales as the reciprocal square root of sample size.",
            "Quadruple the sample size. A smaller interval does not remove systematic bias.",
          ],
        ],
      },
      {
        id: "queuecheck",
        title: "Audit a rollback routine",
        lessons: ["branch", "stride", "stack", "invariant"],
        lab: "branch",
        purpose:
          "Check a transaction log and bound the work required to audit every prefix.",
        model:
          "Process integer labels 1 through 6. Push each label. Add its label to a score if at most 3, otherwise subtract one. Start at zero. After all updates move four labels from the log to an undo stack individually.",
        steps: [
          [
            "What is the score before rollback?",
            3.0,
            "Split at equality.",
            "The first three contribute 6. The rest subtract 3.",
          ],
          [
            "Which label is on top of the undo stack?",
            3.0,
            "The last moved item is on top.",
            "The undo stack reads 6,5,4,3 from bottom up.",
          ],
          [
            "If each moved action is undone once, what score remains?",
            3.0,
            "Keep only contributions from labels still in the log.",
            "Undoing the negative contributions adds three and undoing label 3 removes three. Equal scores can hide different histories.",
          ],
          [
            "Check every prefix by replaying its actions from zero. How many actions run for six prefixes?",
            21.0,
            "Prefix i costs i operations.",
            "The triangular total is 6·7/2.",
          ],
          [
            "How many actions are saved by using one running total for the six checks?",
            15.0,
            "Maintain the sum of all processed contributions after each pass.",
            "Each append preserves that invariant in one operation. Six updates replace 21.",
          ],
        ],
      },
      {
        id: "dispatch",
        title: "Plan a network dispatch",
        lessons: ["list", "heap", "breadth", "edges"],
        lab: "breadth",
        purpose:
          "Verify three intermediate states before releasing jobs to a small network.",
        model:
          "Move the suffix after 2 to the front of list 1 through 6. Insert the new head label as a priority into min-heap [4,6,7,9]. Send a broadcast on the directed graph from the lab with three shared leaves.",
        steps: [
          [
            "Which label becomes the head?",
            3.0,
            "Save the successor before cutting.",
            "The new list is 3,4,5,6,1,2.",
          ],
          [
            "How many upward swaps does the inserted key need?",
            2.0,
            "Follow index 4 to its ancestors.",
            "It crosses 6 and then 4, leaving [3,4,7,9,6].",
          ],
          [
            "How many directed adjacency entries does the broadcast inspect?",
            8.0,
            "Count edges leaving S and both intermediate vertices.",
            "Two entries leave S and six lead to the leaves.",
          ],
          [
            "How large is the pending queue immediately after processing A when S enqueues A before B?",
            4.0,
            "Include B and mark leaves when they enter.",
            "B and the three leaves await processing. B later adds none.",
          ],
          [
            "How many distinct vertices including S are processed?",
            6.0,
            "Count each marked vertex once.",
            "One source, two intermediates and three leaves. Inspecting an edge need not discover another vertex.",
          ],
        ],
      },
      {
        id: "loadline",
        title: "Check a source by two methods",
        lessons: ["ohm", "mesh", "node", "equivalent"],
        lab: "ohm",
        purpose:
          "Determine a terminal model and check it against loop and node balances.",
        model:
          "An ideal 18 V source feeds a 3 Ω series resistor to a node with a 6 Ω shunt to ground. A load connects from that node to ground. Treat all resistors as ideal.",
        steps: [
          [
            "What is the open terminal voltage in V?",
            12.0,
            "Remove only the external load.",
            "The unloaded divider sends 2 A through 6 Ω.",
          ],
          [
            "Suppress the independent voltage source. What resistance in ohms is seen from the terminals?",
            2.0,
            "The source becomes a short.",
            "3 Ω and 6 Ω appear in parallel.",
          ],
          [
            "Attach a matched load. What is the terminal voltage in V?",
            6.0,
            "Use the equivalent circuit first.",
            "The matched divider halves the open voltage.",
          ],
          [
            "For clockwise left and right meshes sharing the shunt, what is the left source mesh current in A?",
            4.0,
            "Use the drop across the 3 Ω resistor.",
            "The left loop has a 12 V private drop and a 6 V shared drop.",
          ],
          [
            "What is the right mesh current in A and hence the load current?",
            3.0,
            "Subtract the shunt current from the incoming current.",
            "The shared shunt takes 1 A. KCL gives 4−1 = 3 A, and the right loop balances 6 V across the load.",
          ],
          [
            "Verify the maximum load power in W.",
            18.0,
            "Multiply terminal voltage by load current.",
            "The result also equals open voltage squared divided by four times the source resistance.",
          ],
        ],
      },
      {
        id: "ring",
        title: "Diagnose a resonant load",
        lessons: ["phasor", "damping", "inductor"],
        lab: "damping",
        purpose:
          "Compare stored-energy dynamics with a forced sinusoidal measurement.",
        model:
          "Use a series circuit with L=1 H, C=1/25 F and R=8 Ω. All initial energy is zero. First consider a 12 V step, then a separate sinusoidal steady-state test.",
        steps: [
          [
            "Find the initial current slope in A/s for the step.",
            12.0,
            "At first both the resistor drop and capacitor voltage vanish.",
            "All 12 V initially appear across the coil.",
          ],
          [
            "Find the free decay rate in inverse seconds.",
            4.0,
            "Use half the damping coefficient.",
            "The characteristic polynomial is s²+8s+25.",
          ],
          [
            "Find the damped frequency in rad/s.",
            3.0,
            "Complete the square.",
            "The poles are −4±3i. Compare the trace with a normalized initial charge, which has the same poles.",
          ],
          [
            "At what positive drive frequency in rad/s do the reactances cancel?",
            5.0,
            "Balance ωL against 1/(ωC).",
            "At 5 rad/s the impedance is real. This differs from the free ringing frequency.",
          ],
          [
            "At this frequency what is the RMS current in A for a 12 V RMS drive?",
            1.5,
            "Only the resistance remains.",
            "12/8 gives the RMS current. A peak phasor would require a different amplitude.",
          ],
        ],
      },
    ],
  );
  projects.push({
    id: "inspect",
    title: "Compare two inspection policies",
    lessons: ["draws", "payout", "binomial"],
    lab: "draws",
    purpose:
      "Decide whether independent sampling is an adequate model when the batch is small.",
    model:
      "Five of ten items are faulty. Two uniform draws reveal a fault pair if both are faulty. Inspection costs 2 credits and a detected pair saves 18 credits.",
    steps: [
      [
        "For sampling without replacement, how many ordered pairs of distinct faulty items exist?",
        20.0,
        "After one faulty draw there are fewer choices.",
        "Five first choices leave four second choices among 90 ordered pairs overall.",
      ],
      [
        "What is the expected net saving without replacement, in credits?",
        2.0,
        "Weight the saving by the fraction of faulty pairs before subtracting cost.",
        "20/90 = 2/9 and the gross expected saving is 4 credits.",
      ],
      [
        "Return the first item and remix each time. What percentage of two-draw samples now give two faulty results?",
        25.0,
        "The second fault probability stays at one half.",
        "The binomial probability of two successes in two trials is 1/4.",
      ],
      [
        "By how many credits does this independent model overstate the expected net saving of the original policy?",
        0.5,
        "Compare 18 times the two probabilities. Fees cancel.",
        "The independent calculation gives 2.5 credits net. The sampling policy changes the recommendation when margins are narrow.",
      ],
    ],
  });
  projects.push({
    id: "washout",
    title: "Estimate a washout time",
    lessons: ["substitution", "parts", "tail", "primitive"],
    lab: "tail",
    purpose:
      "Check a normalized tracer model and estimate how long material stays in a tank. Time t is measured in minutes.",
    model:
      "For t ≥ 0 let u=t/2 and density f(t)=(1/2)exp(−u) per minute. A valid density integrates to one. The mean time integrates t f(t). The strip lab illustrates accumulation on a finite interval with a different integrand.",
    steps: [
      [
        "Under this substitution how many minutes of t correspond to one unit of u?",
        2,
        "Invert the linear substitution.",
        "The differential contributes 2 du, cancelling the density prefactor.",
      ],
      [
        "What is the total integrated mass on t ≥ 0?",
        1,
        "Take the limit of the integral of exp(−u).",
        "The accumulation 1−exp(−u) approaches 1 as the upper endpoint tends to infinity.",
      ],
      [
        "For the mean, integrate 2u exp(−u) by parts. What is the limit of the boundary term −2u exp(−u) as u grows?",
        0,
        "Compare exponential growth with a linear numerator.",
        "The exponential dominates. The lower boundary also gives zero.",
      ],
      [
        "What is the resulting mean in minutes?",
        2,
        "The remaining integral is twice the normalized exponential integral.",
        "Integrating 2 exp(−u) from zero to infinity gives two minutes.",
      ],
      [
        "At t = 2 ln 4 minutes, what percentage of the mass remains?",
        25,
        "Integrate from this cutoff to infinity.",
        "The remaining fraction is exp(−ln 4)=1/4. No finite cutoff removes the entire tail.",
      ],
    ],
  });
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
