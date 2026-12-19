// Each move names a quantity, a common wrong value and a reason.
((add) => {
  add(
    "bounds",
    "Domain and range of a radical",
    "Calculus I",
    "Continuity",
    1,
    "Order and square roots",
    (a, b) => [
      `On the closed input interval [0,${b}], restrict f(x) = √(x − ${a}) to its real domain. Find its maximum output.`,
      "Intersect the constraints before evaluating endpoints",
      "Include every input in the original interval",
      "The principal square root increases on nonnegative inputs.",
      [
        ["Least allowed input?", a, 0, "The radicand cannot be negative."],
        ["Greatest radicand?", b - a, b + a, "Use the largest allowed input."],
        [
          "Greatest output?",
          Math.sqrt(b - a),
          b - a,
          "Take the nonnegative root.",
        ],
      ],
    ],
  );
  add(
    "geometric",
    "Geometric series remainder",
    "Calculus II",
    "Sequences and series",
    3,
    "Fractional powers",
    (a, b) => [
      `A sensor records ${b} mJ in its first pulse and each subsequent pulse has 1/${a} of the preceding energy. How much energy remains after the first three pulses in this infinite model?`,
      "Sum a geometric tail",
      "Use the third pulse as the first omitted one",
      "A constant ratio below one makes successive tails scaled copies.",
      [
        ["Second pulse?", b / a, b * a, "Multiply once by the ratio.", "mJ"],
        [
          "First omitted pulse?",
          b / a ** 3,
          b / a ** 2,
          "The fourth pulse follows three reductions.",
          "mJ",
        ],
        [
          "Remaining energy?",
          b / (a ** 2 * (a - 1)),
          b / a ** 3,
          "Divide the first omitted term by one minus the ratio.",
          "mJ",
        ],
      ],
    ],
  );
  add(
    "span",
    "Recover basis coordinates",
    "Linear Algebra",
    "Vector spaces",
    3,
    "Linear systems",
    (a, b) => [
      `Use ordered basis u=(1,1), v=(1,−1) of the real plane. Write (${b},${a}) = cu + dv. Find the squared length of the coordinate pair (c,d).`,
      "Add and subtract the component equations",
      "Treat the basis as orthonormal",
      "The basis vectors are perpendicular but both have length √2.",
      [
        [
          "Coefficient c?",
          (b + a) / 2,
          b + a,
          "Add the equations to eliminate d.",
        ],
        [
          "Coefficient d?",
          (b - a) / 2,
          a - b,
          "Subtract the second equation from the first.",
        ],
        [
          "Squared coordinate length?",
          (b * b + a * a) / 2,
          b * b + a * a,
          "Square the coefficients and add.",
        ],
      ],
    ],
  );
  add(
    "decouple",
    "Separate coupled rates",
    "Differential Equations",
    "Systems",
    4,
    "Eigenvectors",
    (a, b) => [
      `For x′ = −2x + y and y′ = x − 2y with time in seconds and rates in inverse seconds, start at (${b},${a}). Find x at t = ln(2) seconds.`,
      "Evolve the sum and difference separately",
      "Decay both coordinates at the diagonal rate",
      "Adding cancels one unit of damping. Subtracting reinforces it.",
      [
        ["Initial sum?", b + a, b - a, "Sum the initial states."],
        [
          "Sum at the requested time?",
          (b + a) / 2,
          (b + a) / 4,
          "The sum satisfies S′ = −S.",
        ],
        [
          "Difference x−y then?",
          (b - a) / 8,
          (b - a) / 2,
          "The difference satisfies D′ = −3D.",
        ],
        [
          "Recover x?",
          (5 * b + 3 * a) / 16,
          (b + a) / 2,
          "Half the sum of S and D restores the first coordinate.",
        ],
      ],
    ],
  );
  add(
    "payout",
    "Expected net reward",
    "Probability",
    "Random variables",
    2,
    "Equal likelihood",
    (a, b) => [
      `A bag has ${a} gold and ${b} white tokens. Draw one uniformly. A gold token returns 12 credits and white returns zero. Entry costs 2 credits. Find expected net credits.`,
      "Weight outcomes by probability",
      "Average the two returns equally",
      "The certain entry fee applies on every draw.",
      [
        [
          "Probability of gold?",
          a / (a + b),
          a / b,
          "Count gold among all tokens.",
        ],
        [
          "Gross expectation?",
          (12 * a) / (a + b),
          6,
          "Weight each gross amount.",
          "credits",
        ],
        [
          "Net expectation?",
          (12 * a) / (a + b) - 2,
          (10 * a) / (a + b),
          "Subtract the unconditional cost.",
          "credits",
        ],
      ],
    ],
  );
  add(
    "interval",
    "Known-noise confidence interval",
    "Statistics",
    "Sampling",
    3,
    "Standard error",
    (a, b) => [
      `For ${a * a} independent normal readings with known population SD 3 mm and sample mean ${b} mm, give the upper endpoint of the two-sided mean interval using critical multiplier 1.96.`,
      "Scale noise by the square root of sample size",
      "Use the spread of individual readings",
      "The sampling variance of the average divides population variance by sample size.",
      [
        [
          "Standard error?",
          3 / a,
          3 / a ** 2,
          "Divide the SD by the square root of n.",
          "mm",
        ],
        [
          "Margin?",
          (1.96 * 3) / a,
          3 / a,
          "Scale uncertainty by the given multiplier.",
          "mm",
        ],
        [
          "Upper endpoint?",
          b + (1.96 * 3) / a,
          b - (1.96 * 3) / a,
          "Move above the observed mean by the margin.",
          "mm",
        ],
      ],
    ],
  );
  add(
    "branch",
    "Trace a conditional accumulator",
    "Programming I",
    "Control flow",
    2,
    "Integers and comparisons",
    (a, b) => [
      `Start total at zero. For integer i from 1 through ${b}, add i if i ≤ ${a}, otherwise subtract one. Find the final total.`,
      "Split the loop at the last true test",
      "Exclude the equality case",
      "Only one branch runs per visit.",
      [
        [
          "Total after the last true test?",
          (a * (a + 1)) / 2,
          (a * (a - 1)) / 2,
          "Sum integers through the threshold.",
        ],
        [
          "Subtractions remaining?",
          b - a,
          b - a + 1,
          "The next index is one beyond the threshold.",
        ],
        [
          "Final total?",
          (a * (a + 1)) / 2 - b + a,
          (a * (a + 1)) / 2 + b - a,
          "Subtract once for each remaining visit.",
        ],
      ],
    ],
  );
  add(
    "stack",
    "Undo a batch",
    "Data Structures",
    "Stacks and queues",
    2,
    "Last in first out",
    (a, b) => [
      `Push labels 1 through ${b} in order onto empty stack S. Move ${a} labels one at a time by popping S and pushing onto empty T. Then pop T once. Find the new top of T.`,
      "Reverse the order of the moved segment",
      "Read the destination as a queue",
      "Each transfer places the latest popped item above all earlier arrivals.",
      [
        ["Top remaining on S?", b - a, b - a + 1, "The highest labels moved."],
        [
          "Value popped from T?",
          b - a + 1,
          b,
          "The smallest moved label arrived last.",
        ],
        ["New top on T?", b - a + 2, b - a, "The previous arrival is exposed."],
      ],
    ],
  );
  add(
    "invariant",
    "Prove a triangular loop count",
    "Algorithms",
    "Complexity",
    3,
    "Loop invariants",
    (a, b) => [
      `An outer loop runs i from 1 through ${b}. Inspect pass ${a}. Its inner loop increments an initially zero counter once per j from 1 through i. Use the invariant at the end of each outer pass. Predict the final count and the increase if the outer bound doubles.`,
      "Preserve the prefix sum invariant",
      "Count a square of iterations",
      "After k passes the count is k(k+1)/2. The next pass adds k+1 and preserves this identity.",
      [
        [
          "Counter after pass " + a + "?",
          (a * (a + 1)) / 2,
          a * a,
          "Pair opposite ends of the prefix.",
        ],
        [
          "Final counter?",
          (b * (b + 1)) / 2,
          b * b,
          "Use the invariant at termination.",
        ],
        [
          "Additional increments on doubling?",
          (b * (3 * b + 1)) / 2,
          (b * (b + 1)) / 2,
          "Subtract the original triangle from the larger one.",
        ],
      ],
    ],
  );
  add(
    "mesh",
    "Solve two coupled meshes",
    "Circuits I",
    "Kirchhoff laws",
    4,
    "Linear elimination",
    (a, b) => [
      `Two clockwise meshes share a 1 Ω branch. Their private resistors are ${a} Ω left and 1 Ω right. The left has a ${b} V clockwise rise, the right has no source. Find shared current in the left loop direction.`,
      "Subtract opposing mesh currents",
      "Add the clockwise currents in the shared branch",
      "The right loop drop equation is 2Iᵣ − Iₗ = 0.",
      [
        [
          "Ratio Iᵣ/Iₗ?",
          0.5,
          2,
          "The right resistor drop equals the shared drop.",
        ],
        [
          "Left current?",
          b / (a + 0.5),
          b / (a + 1),
          "Substitute half the left current into the left loop equation.",
          "A",
        ],
        [
          "Shared current?",
          b / (2 * a + 1),
          b / a,
          "Subtract the right current from the left.",
          "A",
        ],
      ],
    ],
  );
  add(
    "sources",
    "Superpose ideal sources",
    "Circuits I",
    "Nodal analysis",
    3,
    "Parallel resistance",
    (a, b) => [
      `A node connects through separate 3 Ω resistors to ideal ${a} V and ${b} V rails and to ground. Find the power in the grounded resistor.`,
      "Superpose node voltages before squaring",
      "Add separate source powers",
      "Short the inactive voltage source while keeping its resistor.",
      [
        [
          "First rail contribution to node voltage?",
          a / 3,
          a / 2,
          "Two equal resistors remain in parallel to ground.",
          "V",
        ],
        [
          "Both rails active, node voltage?",
          (a + b) / 3,
          (a + b) / 2,
          "Add the two signed contributions.",
          "V",
        ],
        [
          "Ground branch power?",
          (a + b) ** 2 / 27,
          (a * a + b * b) / 27,
          "Power is quadratic in the combined voltage.",
          "W",
        ],
      ],
    ],
  );
  add(
    "damping",
    "Classify an RLC transient",
    "Circuits II",
    "RLC circuits",
    4,
    "Quadratic roots",
    (a, b) => [
      `A source-free series circuit has L = 1 H, R = ${2 * a} Ω and C = 1/${a * a + b} F. Determine the angular frequency of damped oscillation.`,
      "Complete the characteristic square",
      "Use the undamped natural frequency",
      "Divide the charge equation by L. The real part sets decay and the imaginary part sets oscillation.",
      [
        [
          "Positive decay rate R/(2L)?",
          a,
          2 * a,
          "Halve the linear coefficient.",
          "1/s",
        ],
        [
          "Natural angular frequency squared?",
          a * a + b,
          b,
          "Use the reciprocal LC product.",
          "1/s²",
        ],
        [
          "Damped angular frequency?",
          Math.sqrt(b),
          Math.sqrt(a * a + b),
          "Subtract squared decay before taking the root.",
          "rad/s",
        ],
      ],
    ],
  );
  add(
    "phasor",
    "Resolve a sinusoidal current",
    "Circuits II",
    "AC phasors",
    3,
    "Complex division",
    (a, b) => [
      `An RMS source phasor ${b} + 0i V drives series impedance ${a} + 2i Ω. Find the signed imaginary component of current.`,
      "Divide using the conjugate",
      "Divide voltage by reactance alone",
      "Use RMS phasors with exp(iωt) time convention.",
      [
        [
          "Squared impedance magnitude?",
          a * a + 4,
          a + 2,
          "Add squared components.",
          "Ω²",
        ],
        [
          "Real current component?",
          (a * b) / (a * a + 4),
          b / a,
          "Use the real part of voltage times conjugate impedance over squared magnitude.",
          "A",
        ],
        [
          "Imaginary current component?",
          (-2 * b) / (a * a + 4),
          (2 * b) / (a * a + 4),
          "Conjugation changes the reactive sign.",
          "A",
        ],
      ],
    ],
  );
  add(
    "warp",
    "Transform a pulse",
    "Signals and Systems",
    "Signal properties",
    2,
    "Affine inequalities",
    (a, b) => [
      `x(t) is unity on [0,${b}] seconds and zero elsewhere. For y(t) = x(${a}t − 1) with a one-second offset inside the argument, find pulse duration.`,
      "Solve both support inequalities",
      "Shift after scaling by a full second",
      "Find when the argument lies inside the original support.",
      [
        ["First active time?", 1 / a, 1, "Set the argument to zero.", "s"],
        [
          "Last active time?",
          (b + 1) / a,
          b / a + 1,
          "Set the argument to the old endpoint.",
          "s",
        ],
        [
          "Duration?",
          b / a,
          b * a,
          "Subtract the endpoints. Translation does not change width.",
          "s",
        ],
      ],
    ],
  );
  add(
    "spectrum",
    "Transform a centered pulse",
    "Signals and Systems",
    "Fourier transform",
    3,
    "Sinusoidal integrals",
    (a, b) => [
      `A centered rectangular pulse has amplitude ${b} V and duration ${a} s. Under the exp(−i2πft) Fourier convention find its first positive spectral null.`,
      "Integrate across the symmetric support",
      "Use half-width as the full period",
      "Opposite sine terms cancel. The cosine integral has a removable limit at zero.",
      [
        [
          "Transform at zero frequency?",
          a * b,
          b,
          "The DC value is the area.",
          "V·s",
        ],
        [
          "Imaginary part at any real frequency?",
          0,
          b,
          "An odd integrand cancels over a symmetric interval.",
          "V·s",
        ],
        [
          "First positive null?",
          1 / a,
          2 / a,
          "The first complete cancellation fits one cycle across the duration.",
          "Hz",
        ],
      ],
    ],
  );
})(StepUp.practice.register);
