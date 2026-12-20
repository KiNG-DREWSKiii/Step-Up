// Exact authored fragments only. Do not infer meaning from a student's input.
StepUp.reasoning = (() => {
  const annotations = {
    chain: [
      [
        "f′(x)",
        "Instantaneous rate",
        "The prime measures how fast the output changes per input unit at this point.",
        "For position t² metres at t=3 seconds the rate is 6 m/s.",
        "tangent",
      ],
      [
        "h→0",
        "Approach from either side",
        "Take smaller nonzero signed steps. A finite derivative needs the two rates to agree.",
        "For x² the slope across a step is 2x+h, approaching 2x.",
        "limit",
      ],
      [
        "(f(x+h)−f(x))/h",
        "Secant slope",
        "Divide the entire output change by the input change before taking the limit.",
        "From 2 to 3 the square rises by 5 over a step of 1.",
        "affine",
      ],
    ],
    elimination: [
      [
        "R₂",
        "Row index",
        "The subscript selects equation two, including its right-hand side.",
        "In x+y=4 and x−y=2 the second augmented row is (1,−1,2).",
        "balance",
      ],
      [
        "←",
        "Replacement",
        "Read the old values on the right first. Adding a multiple of another row is reversible by subtraction.",
        "With k=−1 the new second row in the example is (0,−2,−2).",
        "elimination",
      ],
      [
        "kR₁",
        "Scaled equation",
        "Multiply every entry by the same scalar so an unwanted coefficient cancels.",
        "If row one begins with 2 and row two with 6, choose k=−3.",
        "matvec",
      ],
    ],
    forcing: [
      [
        "y′",
        "Time derivative",
        "Under constant forcing, rate of change equals input minus loss.",
        "If b=6 units/s, k=2 per second and y=1 unit, the slope is 4 units/s.",
        "chain",
      ],
      [
        "b/k",
        "Equilibrium",
        "Set the derivative to zero. This constant particular solution requires nonzero k.",
        "At 6 units/s with k=2 per second the level holds at 3 units.",
        "balance",
      ],
      [
        "(y₀ − b/k)",
        "Initial displacement",
        "Subtract the steady level to isolate the transient.",
        "Starting at 1 with equilibrium 3 gives −2 units of displacement.",
        "affine",
      ],
      [
        "e^(−kt)",
        "Exponential factor",
        "The exponent is dimensionless. A positive k damps the initial deviation.",
        "After one time constant the multiplier is exp(−1).",
        "logs",
      ],
    ],
    binomial: [
      [
        "P(X=k)",
        "Event probability",
        "X counts successes and k names one possible count.",
        "Exactly two heads among three fair tosses occurs in three of eight equally likely strings.",
        "draws",
      ],
      [
        "C(n,k)",
        "Combinations",
        "Choose the k successful positions without ordering them. Require integer 0 ≤ k ≤ n.",
        "For n=3 and k=2 choose positions 12, 13 or 23.",
        "counting",
      ],
      [
        "pᵏ (1−p)ⁿ⁻ᵏ",
        "One trial pattern",
        "Independence and the same success probability at each trial let us multiply the factors.",
        "At p=1/2 a specific string of three results has probability 1/8.",
        "powers",
      ],
    ],
    loss: [
      [
        "Σ",
        "Sum over samples",
        "Add one contribution for each paired measurement in the dataset.",
        "For two residuals 2 and −1 the sum of squares is 5.",
        "notation",
      ],
      [
        "wxᵢ−yᵢ",
        "Signed residual",
        "The index i pairs the input with its target. Subtract target from the prediction.",
        "At w=2, input 3 and target 7 the residual is −1.",
        "affine",
      ],
      [
        "½",
        "Scale the objective",
        "The positive factor keeps minimizers unchanged and cancels the two from differentiation.",
        "Half the squared residual −1 gives loss 0.5.",
        "powers",
      ],
      [
        "Σxᵢ(wxᵢ−yᵢ)",
        "Chain rule",
        "A change of weight moves sample i’s prediction by xᵢ times that change.",
        "A residual of −1 at input 3 contributes −3 to the derivative.",
        "chain",
      ],
    ],
    harmonics: [
      [
        "⟨f,g⟩",
        "Average product",
        "This real signal inner product measures alignment over the chosen period.",
        "Over a full cycle the average product of sine and cosine is zero.",
        "dot",
      ],
      [
        "(1/T)",
        "Normalize by duration",
        "T is a positive period. Divide total accumulated product by elapsed time.",
        "A constant product 6 over two seconds integrates to 12 and averages to 6.",
        "primitive",
      ],
      [
        "∫₀ᵀ fg dt",
        "Accumulate products",
        "Multiply at matching times, then integrate. For voltage signals the integral has units V²·s.",
        "For f=g=sin t over a full 2π cycle the integral is π.",
        "identity",
      ],
      [
        "⟨x,x⟩",
        "Mean square",
        "Pair a signal with itself. Converting voltage squared to watts requires dividing by resistance.",
        "A 2 V peak sinusoid has mean square 2 V² and yields 1 W across 2 Ω.",
        "ohm",
      ],
    ],
    flux: [
      [
        "∮",
        "Closed surface integral",
        "Count signed electric flux through the whole enclosing surface. Here dA signals a surface rather than a path.",
        "A uniform field has zero net flux through a closed empty box.",
        "primitive",
      ],
      [
        "E · n",
        "Normal projection",
        "Take the component along the outward unit normal. A tangential field contributes nothing.",
        "A field of 4 N/C making 60° with the normal contributes 2 N/C.",
        "dot",
      ],
      [
        "dA",
        "Area element",
        "Weight the normal component by each tiny area in square metres.",
        "On a flat 3 m² patch a constant normal component of 2 N/C gives 6 N·m²/C.",
        "projection",
      ],
      [
        "Qinside / ε₀",
        "Gauss’s law",
        "Use total enclosed charge and vacuum permittivity. Only symmetry justifies pulling the field magnitude outside the integral.",
        "Equal and opposite enclosed charges give zero net flux, even with nonzero local field.",
        "flux",
      ],
    ],
  };
  // Each path is a finite sequence of justified claims, not a general theorem prover.
  const proofs = [];
  function add(id, lesson, claim, given, routes) {
    proofs.push({ id, lesson, claim, given, routes });
  }
  add(
    "parity",
    "logic",
    "n is odd if and only if n² is odd.",
    "n is an integer. Prove both directions.",
    [
      [
        "Direct proof and contrapositive",
        [
          [
            "Definition",
            "Which representation covers every odd integer?",
            "n=2k+1 for some integer k.",
            "n=2k for some integer k.",
            "An odd integer has remainder one after division by two.",
          ],
          [
            "Intermediate claim",
            "What does squaring that representation give?",
            "n²=2(2k²+2k)+1, hence odd.",
            "n²=4k²+1 for every k.",
            "The cross term 4k must be retained.",
          ],
          [
            "Implication",
            "How can we prove the converse?",
            "If n=2j, then n²=2(2j²) is even.",
            "An odd square must be positive, so n is odd.",
            "Even inputs give even squares. Take the contrapositive.",
          ],
          [
            "Conclusion",
            "What did both implications establish?",
            "Oddness of n is necessary and sufficient for oddness of n².",
            "Oddness of n is sufficient but never necessary.",
            "Every integer is even or odd. Both directions hold.",
          ],
        ],
      ],
      [
        "Contradiction via a product",
        [
          [
            "Established result",
            "Why is n(n−1) even?",
            "Consecutive integers include an even one.",
            "Consecutive integers are always both odd.",
            "One factor is divisible by two.",
          ],
          [
            "Assumption",
            "Suppose the equivalence fails. What follows?",
            "n² and n have opposite parity.",
            "Both n² and n are even.",
            "A failed equivalence has exactly one true side.",
          ],
          [
            "Implication",
            "Under this assumption which difference is odd?",
            "n²−n is odd.",
            "n²−n is even by opposite parity.",
            "Subtracting one even and one odd integer gives an odd result.",
          ],
          [
            "Conclusion",
            "What contradiction rules out either mismatch?",
            "n²−n equals the even product n(n−1).",
            "n²−n is always positive.",
            "The difference cannot be both odd and even.",
          ],
        ],
      ],
    ],
  );
  add(
    "sum",
    "notation",
    "The first n positive odd integers sum to n².",
    "n is a positive integer. The kth odd number is 2k−1.",
    [
      [
        "Induction",
        [
          [
            "Base case",
            "Check the first index.",
            "At n=1 the sum is 1=1².",
            "The first positive odd number is 0.",
            "Start at the smallest permitted index.",
          ],
          [
            "Assumption",
            "What can you assume for the induction step?",
            "For an arbitrary k≥1 the sum through k is k².",
            "The formula already holds for all positive integers.",
            "Assume only the statement at k.",
          ],
          [
            "Implication",
            "How does the sum grow?",
            "Add 2k+1, obtaining (k+1)².",
            "Add 2k−1, obtaining (k+1)².",
            "The next term has index k+1.",
          ],
          [
            "Conclusion",
            "What extends the result to all n?",
            "The base case and general step imply it by induction.",
            "The first two examples alone imply it.",
            "The step propagates from the base to each finite index.",
          ],
        ],
      ],
      [
        "Geometric construction",
        [
          [
            "Definition",
            "Group cells of an n by n square by the larger of their two indices starting at one.",
            "Layer k has k cells in row k and k−1 more in column k.",
            "Layer k has 2k different cells.",
            "Count the shared corner once.",
          ],
          [
            "Intermediate claim",
            "Why is the resulting count exact?",
            "Each cell has one unique maximum index.",
            "Diagonal cells occur in two different layers.",
            "The layers partition the entire square.",
          ],
          [
            "Conclusion",
            "Equate the two counts.",
            "The sum of 2k−1 over the layers equals n².",
            "The sum equals twice the area of the square.",
            "The square contains n rows of n cells.",
          ],
        ],
      ],
    ],
  );
  add(
    "counter",
    "sets",
    "Refute the claim that A∪B=A implies A=B.",
    "A and B are finite sets.",
    [
      [
        "Counterexample",
        [
          [
            "Construction",
            "Which pair could satisfy the premise and violate equality?",
            "A={1,2}, B={1}.",
            "A={1}, B={1,2}.",
            "Every element of B must already belong to A.",
          ],
          [
            "Intermediate claim",
            "Check the premise for the chosen pair.",
            "The union is {1,2}, equal to A.",
            "The union is {1}, equal to B.",
            "Union includes elements from either set.",
          ],
          [
            "Conclusion",
            "Which observation completes the refutation?",
            "2 lies in A but not B. One counterexample suffices.",
            "Testing any single equal pair refutes the claim.",
            "The true conclusion is B ⊆ A.",
          ],
        ],
      ],
    ],
  );
  add(
    "witness",
    "inverse",
    "For every real y there exists exactly one x with 3x−2=y.",
    "Work over the real numbers.",
    [
      [
        "Construct a witness",
        [
          [
            "Construction",
            "Which x works for arbitrary y?",
            "x=(y+2)/3.",
            "x=y/3+2.",
            "Undo the subtraction before scaling.",
          ],
          [
            "Intermediate claim",
            "What proves existence?",
            "Substitution gives 3((y+2)/3)−2=y.",
            "Checking y=1 settles every y.",
            "The same construction works for all real y.",
          ],
          [
            "Conclusion",
            "Why is it unique?",
            "Two solutions u,v give 3(u−v)=0, hence u=v.",
            "Existence alone implies uniqueness.",
            "The nonzero coefficient permits cancellation.",
          ],
        ],
      ],
    ],
  );
  add(
    "bound",
    "optimum",
    "A rectangle of perimeter 2s has area at most s²/4.",
    "s>0 and the side lengths are positive.",
    [
      [
        "Complete a square",
        [
          [
            "Definition",
            "If one side is x, express the other.",
            "s−x with 0<x<s.",
            "2s−x with 0<x<2s.",
            "Opposite sides are counted twice.",
          ],
          [
            "Intermediate claim",
            "Which identity gives a useful bound?",
            "x(s−x)=s²/4−(x−s/2)².",
            "x(s−x)=s²/4+(x−s/2)².",
            "Expand the square to recover the original quadratic.",
          ],
          [
            "Conclusion",
            "Where is the upper bound attained?",
            "At x=s/2 because the subtracted square then vanishes.",
            "Only at the excluded endpoint x=0.",
            "Every real square is nonnegative and equality is feasible.",
          ],
        ],
      ],
    ],
  );
  add(
    "searchproof",
    "search",
    "Binary search returns the target index if present and otherwise reports absence.",
    "Distinct increasing array. Search [lo,hi) initially covering every index. Inspect floor((lo+hi)/2) while lo<hi.",
    [
      [
        "Invariant and termination",
        [
          [
            "Invariant",
            "What remains true before every comparison?",
            "If present, the target lies in [lo,hi).",
            "The target must exist.",
            "The initial range includes the entire array.",
          ],
          [
            "Implication",
            "If the midpoint value is below the target, what preserves the invariant?",
            "Set lo=mid+1 because every earlier value is also too small.",
            "Set hi=mid because later values are smaller.",
            "In the opposite strict case set hi=mid. Equality returns immediately.",
          ],
          [
            "Bound",
            "What forces termination?",
            "The nonnegative integer hi−lo strictly decreases after each miss.",
            "An unchanged interval eventually shrinks by itself.",
            "The midpoint belongs to the old range and is always excluded after a miss.",
          ],
          [
            "Conclusion",
            "Why does an empty interval establish absence?",
            "The invariant leaves no possible target index.",
            "The last value tested must be the maximum.",
            "The invariant gives correctness and the decreasing bound gives termination.",
          ],
        ],
      ],
    ],
  );
  add(
    "bfsproof",
    "breadth",
    "First discovery records a shortest hop count.",
    "Finite unweighted directed graph. Use a FIFO queue and mark on discovery.",
    [
      [
        "Induction over layers",
        [
          [
            "Base case",
            "Which distance is established initially?",
            "The source is at distance zero.",
            "Every vertex starts one hop away.",
            "The empty path reaches the source.",
          ],
          [
            "Invariant",
            "How do pending layers evolve?",
            "Processing layer k appends newly discovered neighbors at k+1 behind the remaining layer k.",
            "New neighbors go ahead of the remaining layer k.",
            "FIFO preserves nondecreasing distances.",
          ],
          [
            "Implication",
            "Suppose a new neighbor had a shorter route.",
            "Its predecessor on that route would have been processed in an earlier layer.",
            "Its predecessor could only occur in a later layer.",
            "A path shorter than k+1 to the neighbor reaches its predecessor before layer k.",
          ],
          [
            "Conclusion",
            "What excludes a shorter route?",
            "That earlier scan would already have marked the neighbor.",
            "Each vertex has only one possible predecessor.",
            "First discovery cannot miss a shorter path. Equal-length alternatives may exist.",
          ],
        ],
      ],
    ],
  );
  return { annotations, proofs };
})();
