// Append-only: stable legacy IDs and seed coordinates. Each task asks for
// an intermediate state before the quantity the learner must predict.
((add) => {
  add(
    "scope",
    "Local bindings",
    "Programming I",
    "Functions",
    2,
    "Variables",
    (a, b) => [
      `Caller x = ${b}. Function f(x) sets its local x to x + ${a} and returns twice that local x. With integers passed by value, evaluate f(x) − x.`,
      "Separate local and caller bindings",
      "Update the caller with the local assignment",
      "Draw separate frames and evaluate the return expression before resuming the caller.",
      [
        [
          "Local x after assignment?",
          a + b,
          b,
          "Only the parameter in f changes.",
        ],
        ["Return value?", 2 * (a + b), 2 * b, "Double the updated parameter."],
        [
          "Final difference?",
          b + 2 * a,
          b + a,
          "Subtract the unmodified caller value.",
        ],
      ],
    ],
  );
  add(
    "round-robin",
    "Round-robin waiting time",
    "Operating Systems",
    "Scheduling",
    3,
    "FIFO queues",
    (a, b) => [
      `One CPU, quantum ${a} ticks, no switch cost. A arrives at 0 needing ${b} ticks. B arrives at 1 needing ${a} ticks. Jobs run until the quantum ends or they finish. Requeue unfinished jobs at the rear. Find the total waiting time of both jobs.`,
      "Trace the ready queue at slice boundaries",
      "Run jobs to completion in arrival order",
      "Waiting time is turnaround minus CPU service.",
      [
        [
          "When does B first run?",
          a,
          b,
          "B waits for the rest of A’s first turn.",
          "ticks",
        ],
        [
          "When does B finish?",
          2 * a,
          1 + a,
          "B needs one whole slice.",
          "ticks",
        ],
        [
          "When does A finish?",
          b + a,
          b,
          "The processor is busy from the first tick until both jobs finish.",
          "ticks",
        ],
        [
          "Total waiting time?",
          2 * a - 1,
          2 * a,
          "A waits during B’s turn. B waits from arrival to its first dispatch.",
          "ticks",
        ],
      ],
    ],
  );
  add(
    "splice-list",
    "Splice a linked chain",
    "Data Structures",
    "Lists",
    2,
    "Links and indices",
    (a, b) => [
      `Nodes labeled 1 through ${b} form a singly linked list in order, ending in null. Set node ${a}’s next link to null. Reattach the detached suffix in front of the old head, preserving both internal orders and updating the head. Find the new position of node ${a} counting from 1.`,
      "Trace the two reachable chains",
      "Reverse the detached suffix",
      "Draw both chains before changing the old tail link.",
      [
        [
          "New head label?",
          a + 1,
          a,
          "Save the successor before cutting the link.",
        ],
        [
          "Length of the detached suffix?",
          b - a,
          a,
          "Count the labels strictly after the cut.",
        ],
        [
          "Final position of the cut node?",
          b,
          a,
          "The prefix follows the suffix, so its tail is last.",
        ],
      ],
    ],
  );
  add(
    "sift",
    "Repair a min-heap",
    "Data Structures",
    "Heaps",
    3,
    "Zero-based arrays",
    (a, b) => [
      `A binary min-heap in zero-based level order contains ${b} keys 10, 20, …, ${10 * b}. Append key ${a}. After sifting up, which key is at the original insertion index?`,
      "Follow parent indices up the tree",
      "Swap with the preceding array element",
      "A new minimum bubbles to the root. Only ancestors on that path move.",
      [
        [
          "Index of the appended cell?",
          b,
          b - 1,
          "The array previously used indices zero through size minus one.",
        ],
        [
          "Parent index of that cell?",
          Math.floor((b - 1) / 2),
          b - 1,
          "Invert the child formulas 2i+1 and 2i+2.",
        ],
        [
          "Final key at the appended cell?",
          10 * Math.ceil(b / 2),
          a,
          "The old parent moves down on the first swap. Later swaps are above that cell.",
        ],
      ],
    ],
  );
  add(
    "edges",
    "Graph storage",
    "Data Structures",
    "Graphs",
    2,
    "Sets and arrays",
    (a, b) => [
      `A simple undirected graph has ${b} vertices and ${a} edges. Store a full one-byte-per-cell adjacency matrix or packed lists with one byte per neighbor and no headers. How many extra bytes does the matrix require?`,
      "Compare cells with directed incidences",
      "Count one neighbor slot per undirected edge",
      "Every edge appears in the lists of both endpoints.",
      [
        [
          "Matrix size?",
          b * b,
          b,
          "Store all ordered vertex pairs including the diagonal.",
          "bytes",
        ],
        [
          "Packed neighbor storage?",
          2 * a,
          a,
          "Each endpoint records the other.",
          "bytes",
        ],
        [
          "Extra storage?",
          b * b - 2 * a,
          b * b - a,
          "Subtract packed entries from matrix capacity.",
          "bytes",
        ],
      ],
    ],
  );
  add(
    "breadth",
    "Breadth-first traversal",
    "Algorithms",
    "Graph algorithms",
    3,
    "FIFO queues",
    (a, b) => [
      `In a directed graph S points to ${a} hubs. Each hub points to the same ${b} distinct leaves, disjoint from S and the hubs. There are no other arcs. BFS starts at S and marks on enqueue. How many outgoing neighbor entries are inspected through the last hub?`,
      "Separate discovered vertices from inspected arcs",
      "Count only discoveries",
      "Every expanded vertex scans all outgoing entries, even those leading to marked nodes.",
      [
        ["Queue length just after expanding S?", a, b, "Each hub enters once."],
        [
          "Queue length after expanding the first hub?",
          a - 1 + b,
          a + b,
          "Remove one hub and append each unvisited leaf.",
        ],
        [
          "Total entries inspected?",
          a * (b + 1),
          a + b,
          "Add the source outdegree and every hub’s outdegree.",
        ],
      ],
    ],
  );
  add(
    "binary-locate",
    "Binary search bounds",
    "Algorithms",
    "Searching",
    2,
    "Half-open intervals",
    (a, b) => {
      let lo = 0,
        hi = b,
        count = 0;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        count++;
        if (mid === a) break;
        if (mid < a) lo = mid + 1;
        else hi = mid;
      }
      return [
        `Search sorted keys 0 through ${b - 1} for ${a} in [lo,hi), starting with lo = 0 and hi = ${b}. Inspect floor((lo+hi)/2), stop on equality and discard the tested index on a miss. Count inspected keys.`,
        "Shrink the half-open interval",
        "Keep the tested midpoint after a miss",
        "On a low guess set lo to mid+1. On a high guess set hi to mid.",
        [
          [
            "First midpoint?",
            Math.floor(b / 2),
            b,
            "The upper bound is exclusive.",
          ],
          [
            "Inspections including success?",
            count,
            0,
            "Count each tested key once, including the target.",
          ],
        ],
      ];
    },
  );
  add(
    "gates",
    "Boolean gating",
    "Digital Logic",
    "Boolean algebra",
    2,
    "Integer comparisons",
    (a, b) => [
      `For each integer i from 0 through ${b}, a gate opens if i < ${a} OR i is even (inclusive OR). How many inputs open it?`,
      "Remove the overlap of the two sets",
      "Add both counts without checking overlap",
      "An inclusive OR accepts inputs satisfying either or both conditions.",
      [
        [
          "Number of even inputs?",
          Math.floor(b / 2) + 1,
          Math.floor(b / 2),
          "Include zero.",
        ],
        [
          "Number satisfying both tests?",
          Math.ceil(a / 2),
          a,
          "Count every second integer below the cutoff, starting at zero.",
        ],
        [
          "Total accepted?",
          a + Math.floor(b / 2) + 1 - Math.ceil(a / 2),
          a + Math.floor(b / 2) + 1,
          "Subtract the inputs counted twice.",
        ],
      ],
    ],
  );
  add(
    "fit",
    "Fit a line with intercept",
    "Statistics",
    "Regression",
    3,
    "Means and slopes",
    (a, b) => [
      `Fit y = mx + c by ordinary least squares to (0,${b}), (1,${b + a + 3}), (2,${b + 2 * a}). Predict at x = 3.`,
      "Center the observations before estimating the slope",
      "Force the line through the first observation",
      "With an intercept the fitted line passes through the sample centroid. Divide the centered cross-product by the centered x sum of squares.",
      [
        [
          "Mean response?",
          b + a + 1,
          b + a,
          "Average all three responses, including the displaced middle point.",
        ],
        [
          "Slope?",
          a,
          a + 1,
          "The middle observation has centered input zero. Divide the endpoint difference by two.",
        ],
        ["Intercept?", b + 1, b, "Subtract slope times mean x from mean y."],
        [
          "Prediction?",
          3 * a + b + 1,
          3 * a + b,
          "Extrapolate one step beyond the observed inputs.",
        ],
      ],
    ],
  );
  add(
    "loss",
    "Differentiate training loss",
    "Machine Learning",
    "Linear models",
    3,
    "Chain rule",
    (a, b) => [
      `A predictor ŷ = wx has no intercept. Data are (1,${a}) and (2,${b}). For L = half the sum of squared errors, compute dL/dw at w = 1 and take one descent step of size 0.1. Find the new weight.`,
      "Weight each residual by its input",
      "Use the unweighted residual sum",
      "Differentiate each square. Use prediction minus observation as the signed residual.",
      [
        [
          "Second residual?",
          2 - b,
          b - 2,
          "The second prediction is twice the starting weight.",
        ],
        [
          "Loss derivative?",
          5 - a - 2 * b,
          3 - a - b,
          "Sum x times the corresponding residual.",
        ],
        [
          "Updated weight?",
          1 - (5 - a - 2 * b) / 10,
          1 + (5 - a - 2 * b) / 10,
          "Subtract the scaled derivative.",
        ],
      ],
    ],
  );
  add(
    "matvec",
    "Matrix prediction",
    "Linear Algebra",
    "Matrices",
    2,
    "Dot products",
    (a, b) => [
      `Apply the matrix with rows (1,${a}) and (−1,2) to column (${b},1). Find the squared Euclidean length of the output.`,
      "Take one dot product per row",
      "Use columns as the output equations",
      "The rows describe scalar measurements of a common input.",
      [
        [
          "First component?",
          a + b,
          a * b,
          "Multiply corresponding entries and sum.",
        ],
        [
          "Second component?",
          2 - b,
          b - 2,
          "The minus sign belongs to the first input.",
        ],
        [
          "Squared length?",
          (a + b) ** 2 + (2 - b) ** 2,
          a + 2,
          "Add squares so opposite signs cannot cancel.",
        ],
      ],
    ],
  );
  add(
    "divider",
    "Sensor voltage divider",
    "Circuits I",
    "Ohm law",
    2,
    "Ohm’s law",
    (a, b) => [
      `A ${b} V ideal source feeds a ${a} kΩ resistor in series with a 3 kΩ resistor to ground. A meter draws no current. Find the output across the grounded resistor.`,
      "Use one series current",
      "Treat the resistors as parallel",
      "With no load, the current through both resistors is identical.",
      [
        ["Total resistance?", a + 3, a, "Add series resistances.", "kΩ"],
        [
          "Series current?",
          b / (a + 3),
          b / a,
          "Volts divided by kilohms gives milliamperes.",
          "mA",
        ],
        [
          "Output?",
          (3 * b) / (a + 3),
          (a * b) / (a + 3),
          "Multiply the current by the grounded resistance.",
          "V",
        ],
      ],
    ],
  );
})(StepUp.practice.register);
