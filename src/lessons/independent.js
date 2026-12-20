// Use the same lesson registry and probe format as the core sequences.
(({ add }, { checks, variants, needs, paths }) => {
  function lesson(
    id,
    title,
    skill,
    prior,
    notice,
    formula,
    why,
    condition,
    example,
    steps,
    warning,
    connections,
    first,
    second,
  ) {
    add(
      id,
      title,
      skill,
      notice,
      formula,
      why,
      condition,
      example,
      steps,
      warning,
      connections,
    );
    checks[id] = first;
    variants[id] = second;
    needs[id] = prior;
  }
  const later = (StepUp.teaching.later = {});
  lesson(
    "signs",
    "Track signs through zeros and poles",
    "implication",
    "order factor",
    "Sketch the line before clearing a denominator. A zero of even order touches the axis without changing side.",
    "R(x)=(x−2)²(x+1)/(x−4)",
    "On any interval without a zero or pole the continuous quotient keeps its sign. Odd multiplicities reverse it when crossed.",
    "Factor over the reals and retain exclusions from the original domain even after cancellation.",
    "Solve R(x) ≤ 0. How many integers qualify?",
    [
      "Mark −1 and 2 as zeros and 4 as forbidden. Start positive to the right of 4.",
      "Crossing 4 gives negative. At 2 the double factor touches zero. Crossing −1 restores positive.",
      "Include both zeros but never the pole. The interval [−1,4) contains five integers.",
    ],
    "A canceled factor can leave a hole. Clearing a denominator of unknown sign can reverse the inequality.",
    "Use the same chart for derivative signs between stationary points and poles.",
    [
      "Count integers where (x−1)/(x+3) < 0.",
      3,
      "The open interval runs from −3 to 1.",
    ],
    [
      "How many real zeros survive in (x−2)²/(x−2)?",
      0,
      "Keep the exclusion at 2.",
    ],
  );
  later.signs = [
    "A gain (x+2)(x−3)/(x−1) must be nonnegative. How many integer settings from −3 to 4 work?",
    5,
    "Use [−2,1) and [3,4]. The pole is unsafe.",
  ];
  lesson(
    "mixedTests",
    "Select a convergence argument",
    "endpoints",
    "comparison ratioTest endpoints",
    "Inspect signs and the dominant scale. An inconclusive test tells you to change tools.",
    "aₙ=(−1)ⁿ n/(n²+4), n≥1",
    "Polynomial ratios often need comparison. Exponential factors invite a root test. A ratio limit of one decides neither convergence nor divergence.",
    "For alternating convergence require eventual decrease to zero. For limit comparison use positive terms and a finite positive ratio limit.",
    "Classify Σaₙ and find the limit of n times its magnitude.",
    [
      "The magnitude ratio tends to one. Compare magnitudes instead with 1/n.",
      "n²/(n²+4) tends to 1. The harmonic comparison rules out absolute convergence.",
      "The derivative of x/(x²+4) is negative beyond 2. Magnitudes vanish, so the alternating sum converges conditionally.",
    ],
    "Alternation alone cannot fix a nonzero term limit.",
    "Power series often need a fresh argument at each endpoint.",
    [
      "For Σ n³/4ⁿ the ratio limit is 1/k. Find k.",
      4,
      "The cubic factor ratio tends to one.",
    ],
    [
      "How many of Σ1/n, Σ1/n² and Σ(−1)ⁿ/√n converge absolutely, starting at one?",
      1,
      "Use positive p-series after taking magnitudes.",
    ],
  );
  later.mixedTests = [
    "A correction at stage n is ((2n+1)/(5n))ⁿ. Give the limiting nth root as a percent.",
    40,
    "The root removes the exponent and the limit is below one.",
  ];
  lesson(
    "consistent",
    "Distinguish redundancy from contradiction",
    "elimination",
    "rank",
    "A dependent sensor can repeat a measurement or contradict it. Look at the right column as carefully as the left.",
    "rank A = rank [A ∣ b] for consistency",
    "Elimination preserves all solutions. An extra pivot in the last column produces an impossible row. Otherwise each free variable adds one dimension.",
    "Linear equalities over the reals. Use exact readings here. Rounded data may require a residual tolerance.",
    "Compare x+2y−z=3 with 2x+4y−2z=7. Find the residual right side after elimination.",
    [
      "Subtract twice the first row from the second.",
      "All coefficients vanish but the right side is 7−6=1. No solution exists.",
      "Replacing 7 with 6 makes a redundant equation. Then x=3−2y+z, with two free parameters.",
    ],
    "Rank deficiency alone does not guarantee infinitely many solutions.",
    "A least-squares residual can expose incompatible observations.",
    [
      "A consistent system has seven unknowns and three pivots. How many free variables?",
      4,
      "Subtract coefficient rank from the number of columns.",
    ],
    [
      "A has rank two while the augmented matrix has rank three. How many solutions?",
      0,
      "The last column supplies an impossible pivot.",
    ],
  );
  later.consistent = [
    "Sensors read x−y=4 and 3x−3y=9. By what signed amount must the second reading change for exact agreement?",
    3,
    "Triple the first reading and subtract the current second reading.",
  ];
  lesson(
    "jordanChain",
    "Recover a missing independent mode",
    "decouple",
    "defective eigen",
    "When a repeated eigenvalue supplies only one direction, look for a vector that maps to that direction under the shifted matrix.",
    "(A−λI)w=v, (A−λI)v=0 ⇒ y=e^(λt)(w+tv)",
    "The derivative of tv supplies the extra v in Aw. This produces a solution starting at w, independent of the pure eigenmode.",
    "Constant matrix, v nonzero and a valid chain. Repetition alone does not imply a missing eigenvector.",
    "For A=[[−2,3],[0,−2]] and w=(0,1), find the coefficient of t in the first component after removing the exponential.",
    [
      "Subtract −2I. The shifted matrix sends w to v=(3,0) and v to zero.",
      "The solution is e^(−2t)(3t,1), so the coefficient is 3.",
      "At zero the value is w and the derivative is (3,−2)=Aw. The transient decays despite its linear factor.",
    ],
    "Using a second copy of the same eigenvector cannot represent initial state w.",
    "A repeated pole in a cascade can produce a polynomial times a decaying exponential.",
    [
      "For A=[[1,5],[0,1]] and w=(0,2), find the first entry of (A−I)w.",
      10,
      "Use only the shifted off-diagonal entry.",
    ],
    [
      "For y₁=t exp(−t), when does y₁ peak on t≥0?",
      1,
      "Its derivative changes sign at one.",
    ],
  );
  later.jordanChain = [
    "For A=[[0,2],[0,0]], initial state (1,3), find the first component at t=2.",
    13,
    "The second component stays 3, so the first grows at rate 6.",
  ];
  lesson(
    "switchDrive",
    "Carry state across a switching time",
    "forcing",
    "forcing laplace",
    "A finite jump in drive changes the slope immediately. The state must carry the history from the previous interval.",
    "y′+ky=b ⇒ y(t)=b/k+(y(T)−b/k)e^(−k(t−T))",
    "Shift time to the switch and measure distance from the new equilibrium. A bounded input integrated across a shrinking interval contributes vanishing change.",
    "Positive constant k on each segment, finite step inputs and no impulses.",
    "y′+y=8 until T=ln 2, then the drive is 2. Start at zero. Find y(2T).",
    [
      "The first interval covers one half-life. The state reaches 8(1−1/2)=4.",
      "Use 4 as the new initial value at T. The new equilibrium is 2.",
      "One half-life later the deviation halves to 1, giving y=3.",
    ],
    "Reset the clock at the switch, not the state.",
    "For circuits this continuity describes capacitor voltage under finite current.",
    [
      "A state at 12 relaxes toward 4 for one half-life. Find its new value.",
      8,
      "Halve the deviation from 4.",
    ],
    [
      "For y′+3y=b, b jumps from 7 to 2. Find the signed jump in y′.",
      -5,
      "The state term cancels across the switch.",
    ],
  );
  later.switchDrive = [
    "A tank starts at 4 and relaxes toward 36 for one half-life, then toward zero for two half-lives. Find the final level.",
    5,
    "The switch level is 20 and two halvings leave one quarter.",
  ];
  lesson(
    "sliceLaw",
    "Normalize a conditional density",
    "joint",
    "joint primitive",
    "Slice the joint region at the observed coordinate. The allowable interval changes with that coordinate.",
    "f(Y∣X=x)=f(x,y)/fX(x)",
    "Divide the slice height by its total area. This gives a density with unit integral even though an exact point has probability zero.",
    "Use a continuous density on its stated support and a finite positive marginal at the conditioning value.",
    "A uniform triangle has density 2 for 0<y<x<1. At x=3/4 find P(Y<1/4 ∣ X=x).",
    [
      "The slice runs from zero to 3/4 so its area is 3/2.",
      "Divide 2 by 3/2. The conditional density is 4/3 along that slice.",
      "Integrate over the first quarter to obtain 1/3. Across the entire slice the integral is one.",
    ],
    "A density can exceed one. The probability of an interval cannot.",
    "Draw a sensor acceptance region before computing probabilities from a continuous measurement.",
    [
      "Uniform on 0<y<x<1. At x=1/5 find the conditional density at y=1/10.",
      5,
      "Divide by the slice width.",
    ],
    [
      "Uniform on 0<x<y<1. Given x=1/2, what percent have y>7/8?",
      25,
      "Compare the top eighth with the remaining half.",
    ],
  );
  later.sliceLaw = [
    "On 0<y<x<1 the joint density is 6y. Given x=1/2, what percent have y<1/5?",
    16,
    "Integrating a ramp makes the probability the squared width ratio (2/5)².",
  ];
  lesson(
    "designAudit",
    "Find the independent sampling unit",
    "student",
    "student testmean",
    "Before choosing a standard error, identify what could have been sampled independently. Repeated readings can share a source of error.",
    "t = (d̄−δ₀)/(s_d/√n)",
    "Within each pair a common offset cancels. Treat the independent differences as one sample. Counting correlated readings separately makes uncertainty look too small under positive within-unit correlation.",
    "Exact paired t inference assumes independent normal differences with common variance. Severe skew in a small sample requires another justified procedure.",
    "Six independent subjects each give a before and after measurement. For normal differences with sample SD 3, find the variance estimate for the mean difference.",
    [
      "There are six differences, not twelve independent measurements.",
      "Estimate the variance of a single difference by 3²=9.",
      "Divide by six to get 1.5 squared units. The t reference uses five degrees of freedom.",
    ],
    "Unrelated groups cannot be paired by simply sorting their outcomes.",
    "An instrument can take many readings without increasing the number of independent specimens.",
    [
      "Fourteen independent matched pairs give normal differences. Find the t degrees of freedom.",
      13,
      "Estimate one mean across pairs.",
    ],
    [
      "Three subjects each provide ten correlated readings. How many independent subject means are available if subjects are independent?",
      3,
      "Average within each subject first.",
    ],
  );
  later.designAudit = [
    "A trial randomizes 8 whole schools, four per arm. A pooled t test compares independent normal school means with equal variance. Find its degrees of freedom.",
    6,
    "Each of two fitted arm means costs one degree of freedom.",
  ];
  lesson(
    "descent",
    "Prove a recursive call stops",
    "recursive",
    "recursive logic",
    "A base case only helps if every branch approaches it. Name a quantity that cannot decrease forever.",
    "m(n)∈ℕ₀ and m(next)<m(n) on every recursive call",
    "A strictly descending chain of nonnegative integers is finite. Count the stopping call separately from the transitions.",
    "Use integer inputs, finite work outside calls and a base case covering every minimal state.",
    "Stop for n≤1. Otherwise recurse on floor(n/2). How many calls including the initial one start from 19?",
    [
      "Use m=n. For every integer n≥2 the next value is at most n−1.",
      "The chain is 19,9,4,2,1.",
      "Four strict decreases give five calls. With ceil(n/2) and a base only at zero, 1 would loop.",
    ],
    "A decreasing positive real may approach zero without reaching it.",
    "For splitting algorithms distinguish call depth from total number of nodes in the recursion tree.",
    [
      "Starting at 17 subtract 3 until n≤2. Count transitions.",
      5,
      "Stop at 2 and count edges.",
    ],
    [
      "For positive integers, how many fixed points does ceil(n/2) have?",
      1,
      "Only 1 fails to decrease.",
    ],
  );
  later.descent = [
    "Two indices start at 1 and 18. Each call moves both inward one until left≥right. Count all calls including the terminal one.",
    10,
    "The gap starts at 17 and loses two per transition. Include the final call.",
  ];
  lesson(
    "discovery",
    "Predict a breadth-first queue",
    "breadth",
    "breadth queue",
    "Discovery fixes the first parent before a vertex is removed. A second incoming edge must not create another copy.",
    "distance(child)=distance(parent)+1 at first discovery",
    "FIFO keeps a frontier ordered by hop count. Earlier layers have already had the chance to discover each vertex.",
    "Unweighted directed edges, mark on enqueue and visit outgoing neighbors in listed order.",
    "Edges 0→2,1 in that order, 2→3,4 and 1→4,5. Start at 0. Which vertex is removed fourth?",
    [
      "After removing 0 the queue is [2,1]. Mark both.",
      "Remove 2 and append 3,4. Remove 1 and append only 5 because 4 is already marked.",
      "The queue is [3,4,5]. Vertex 3 leaves fourth, and 4 keeps parent 2.",
    ],
    "Changing neighbor order can change parents but cannot shorten the minimum hop count.",
    "A router flood must suppress duplicates even when two shortest paths tie.",
    [
      "From 0 visit 1 then 2. Both point to 3 and there are no other edges. Who first parents 3?",
      1,
      "Vertex 1 leaves the queue first.",
    ],
    [
      "A directed diamond has two length-two paths from source to sink and no other edges. Count enqueues including the source.",
      4,
      "Each distinct vertex enters once.",
    ],
  );
  later.discovery = [
    "Edges 0→1,2 then 1→3 and 2→4 and 3→5 and 4→5. How many hops to 5 from 0?",
    3,
    "Trace the layers {0}, {1,2}, {3,4}, {5}.",
  ];
  lesson(
    "movingBounds",
    "Split a moving convolution window",
    "shift",
    "piecewise overlap",
    "Slide the reflected second signal along the first. Intersect supports before collecting internal breakpoints.",
    "a≤τ≤b and c≤t−τ≤d ⇒ max(a,t−d)≤τ≤min(b,t−c)",
    "Reflection reverses the limits. Any jump inside the intersection creates an additional integral.",
    "Ordinary integrable pulses. A zero-width or empty overlap contributes zero. Handle impulses separately.",
    "x=1 on [0,2) and 3 on [2,5]. h=1 on [1,4]. Both vanish elsewhere. Compute (x∗h)(5).",
    [
      "At time 5 the reflected support runs from 1 to 4.",
      "Intersect with [0,5] and split at 2. The first length is one, the second two.",
      "The weighted area is 1·1+3·2=7. No reversal of x is needed.",
    ],
    "Multiplying the full overlap by one height misses the internal jump.",
    "A delayed moving average includes only the part of a signal inside its integration window.",
    [
      "For supports [1,6] and [2,4], find the lower integration limit at t=8.",
      4,
      "Use the larger of 1 and 8−4.",
    ],
    [
      "Two unit-height pulses occupy [0,2] and [3,6]. Find their convolution at t=3.",
      0,
      "A single touching point contributes no area.",
    ],
  );
  later.movingBounds = [
    "A ramp x(τ)=2τ on [0,4] passes through a unit-height window on [1,3]. Both vanish elsewhere. Find the output at 5.",
    12,
    "Integrate 2τ from 2 to 4.",
  ];
  lesson(
    "twoSided",
    "Invert with a specified region of convergence",
    "cascade",
    "roc fractions",
    "The same rational transform can encode different time supports. Draw a vertical line inside the convergence strip before choosing each side.",
    "1/(s−a) ↔ e^(at)u(t) on Re s>a, or −e^(at)u(−t) on Re s<a",
    "Integration over negative time reverses the boundary contribution. The minus sign restores the same rational expression.",
    "Bilateral Laplace transform with simple real poles. The common open strip must be nonempty.",
    "Invert 1/(s+1)−1/(s+4) on −4<Re s<−1. Find the jump y(0+)−y(0−).",
    [
      "The line lies left of −1. That pole supplies −exp(−t) for t<0.",
      "It lies right of −4. With the negative residue the other term is −exp(−4t) for t>0.",
      "Both one-sided limits are −1. The jump is zero. The strip excludes the imaginary axis, so this impulse response is not absolutely integrable.",
    ],
    "A pole list alone leaves causality undetermined.",
    "Compare a real-time filter with offline smoothing that uses future data.",
    [
      "For 3/(s+2) with Re s<−2 find the left limit at zero.",
      -3,
      "An anticausal exponential has the opposite coefficient.",
    ],
    [
      "For a causal transform with uncanceled poles −5 and −2, give the left boundary of the ROC.",
      -2,
      "The rightmost pole controls decay.",
    ],
  );
  later.twoSided = [
    "An absolutely integrable impulse response has transform 2/(s−1)+5/(s+2). Find its jump at zero.",
    7,
    "The strip must include zero. Limits are −2 on the left and 5 on the right.",
  ];
  lesson(
    "reachable",
    "Check controllability before feedback design",
    "state",
    "state rank",
    "An actuator can steer a second state indirectly through coupling. Inspect the immediate direction and where the dynamics send it.",
    "ẋ=Ax+Bu, C=[B AB], rank C=2 for full controllability in two dimensions",
    "The response combines directions e^(At)B. In two dimensions higher powers of A reduce to combinations of I and A. If AB is parallel to B, the response from zero stays on a line.",
    "Continuous linear time-invariant two-state model, one unrestricted scalar input, full state available for feedback.",
    "Take A=[[0,1],[−6,−5]] and B=(0,1)ᵀ. Find det C and the feedback gains for poles −3,−4.",
    [
      "AB=(1,−5)ᵀ. The columns of C have determinant −1 so both directions are reachable.",
      "For u=−k₁x₁−k₂x₂ the characteristic polynomial is s²+(5+k₂)s+6+k₁.",
      "Match s²+7s+12 to obtain k₁=6 and k₂=2. Stability does not guarantee a feasible control effort.",
    ],
    "A stable uncontrolled mode need not be movable by feedback.",
    "In a motion system, force changes velocity first and reaches position through integration.",
    [
      "A is diagonal and B=(1,0)ᵀ. Find rank [B AB].",
      1,
      "Both columns point along the first axis or vanish.",
    ],
    [
      "For A=[[0,3],[1,0]] and B=(0,2)ᵀ find det [B AB].",
      -12,
      "The second column is (6,0)ᵀ.",
    ],
  );
  later.reachable = [
    "Feedback gives s²+(4+k₂)s+2+k₁. To place poles at −2 and −5, find k₁.",
    8,
    "Equate constant coefficients to the product of the desired roots.",
  ];

  for (const id of Object.keys(later)) {
    StepUp.teaching.relatedOnly.add(id);
    const anchor = needs[id].split(" ")[0];
    for (const path of paths) {
      const i = path.ids.indexOf(anchor);
      if (i >= 0) path.ids.splice(i + 1, 0, id);
    }
  }
})(StepUp.library, StepUp.teaching);

