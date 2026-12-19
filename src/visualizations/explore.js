// Deterministic teaching models. Geometry stays in mathematical coordinates.
StepUp.explore = (() => {
  const labs = {};
  function register(ids, label, control, min, max, start, caption, model) {
    for (const id of ids.split(" "))
      labs[id] = { label, control, min, max, start, caption, model };
  }
  const point = (x, y) => [x, y];
  const curve = (fn, a, b) =>
    Array.from({ length: 101 }, (_, i) => {
      const x = a + ((b - a) * i) / 100;
      return point(x, fn(x));
    });
  const line = (x, y) => [
    [0, 0],
    [x, y],
  ];
  const fmt = (x) => Number(x.toFixed(3));
  const plot = (bounds, lines, x, y, readout, areas = []) => ({
    bounds,
    lines,
    x,
    y,
    readout,
    areas,
  });
  register(
    "chain taylor",
    "Follow the tangent",
    "Curvature a",
    1,
    4,
    2,
    "Blue shows y = ax². Gold is the local tangent. Sweep x through zero and watch the sign of its slope.",
    (a, t) => {
      const x = 2 * t - 1,
        y = a * x * x,
        m = 2 * a * x;
      return plot(
        [-1.5, 1.5, -2, 8],
        [
          curve((u) => a * u * u, -1.25, 1.25),
          curve((u) => y + m * (u - x), x - 0.45, x + 0.45),
        ],
        x,
        y,
        `x = ${fmt(x)} · slope = ${fmt(m)} · height = ${fmt(y)}`,
      );
    },
  );
  register(
    "rectangles substitution parts tail",
    "Build an integral",
    "Strips",
    1,
    24,
    6,
    "Right strips for x² over [0,2]. Compare with the exact area under the blue curve up to the last strip.",
    (n, t) => {
      const k = Math.round(n * t),
        w = 2 / n,
        x = k * w,
        areas = Array.from({ length: k }, (_, i) => [
          [i * w, 0],
          [i * w, ((i + 1) * w) ** 2],
          [(i + 1) * w, ((i + 1) * w) ** 2],
          [(i + 1) * w, 0],
        ]);
      const y = areas.reduce((s, p) => s + p[1][1] * w, 0);
      return plot(
        [-0.1, 2.2, -0.25, 4.5],
        [curve((z) => z * z, 0, 2)],
        x,
        x * x,
        `${k}/${n} strips · sum ${fmt(y)} · exact ${fmt(x ** 3 / 3)}`,
        areas,
      );
    },
  );
  register(
    "eigen singular projection area",
    "Stretch a direction",
    "Horizontal scale a",
    1,
    4,
    3,
    "Apply diag(a,1) to a rotating unit vector. Blue is the input and gold is its image. When do they line up?",
    (a, t) => {
      const u = Math.cos(t * 2 * Math.PI),
        v = Math.sin(t * 2 * Math.PI);
      return plot(
        [-4.5, 4.5, -2.25, 2.25],
        [
          line(u, v),
          line(a * u, v),
          curve((z) => a * Math.cos(z), 0, 2 * Math.PI).map(([z, x]) => [
            x,
            Math.sin(z),
          ]),
        ],
        a * u,
        v,
        `(${fmt(u)}, ${fmt(v)}) → (${fmt(a * u)}, ${fmt(v)})`,
      );
    },
  );
  register(
    "forcing separation modes",
    "Watch a transient decay",
    "Rate k",
    1,
    6,
    2,
    "Solve y′ = k(4−y), y(0) = 10. The vertical gap from equilibrium shrinks at a rate proportional to the gap.",
    (k, t) => {
      const f = (x) => 4 + 6 * Math.exp(-k * x),
        x = t * 3;
      return plot(
        [0, 3, 3, 11],
        [
          curve(f, 0, 3),
          [
            [0, 4],
            [3, 4],
          ],
        ],
        x,
        f(x),
        `Time ${fmt(x)} · y = ${fmt(f(x))} · slope ${fmt(k * (4 - f(x)))}`,
      );
    },
  );
  register(
    "storage node",
    "Charge a capacitor",
    "Resistance (kΩ)",
    1,
    8,
    3,
    "A 6 V step charges an empty 1 μF capacitor through R. Blue is capacitor voltage and gold is resistor voltage. Their sum stays at 6 V.",
    (r, t) => {
      const x = t * 16,
        f = (z) => 6 * Math.exp(-z / r);
      return plot(
        [0, 16, -0.4, 6.5],
        [curve((z) => 6 - f(z), 0, 16), curve(f, 0, 16)],
        x,
        6 - f(x),
        `${fmt(x)} ms · ${fmt(6 - f(x))} V + ${fmt(f(x))} V · τ = ${r} ms`,
      );
    },
  );
  register(
    "harmonics alias identity",
    "Add a harmonic",
    "Harmonic n",
    2,
    8,
    3,
    "Compare sin x in blue with sin x + ½ sin(nx) in gold over one cycle. The added wave fits n cycles in the same width.",
    (n, t) => {
      const b = Math.PI * 2,
        x = b * t,
        f = (z) => Math.sin(z) + Math.sin(n * z) / 2;
      return plot(
        [0, b, -1.65, 1.65],
        [curve(Math.sin, 0, b), curve(f, 0, b)],
        x,
        f(x),
        `x = ${fmt(x)} rad · sum ${fmt(f(x))}`,
      );
    },
  );
  register(
    "phase conjugate interference expectation",
    "Turn a phasor",
    "Phase lag (degrees)",
    0,
    180,
    45,
    "Blue rotates counterclockwise. Gold follows at a fixed lag. Horizontal projection gives the real part.",
    (a, t) => {
      const b = 2 * Math.PI * t,
        c = b - (a * Math.PI) / 180,
        x = Math.cos(c),
        y = Math.sin(c);
      return plot(
        [-2.3, 2.3, -1.15, 1.15],
        [
          line(Math.cos(b), Math.sin(b)),
          line(x, y),
          [
            [x, y],
            [x, 0],
          ],
        ],
        x,
        y,
        `Angle ${fmt(360 * t - a)}° · real ${fmt(x)} · imaginary ${fmt(y)}`,
      );
    },
  );
  register(
    "binomial logit fscore",
    "Distribute four trials",
    "Success rate (%)",
    0,
    100,
    50,
    "Bar k shows the chance of exactly k successes out of four independent trials. Sweep from 0 to 4 to accumulate the probability.",
    (a, t) => {
      const p = a / 100,
        k = Math.round(t * 4),
        mass = [1, 4, 6, 4, 1].map((c, i) => c * p ** i * (1 - p) ** (4 - i));
      return {
        ...plot(
          [-0.6, 4.6, -0.05, 1.1],
          [],
          k,
          mass[k],
          `k = ${k} · P(X=k) = ${fmt(mass[k])} · P(X≤k) = ${fmt(mass.slice(0, k + 1).reduce((v, w) => v + w))}`,
          mass.map((v, i) => [
            [i - 0.38, 0],
            [i - 0.38, v],
            [i + 0.38, v],
            [i + 0.38, 0],
          ]),
        ),
        mass,
      };
    },
  );
  register(
    "gradient backprop",
    "Take a downhill step",
    "Step size (%)",
    5,
    100,
    25,
    "Minimize x² from 4. Gold joins successive iterates. A step size of 50% reaches zero immediately. At 100% the sign flips forever.",
    (a, t) => {
      const k = Math.round(8 * t),
        seq = Array.from(
          { length: k + 1 },
          (_, i) => 4 * (1 - (2 * a) / 100) ** i,
        ),
        x = seq[k];
      return plot(
        [-4.5, 4.5, -1, 19],
        [curve((z) => z * z, -4.3, 4.3), seq.map((u) => [u, u * u])],
        x,
        x * x,
        `Step ${k} · x = ${fmt(x)} · loss ${fmt(x * x)}`,
      );
    },
  );
  register(
    "fractions division factor laplace",
    "Separate two simple poles",
    "Second shift b",
    2,
    8,
    4,
    "Blue and gold add to the green curve. Compare 1/(x+1) − 1/(x+b) with (b−1)/[(x+1)(x+b)] away from the poles.",
    (b, t) => {
      const x = 4 * t,
        f = (z) => 1 / (z + 1),
        g = (z) => -1 / (z + b),
        h = (z) => f(z) + g(z);
      return plot(
        [0, 4, -0.6, 1.1],
        [f, g, h].map((fn) => curve(fn, 0, 4)),
        x,
        h(x),
        `x = ${fmt(x)} · ${fmt(f(x))} − ${fmt(-g(x))} ≈ ${fmt(h(x))}`,
      );
    },
  );
  // Only these fixed listings can appear. They are rendered as text.
  const listings = {
    remainder: `q ← 0, r ← 17
while r ≥ capacity
  r ← r − capacity
  q ← q + 1
return q, r`,
    knapsack: `best ← 0
for each subset of items
  if weight ≤ capacity
    best ← max(best, value)
return best`,
    recursive: `T(n)
  if n = 0: return 0
  return n + T(n − 1)`,
    stride: `i ← 1, total ← 0
while i ≤ limit
  total ← total + i
  i ← i + 1`,
    indexing: `for r in [0, 1]
  for c in [0, 1, 2]
    byte ← 100 + width × (3r + c)
    line ← floor(byte / 4) mod 4`,
    search: `lo ← 0, hi ← length(a)
while lo < hi
  m ← floor((lo + hi) / 2)
  if a[m] = target: return m
  if a[m] < target: lo ← m + 1
  else: hi ← m
return absent`,
    inversions: `while there is an inverted pair
  i ← first index with a[i] > a[i+1]
  swap a[i] and a[i+1]`,
    schedule: `while queue is not empty
  job ← pop front
  turn ← min(job.left, quantum)
  time ← time + turn
  job.left ← job.left − turn
  if job.left > 0: append job`,
  };
  function trace(ids, label, control, min, max, start, caption, run) {
    register(ids, label, control, min, max, start, caption, (n, t) => {
      const rows = run(n),
        i = Math.round(t * (rows.length - 1));
      return { rows, i, readout: rows[i], code: listings[ids.split(" ")[0]] };
    });
  }
  trace(
    "recursive functions",
    "Unwind the stack",
    "Argument",
    1,
    6,
    3,
    "T(0) = 0. Each call waits for T(n−1) before adding n. The top frame is on the right.",
    (n) => {
      const stack = [],
        rows = [];
      for (let j = n; j >= 0; j--) {
        stack.push(j);
        rows.push(`call T(${j})   [${stack.join(", ")}]`);
      }
      let sum = 0;
      while (stack.length) {
        sum += stack.pop();
        rows.push(`return ${sum}   [${stack.join(", ")}]`);
      }
      return rows;
    },
  );
  trace(
    "stride prefix",
    "Run a loop",
    "Upper limit",
    2,
    10,
    6,
    "Start i at 1. While i ≤ limit, add i to total and increment i. Compare the running sum with the triangular numbers.",
    (n) => {
      let s = 0,
        rows = ["i = 1   total = 0"];
      for (let i = 1; i <= n; i++) rows.push(`add ${i}   total = ${(s += i)}`);
      return [...rows, `${n + 1} > ${n}   stop · total = ${s}`];
    },
  );
  trace(
    "indexing cache",
    "Visit array memory",
    "Cell width (bytes)",
    1,
    4,
    2,
    "Read a 2 × 3 row-major array at byte 100. The cache has four lines with four bytes per block. Track the first byte of each cell.",
    (w) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = 100 + w * i;
        return `[${Math.floor(i / 3)},${i % 3}] → byte ${a} → line ${Math.floor(a / 4) % 4}`;
      }),
  );
  trace(
    "search",
    "Find a key",
    "Target",
    1,
    9,
    7,
    "Search [1,3,5,7,9] using a half-open interval. Try an absent even value.",
    (k) => {
      let lo = 0,
        hi = 5,
        rows = [];
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2),
          v = 2 * mid + 1;
        rows.push(`[${lo},${hi})   a[${mid}] = ${v}`);
        if (v === k) return [...rows, `Found at index ${mid}`];
        if (v < k) lo = mid + 1;
        else hi = mid;
      }
      return [...rows, "Empty interval · absent"];
    },
  );
  trace(
    "inversions",
    "Sort by adjacent swaps",
    "First value",
    1,
    6,
    5,
    "Scan left to right. Swap an adjacent inverted pair and restart the scan. Each recorded swap removes one inversion.",
    (n) => {
      const a = [n, 3, 1, 2],
        rows = [a.join("  ")];
      for (let i = 1; i < a.length; i++)
        if (a[i - 1] > a[i]) {
          [a[i - 1], a[i]] = [a[i], a[i - 1]];
          rows.push(`swap ${i - 1},${i}   [${a.join(", ")}]`);
          i = 0;
        }
      return rows;
    },
  );
  trace(
    "schedule fifo",
    "Rotate a ready queue",
    "Quantum",
    1,
    5,
    2,
    "A needs 5 ticks, B needs 2. The job at the front runs. Any unfinished job rejoins at the rear.",
    (q) => {
      const jobs = [
          ["A", 5],
          ["B", 2],
        ],
        rows = ["0   [A 5, B 2]"];
      let time = 0;
      while (jobs.length) {
        let [j, left] = jobs.shift(),
          used = Math.min(q, left);
        time += used;
        if (left > used) jobs.push([j, left - used]);
        rows.push(
          `${time}   ran ${j}   [${jobs.map((a) => a.join(" ")).join(", ")}]`,
        );
      }
      return rows;
    },
  );
  trace(
    "remainder",
    "Fill complete groups",
    "Capacity",
    2,
    9,
    5,
    "Start with 17 tickets. Each full group increases the quotient q and decreases the remainder r. Check that capacity × q + r stays at 17.",
    (n) => {
      let q = 0,
        r = 17;
      const rows = ["q = 0   r = 17"];
      while (r >= n) {
        r -= n;
        q++;
        rows.push(`q = ${q}   r = ${r}`);
      }
      return [...rows, `17 = ${n} × ${q} + ${r}`];
    },
  );
  trace(
    "knapsack",
    "Compare feasible subsets",
    "Capacity",
    1,
    10,
    5,
    "A weighs 3 and is worth 5, B weighs 2 and is worth 3, C weighs 4 and is worth 7. Try each subset once. This takes 2ⁿ trials for n items.",
    (n) => {
      const rows = [];
      let best = 0;
      for (let mask = 0; mask < 8; mask++) {
        let w = 0,
          v = 0,
          name = "";
        [
          [3, 5],
          [2, 3],
          [4, 7],
        ].forEach(([weight, value], i) => {
          if (mask & (1 << i)) {
            name += "ABC"[i];
            w += weight;
            v += value;
          }
        });
        if (w <= n) best = Math.max(best, v);
        rows.push(
          `${name || "∅"} · ${w}${w > n ? ">" : "≤"}${n} · ${w > n ? "skip" : "value " + v} · best ${best}`,
        );
      }
      return rows;
    },
  );
  register(
    "fit loss",
    "Fit the sensor readings",
    "Slope in tenths",
    0,
    40,
    10,
    "For (0,1), (1,4), (2,4), every line goes through (1,3). This chooses the best intercept for each slope. Gold segments show vertical errors. Sweep the marker to predict a reading.",
    (n, t) => {
      const m = n / 10,
        f = (x) => 3 + m * (x - 1),
        samples = [
          [0, 1],
          [1, 4],
          [2, 4],
        ],
        x = 2 * t,
        error = samples.reduce((s, [u, v]) => s + (v - f(u)) ** 2, 0);
      return {
        ...plot(
          [0, 2, -2, 8],
          [curve(f, 0, 2)],
          x,
          f(x),
          `m = ${m}, b = ${fmt(f(0))} · f(${fmt(x)}) = ${fmt(f(x))} · squared error sum = ${fmt(error)}`,
        ),
        samples,
        error,
      };
    },
  );
  labs.matvec = { ...labs.eigen };
  // Targets describe reproducible observations, never mastery evidence.
  for (const [id, target, position, prompt, reason] of [
    [
      "chain",
      3,
      50,
      "Set a to 3. Find the horizontal tangent.",
      "At x = 0 the derivative 6x vanishes even though the curve bends.",
    ],
    [
      "rectangles",
      24,
      100,
      "Compare full sums with 1 strip and then 24.",
      "Right endpoints overestimate this increasing curve. Narrow strips reduce the excess above 8/3.",
    ],
    [
      "eigen",
      4,
      25,
      "With scale 4, find the first upward vertical vector.",
      "The horizontal component vanishes. The vertical direction has eigenvalue 1.",
    ],
    [
      "storage",
      4,
      25,
      "Set 4 kΩ. Stop at one time constant.",
      "4 kΩ times 1 μF gives 4 ms. The capacitor reaches 6(1−exp(−1)) volts.",
    ],
    [
      "harmonics",
      3,
      25,
      "Set n to 3. Inspect one quarter cycle.",
      "At π/2 the added sine is −1 before scaling. The sum falls to 1/2.",
    ],
    [
      "search",
      6,
      100,
      "Search for 6. Follow the final interval.",
      "The lower and upper bounds meet. The insertion position lies between 5 and 7.",
    ],
    [
      "binomial",
      50,
      50,
      "For fair trials accumulate through two successes.",
      "The first three counts total 1+4+6 outcomes out of 16.",
    ],
    [
      "gradient",
      100,
      100,
      "Use 100 percent and run to the end.",
      "Each update subtracts twice x. Sign alternates and loss stays fixed.",
    ],
    [
      "fit",
      15,
      null,
      "Find the slope giving the smallest squared error sum. Compare its neighbors.",
      "At 1.5 the residuals sum to zero and their dot product with inputs is zero. Positive curvature guarantees the minimum.",
    ],
  ])
    for (const lab of Object.values(labs))
      if (lab.model === labs[id].model)
        lab.guide = { target, position, prompt, reason };
  return labs;
})();