StepUp.contexts = [
  {
    id: "rinse",
    type: "Cross-disciplinary",
    lesson: "substitution",
    name: "Rinse a mixing tank",
    prompt:
      "A detector accumulates dose at rate 2t/(1+t²) for 0≤t≤√3 in normalized time. The stored value is exp(total dose). Find the stored value.",
    answer: "4",
    question:
      "Name the quantity changing at rate 2t. Why must it stay positive?",
    why: "Set u=1+t². The new bounds are 1 and 4, so the dose is ln 4. Exponentiation restores 4. The log is safe throughout.",
  },
  {
    id: "settling",
    type: "Cross-disciplinary",
    lesson: "fractions",
    name: "Read a filter transient",
    prompt:
      "A causal filter has transfer function 6/((s+1)(s+4)). At t=ln 2 seconds, find its impulse response. Use the pair 1/(s+a) ↔ exp(−at) for t>0.",
    answer: "7/8",
    question: "What must cancel at the instant of switching?",
    why: "The residues are 2 and −2. The response starts at zero and is 2(1/2−1/16)=7/8. The causal support fixes both exponentials.",
  },
  {
    id: "diffusion",
    type: "Cross-disciplinary",
    lesson: "eigen",
    name: "Follow two mixing chambers",
    prompt:
      "Each minute two equal chambers exchange a quarter of their contents. Initial concentrations are 14 and 2. Find the higher concentration after three exchanges.",
    answer: "8.75",
    question: "Which component is conserved and which decays?",
    why: "The mean 8 is fixed. The antisymmetric component (6,−6) has eigenvalue 1/2. After three steps the positive deviation is 6/8.",
  },
  {
    id: "layout",
    type: "Near",
    lesson: "optimum",
    name: "Buy screen space",
    prompt:
      "A rectangular display has total perimeter 40 cm. Margins remove 4 cm from its total width and 2 cm from its total height. Find the outer width in cm maximizing visible area.",
    answer: "11",
    question: "Is it the outer or inner rectangle that should be square?",
    why: "The visible dimensions are w−4 and 18−w. Their sum is 14 on 4<w<18, so both should be 7. Restore the width margin to obtain 11.",
  },
  {
    id: "buffers",
    type: "Cross-disciplinary",
    lesson: "momentum",
    name: "Synchronize two buffers",
    prompt:
      "Two reservoirs of identical fluid contain 3 L at 8 mg/L and 5 L at 2 mg/L. Mix without reaction or volume loss. How many mg of solute are in a 2 L sample of the uniform mixture?",
    answer: "8.5",
    question: "What extensive quantity can be added before averaging?",
    why: "Conserve mass like momentum in a sticking collision. Total solute is 34 mg throughout 8 L. A quarter of the volume contains 8.5 mg.",
  },
  {
    id: "mirror",
    type: "Near",
    lesson: "identity",
    name: "Cancel a signal bias",
    prompt:
      "A sensor integrates 4+t³+sin t from −3 to 3. Find the signed integral without constructing a primitive.",
    answer: "24",
    question: "Which contributions cancel in reflected pairs?",
    why: "Both nonconstant terms are odd and integrable on the symmetric interval. The constant contributes 4 times the duration 6.",
  },
  {
    id: "ledger",
    type: "Cross-disciplinary",
    lesson: "invariant",
    name: "Audit a distributed ledger",
    prompt:
      "Three accounts begin with 40, 30 and 20 credits. Every transfer moves an integer amount between accounts and burns 2 extra credits. After seven transfers the first two hold 14 and 21. Find the third balance.",
    answer: "41",
    question: "Can a changing total still define an invariant?",
    why: "Total balance plus twice the transfer count stays 90. The final total is 76, so subtracting 35 leaves 41.",
  },
  {
    id: "mapping",
    type: "Near",
    lesson: "sector",
    name: "Flatten a circular sensor",
    prompt:
      "A disk of radius 4 has sensitivity proportional to squared distance from its center. What percentage of the total response to uniform illumination comes from the inner disk of radius 2?",
    answer: "6.25",
    question: "Why does the ratio of areas alone fail?",
    why: "Each radial strip contributes in proportion to r² times 2πr dr. Integrating gives a fourth-power law, so the fraction is (2/4)⁴=1/16.",
  },
];
