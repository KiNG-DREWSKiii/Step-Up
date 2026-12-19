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
  // Course experiments keep the same model/position interface as the original decks.
  labs.tangent = { ...labs.chain };
  labs.primitive = { ...labs.rectangles };
  labs.phasor = { ...labs.phase };
  labs.cascade = { ...labs.fractions };
  register(
    "bounds",
    "Walk the real domain",
    "Shift c",
    1,
    5,
    3,
    "Slide c to move the start of √(x−c). The marker travels only over real inputs through x=10.",
    (n, t) => {
      const x = n + (10 - n) * t,
        y = Math.sqrt(x - n);
      return plot(
        [0, 10, -0.5, 3.5],
        [curve((u) => Math.sqrt(u - n), n, 10)],
        x,
        y,
        `x = ${fmt(x)} · output ${fmt(y)}`,
      );
    },
  );
  register(
    "limit",
    "Shrink a secant",
    "Anchor a",
    1,
    4,
    2,
    "Blue is x². Gold connects a to a+h. At the center, the two points merge and gold shows the limiting tangent.",
    (n, t) => {
      const h = 2 * t - 1,
        x = n + h,
        m = 2 * n + h;
      return plot(
        [0, 5, -2, 26],
        [
          curve((u) => u * u, 0, 5),
          curve((u) => n * n + (u - n) * m, n - 1, n + 1),
        ],
        x,
        x * x,
        `h = ${fmt(h)} · ${h === 0 ? "limiting slope" : "secant slope"} ${fmt(m)}`,
      );
    },
  );
  register(
    "join",
    "Match a piecewise boundary",
    "Offset k",
    0,
    6,
    2,
    "Use 2x+1 below x=3 and x+k from 3 onward. Blue approaches 7 without including it. Gold owns the boundary.",
    (n, t) => {
      const x = t * 6,
        y = x < 3 ? 2 * x + 1 : x + n;
      return plot(
        [0, 6, 0, 13],
        [curve((u) => 2 * u + 1, 0, 3), curve((u) => u + n, 3, 6)],
        x,
        y,
        `x = ${fmt(x)} · f(x) = ${fmt(y)} · jump size ${Math.abs(n - 4)}`,
      );
    },
  );
  register(
    "geometric",
    "Collect a train of pulses",
    "Ratio denominator",
    2,
    6,
    3,
    "The first pulse has 24 mJ. Each pulse divides the previous energy by the denominator. Gold marks the infinite sum.",
    (n, t) => {
      const k = Math.round(10 * t),
        total = (24 * n) / (n - 1),
        points = Array.from({ length: 11 }, (_, i) => [
          i,
          total * (1 - n ** -i),
        ]);
      return plot(
        [0, 10, 0, 50],
        [
          points,
          [
            [0, total],
            [10, total],
          ],
        ],
        k,
        points[k][1],
        `${k} pulses · collected ${fmt(points[k][1])} mJ · remaining ${fmt(total - points[k][1])} mJ`,
      );
    },
  );
  register(
    "decouple",
    "Separate a shared mode",
    "Initial imbalance",
    1,
    8,
    4,
    "Start with sum 16. Blue and gold show x and y. Green is their difference, which falls faster than the sum.",
    (n, t) => {
      const f = (u, sign) =>
          (16 * Math.exp(-u) + sign * n * Math.exp(-3 * u)) / 2,
        x = 3 * t;
      return plot(
        [0, 3, 0, 13],
        [
          curve((u) => f(u, 1), 0, 3),
          curve((u) => f(u, -1), 0, 3),
          curve((u) => n * Math.exp(-3 * u), 0, 3),
        ],
        x,
        f(x, 1),
        `${fmt(x)} s · x = ${fmt(f(x, 1))} · y = ${fmt(f(x, -1))}`,
      );
    },
  );
  register(
    "interval testmean",
    "Compare sampling intervals",
    "Square root of sample size",
    1,
    10,
    3,
    "Mean 14 mm, population SD 3 mm. Blue and green bound the central 95% interval as the sample grows from 1 to 100. Gold marks 12 mm. Position moves along the selected interval.",
    (n, t) => {
      const edge = (k, sign) => 14 + (sign * 5.88) / Math.sqrt(k),
        x = n * n,
        y = edge(x, 2 * t - 1);
      return plot(
        [0, 100, 7, 21],
        [
          Array.from({ length: 100 }, (_, i) => [i + 1, edge(i + 1, -1)]),
          [
            [0, 12],
            [100, 12],
          ],
          Array.from({ length: 100 }, (_, i) => [i + 1, edge(i + 1, 1)]),
        ],
        x,
        y,
        `n = ${x} · [${fmt(edge(x, -1))}, ${fmt(edge(x, 1))}] mm · z = ${fmt((2 * n) / 3)}`,
      );
    },
  );
  register(
    "ohm mesh equivalent sources",
    "Load a real source",
    "Load resistance (Ω)",
    1,
    12,
    2,
    "A 12 V ideal source in series with 4 Ω drives the load. Blue shows load power. Position compares the selected load with a smaller one, including an ideal short at zero.",
    (n, t) => {
      const x = n * t,
        f = (r) => (144 * r) / (4 + r) ** 2;
      return plot(
        [0, 12, 0, 10],
        [curve(f, 0, 12)],
        x,
        f(x),
        `R = ${fmt(x)} Ω · I = ${fmt(12 / (4 + x))} A · load ${fmt(f(x))} W`,
      );
    },
  );
  register(
    "inductor",
    "Switch a coil",
    "Inductance (H)",
    1,
    6,
    3,
    "Across a 12 V step with 2 Ω in series, blue shows current in amperes. Gold marks the steady limit.",
    (n, t) => {
      const x = 6 * t,
        f = (u) => -6 * Math.expm1((-2 * u) / n);
      return plot(
        [0, 6, 0, 7],
        [
          curve(f, 0, 6),
          [
            [0, 6],
            [6, 6],
          ],
        ],
        x,
        f(x),
        `${fmt(x)} s · ${fmt(f(x))} A · slope ${fmt((12 * Math.exp((-2 * x) / n)) / n)} A/s`,
      );
    },
  );
  register(
    "damping",
    "Move through critical damping",
    "Resistance (Ω)",
    2,
    14,
    6,
    "L=1 H and C=1/25 F. Start at unit normalized charge with zero current. Watch the source-free response over 3 seconds.",
    (n, t) => {
      const a = n / 2,
        d = Math.sqrt(Math.abs(25 - a * a)),
        x = 3 * t;
      const f = (u) =>
        Math.exp(-a * u) *
        (a === 5
          ? 1 + a * u
          : a < 5
            ? Math.cos(d * u) + (a * Math.sin(d * u)) / d
            : Math.cosh(d * u) + (a * Math.sinh(d * u)) / d);
      return plot(
        [0, 3, -1, 1.1],
        [curve(f, 0, 3)],
        x,
        f(x),
        `${a === 5 ? "Critical" : a < 5 ? "Underdamped" : "Overdamped"} · ${fmt(x)} s · q/q₀ = ${fmt(f(x))}`,
      );
    },
  );
  register(
    "spectrum",
    "Inspect the spectrum",
    "Pulse width (s)",
    1,
    5,
    2,
    "A centered 1 V pulse gives a real signed transform. Change duration and compare the height at DC and the first positive zero.",
    (n, t) => {
      const x = t * 2,
        f = (u) => (u === 0 ? n : Math.sin(Math.PI * n * u) / (Math.PI * u));
      return plot(
        [0, 2, -2, 5.5],
        [curve(f, 0, 2)],
        x,
        f(x),
        `${fmt(x)} Hz · ${fmt(f(x))} V·s · first null ${fmt(1 / n)} Hz`,
      );
    },
  );
  trace(
    "branch",
    "Follow a conditional",
    "Threshold",
    1,
    6,
    3,
    "Visit 1 through 6. Add the index through the threshold, otherwise subtract one.",
    (n) => {
      let s = 0,
        rows = ["total = 0"];
      for (let i = 1; i <= 6; i++) {
        const before = s;
        s += i <= n ? i : -1;
        rows.push(
          `i = ${i} · ${i <= n} · ${before} ${i <= n ? "+ " + i : "− 1"} = ${s}`,
        );
      }
      return rows;
    },
  );
  trace(
    "invariant",
    "Check a prefix invariant",
    "Passes",
    2,
    8,
    4,
    "Each outer pass i runs i increments. Compare the accumulated count to the proposed invariant.",
    (n) => {
      let s = 0,
        rows = ["Before pass 1 · count 0"];
      for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) s++;
        rows.push(`Pass ${i} · count ${s} · predicted ${(i * (i + 1)) / 2}`);
      }
      return rows;
    },
  );
  trace(
    "stack",
    "Reverse a block",
    "Transfers",
    2,
    6,
    3,
    "Move items from A to B one by one, then pop B. The top is on the right.",
    (n) => {
      const a = [1, 2, 3, 4, 5, 6],
        b = [],
        state = () => `A [${a}] · B [${b}]`,
        rows = [state()];
      for (let i = 0; i < n; i++) {
        b.push(a.pop());
        rows.push(state());
      }
      rows.push(`pop ${b.pop()} · ${state()}`);
      return rows;
    },
  );
  trace(
    "list",
    "Save a successor",
    "Cut after node",
    1,
    5,
    2,
    "Move the suffix of a chain to the front while keeping every node reachable.",
    (n) => {
      const a = [1, 2, 3, 4, 5, 6],
        b = a.splice(n);
      return [
        "head → 1 → 2 → 3 → 4 → 5 → 6 → null",
        `save node ${b[0]}`,
        `${n}.next ← null`,
        "6.next ← 1",
        `head → ${b.concat(a).join(" → ")} → null`,
      ];
    },
  );
  trace(
    "heap",
    "Sift a new key",
    "Inserted key",
    1,
    9,
    2,
    "Follow the inserted key in level order. Swap with the parent only for a strict violation.",
    (n) => {
      const h = [3, 5, 8, 7, 9, 10, n],
        rows = [`append · ${h}`];
      let i = h.length - 1;
      while (i) {
        let j = Math.floor((i - 1) / 2);
        if (h[j] <= h[i]) break;
        [h[i], h[j]] = [h[j], h[i]];
        rows.push(`swap ${i} with ${j} · ${h}`);
        i = j;
      }
      rows.push(`stop at ${i} · ${h}`);
      return rows;
    },
  );
  trace(
    "probing",
    "Probe an occupied table",
    "Key",
    5,
    14,
    7,
    "Five slots start with 5 and 6 at indices 0 and 1. Use key mod 5 then advance with wraparound. Stop on a match or vacancy.",
    (n) => {
      const a = [5, 6, null, null, null],
        rows = [];
      let i = n % 5;
      while (a[i] !== null && a[i] !== n) {
        rows.push(`${i} holds ${a[i]} · advance`);
        i = (i + 1) % 5;
      }
      rows.push(`${a[i] === null ? "insert" : "match"} at ${i}`);
      return rows;
    },
  );
  trace(
    "breadth edges",
    "Discover vertices once",
    "Shared leaves",
    1,
    5,
    2,
    "S points to A and B. Both point to the same numbered leaves in ascending order. Mark when enqueuing.",
    (n) => {
      const q = ["S"],
        seen = new Set(q),
        rows = ["queue [S]"];
      while (q.length) {
        const v = q.shift(),
          next =
            v === "S"
              ? ["A", "B"]
              : ["A", "B"].includes(v)
                ? Array.from({ length: n }, (_, i) => i + 1)
                : [];
        for (const u of next)
          if (!seen.has(u)) {
            seen.add(u);
            q.push(u);
          }
        rows.push(`visit ${v} · queue [${q}]`);
      }
      return rows;
    },
  );
  for (const [id, target, position, prompt, reason] of [
    [
      "inversions",
      6,
      100,
      "Set the first key to 6. Predict the swaps, then run to the end.",
      "Six crosses three smaller entries and three crosses two. Each swap removes exactly one inversion.",
    ],
    [
      "limit",
      3,
      50,
      "For a = 3, move to zero offset. Predict the limiting slope.",
      "The extra h vanishes from 2a+h. This is a limit even though division by zero is undefined.",
    ],
    [
      "join",
      4,
      50,
      "Find the offset that closes the jump, then inspect the midpoint.",
      "The assigned right value now equals the left limit, but the slopes differ.",
    ],
    [
      "geometric",
      2,
      20,
      "Halve each pulse and stop after two. Predict the remaining fraction.",
      "The remaining train is a quarter-scale copy of the entire train.",
    ],
    [
      "interval",
      3,
      50,
      "Set the sample size to 9. Does the interval include 12 mm?",
      "The lower endpoint is 12.04 mm. The two-sided test rejects at the corresponding level.",
    ],
    [
      "ohm",
      4,
      100,
      "Set 4 Ω and move to the end. Predict where power peaks.",
      "The load equals the internal resistance. Increasing current further costs too much terminal voltage.",
    ],
    [
      "inductor",
      3,
      25,
      "Set 3 H. Move to one quarter of the window.",
      "One time constant has passed. Current has covered about 63% of its final change.",
    ],
    [
      "damping",
      10,
      100,
      "Locate the boundary between real and complex poles at 10 Ω. Compare neighboring responses.",
      "The characteristic polynomial becomes (s+5)². Its repeated root gives a linear factor times a decaying exponential.",
    ],
    [
      "spectrum",
      2,
      25,
      "Set width to 2 s and inspect 0.5 Hz.",
      "One full cycle fits in the window. The signed integral cancels.",
    ],
    [
      "breadth",
      3,
      100,
      "Predict how many times leaf 1 enters the queue with three shared leaves. Run to completion.",
      "A marks each leaf before B scans it. Each leaf enters once.",
    ],
    [
      "heap",
      1,
      100,
      "Insert 1. Predict its position after two swaps.",
      "The inserted key is smaller than both ancestors. Only the ancestor path changes.",
    ],
    [
      "stack",
      4,
      100,
      "Move four items. Predict the top of B after its final pop.",
      "The pop removes 3, exposing 4. The earlier pushes remain in reverse order.",
    ],
    [
      "branch",
      3,
      100,
      "Choose threshold 3 and predict the final total.",
      "The first three visits contribute six. Three later visits each subtract one.",
    ],
  ])
    for (const lab of Object.values(labs))
      if (lab.model === labs[id].model)
        lab.guide = { target, position, prompt, reason };
  labs.circle = { ...labs.phase };
  labs.powers = { ...labs.geometric };
  trace(
    "draws payout",
    "Compare two draws",
    "Faulty items out of ten",
    1,
    9,
    5,
    "Inspect two items without replacement. Save 18 credits on a fault pair and pay 2 regardless. Compare with returning the first item.",
    (n) => [
      `First fault · ${n}/10`,
      `Next given a fault · ${n - 1}/9`,
      `Fault pairs · ${n * (n - 1)} of 90`,
      `Expected net · ${fmt((n * (n - 1)) / 5 - 2)} credits`,
      `With replacement · ${fmt(18 * (n / 10) ** 2 - 2)} credits`,
    ],
  );
  // Indexed traces and plots share the existing playback engine.
  register(
    "optimum",
    "Optimize a fence budget",
    "Width cost",
    1,
    6,
    3,
    "Spend 48 credits. Each of two widths costs c per metre and length costs one. Position spans every feasible width.",
    (n, t) => {
      const w = (24 * t) / n,
        f = (x) => x * (48 - 2 * n * x);
      return plot(
        [0, 24 / n, 0, 320 / n],
        [curve(f, 0, 24 / n)],
        w,
        f(w),
        `Width ${fmt(w)} m · length ${fmt(48 - 2 * n * w)} m · area ${fmt(f(w))} m²`,
      );
    },
  );
  register(
    "endpoints ratioTest",
    "Compare two series endpoints",
    "Terms",
    1,
    40,
    8,
    "For Σ zⁿ/n, move z from −1 to 1. Blue is the signed partial sum and gold the partial sum of magnitudes. Compare both endpoints while increasing the term count.",
    (n, t) => {
      const sum = (z) => {
          let s = 0;
          for (let i = 1; i <= n; i++) s += z ** i / i;
          return s;
        },
        x = 2 * t - 1;
      return plot(
        [-1, 1, -1.1, 4.5],
        [curve(sum, -1, 1), curve((z) => sum(Math.abs(z)), -1, 1)],
        x,
        sum(x),
        `z = ${fmt(x)} · sum ${fmt(sum(x))} · absolute sum ${fmt(sum(Math.abs(x)))}`,
      );
    },
  );
  register(
    "sector",
    "Sweep a spiral",
    "Radial scale",
    1,
    5,
    3,
    "Trace r=aθ from angle zero to two radians. Gold joins the point to the pole. The area readout uses the exact sector integral.",
    (n, t) => {
      const at = (u) => [n * u * Math.cos(u), n * u * Math.sin(u)],
        angle = 2 * t,
        [x, y] = at(angle);
      return plot(
        [-n, 1.1 * n, -0.1 * n, 2 * n],
        [
          Array.from({ length: 101 }, (_, k) => at((angle * k) / 100)),
          line(x, y),
        ],
        x,
        y,
        `θ = ${fmt(angle)} rad · radius ${fmt(n * angle)} m · area ${fmt((n * n * angle ** 3) / 6)} m²`,
      );
    },
  );
  register(
    "orthogonal",
    "Remove the parallel component",
    "Second coordinate",
    0,
    6,
    5,
    "Blue points to (4,b). Subtract a fraction of its projection on (1,1). Gold shows what remains. The green line is the projection direction.",
    (n, t) => {
      const p = ((4 + n) * t) / 2,
        x = 4 - p,
        y = n - p;
      return plot(
        [-3, 7, -3, 7],
        [
          line(4, n),
          line(x, y),
          [
            [-3, -3],
            [7, 7],
          ],
        ],
        x,
        y,
        `Removed ${fmt(t * 100)}% · residual (${fmt(x)}, ${fmt(y)}) · dot with (1,1) = ${fmt(x + y)}`,
      );
    },
  );
  register(
    "resonant",
    "Drive at resonance",
    "Angular frequency",
    1,
    5,
    2,
    "Unit cosine drive, no damping, zero initial data. Blue is displacement. Gold and green bound the growing oscillation. Time is normalized.",
    (n, t) => {
      const x = 8 * t,
        f = (u) => (u * Math.sin(n * u)) / (2 * n);
      return plot(
        [0, 8, -4, 4],
        [curve(f, 0, 8), line(8, 4 / n), line(8, -4 / n)],
        x,
        f(x),
        `Time ${fmt(x)} · y = ${fmt(f(x))} · envelope ${fmt(x / (2 * n))}`,
      );
    },
  );
  register(
    "locus",
    "Find the breakaway point",
    "Gain K",
    0,
    25,
    9,
    "Open poles −2 and −8. Position sweeps gain from zero to K. Blue and gold show the two poles in the complex plane. Horizontal is real and vertical imaginary.",
    (n, t) => {
      const pole = (g, sign) => [
          -5 + sign * Math.sqrt(Math.max(0, 9 - g)),
          sign * Math.sqrt(Math.max(0, g - 9)),
        ],
        g = n * t,
        [x, y] = pole(g, 1);
      const branch = (s) =>
        [
          ...Array.from({ length: 101 }, (_, i) => (g * i) / 100),
          ...(g > 9 ? [9] : []),
        ]
          .sort((a, b) => a - b)
          .map((k) => pole(k, s));
      return plot(
        [-10, 0, -5, 5],
        [branch(1), branch(-1)],
        x,
        y,
        `Gain ${fmt(g)} · poles ${fmt(x)} + ${fmt(y)}i and ${fmt(-10 - x)} − ${fmt(y)}i`,
      );
    },
  );
  register(
    "piecewise",
    "Slide a box across a ramp",
    "Window width",
    1,
    3,
    1,
    "Blue is the ramp on [0,2]. Gold is a unit-height box ending at time t. The shaded ramp area gives the convolution. Both signals vanish outside their supports.",
    (n, t) => {
      const x = (2 + n) * t,
        lo = Math.max(0, x - n),
        hi = Math.min(x, 2),
        y = (hi ** 2 - lo ** 2) / 2;
      return plot(
        [-3, 5, 0, 2.2],
        [
          [
            [0, 0],
            [2, 2],
            [2, 0],
          ],
          [
            [x - n, 0],
            [x - n, 1],
            [x, 1],
            [x, 0],
          ],
        ],
        x,
        y,
        `t = ${fmt(x)} · overlap [${fmt(lo)}, ${fmt(hi)}] · area ${fmt(y)}`,
        [
          [
            [lo, 0],
            [lo, lo],
            [hi, hi],
            [hi, 0],
          ],
        ],
      );
    },
  );
  register(
    "bandwidth",
    "Locate the half-power points",
    "Resistance (Ω)",
    1,
    6,
    2,
    "Series load with L=1 H, C=1/16 F. Sweep drive frequency from DC to 10 rad/s. Blue shows power divided by peak power. Gold marks half power.",
    (n, t) => {
      const x = 10 * t,
        f = (u) => (u === 0 ? 0 : (n * n) / (n * n + (u - 16 / u) ** 2));
      return plot(
        [0, 10, 0, 1.1],
        [
          curve(f, 0, 10),
          [
            [0, 0.5],
            [10, 0.5],
          ],
        ],
        x,
        f(x),
        `ω = ${fmt(x)} rad/s · relative power ${fmt(f(x))} · bandwidth ${n} rad/s`,
      );
    },
  );
  register(
    "watts",
    "Resolve apparent power",
    "Reactive power (var)",
    -8,
    8,
    4,
    "Keep real power at 3 W and adjust signed reactive power. Position scales the complete load from zero to full. Gold shows complex power.",
    (n, t) => {
      const x = 3 * t,
        y = n * t;
      return plot(
        [0, 4, -9, 9],
        [line(x, 0), line(x, y)],
        x,
        y,
        `P = ${fmt(x)} W · Q = ${fmt(y)} var · magnitude ${fmt(Math.hypot(x, y))} VA · PF ${t ? fmt(3 / Math.hypot(3, n)) : "no ratio at zero load"}`,
      );
    },
  );
  trace(
    "mutation",
    "Observe a shared write",
    "Increment",
    1,
    8,
    3,
    "A and B refer to object 1. C is a separate shallow copy of a single integer list.",
    (n) => [
      "parse “12” → A → #1 [12]",
      "B → #1 · C → #2 [12]",
      `B[0] += ${n} · #1 [${12 + n}]`,
      `B → #3 [1] · A still reads ${12 + n}`,
      `A + B + C entries = ${25 + n}`,
    ],
  );
  trace(
    "deleted",
    "Search past deletion",
    "Colliding keys",
    2,
    6,
    3,
    "Insert keys with home slot 6 in a seven-slot table. Delete all except the last, then look up that key.",
    (n) => {
      const positions = Array.from({ length: n }, (_, i) => (i + 6) % 7);
      return [
        `Insert at ${positions.join(", ")}`,
        ...positions
          .slice(0, -1)
          .map((j) => `slot ${j} · deleted, keep scanning`),
        `slot ${positions.at(-1)} · found on probe ${n}`,
      ];
    },
  );
  trace(
    "joint",
    "Change a joint distribution",
    "Count in each diagonal cell",
    1,
    9,
    3,
    "Both off-diagonal counts stay at 1. The two marginal probabilities stay at one half. Trace what changes.",
    (n) => [
      `Rows [${n},1] and [1,${n}]`,
      `P(Y=1 given X=1) = ${n}/${n + 1}`,
      `E[XY] = ${n}/${2 * n + 2}`,
      `Covariance = ${fmt(n / (2 * n + 2) - 0.25)}`,
      `Correlation = ${fmt((n - 1) / (n + 1))}`,
    ],
  );
  trace(
    "pid",
    "Compare three feedback terms",
    "Current error",
    0,
    6,
    2,
    "Use P=2, I=1, D=1 with h=0.5, previous error 1 and previous integral 3. No saturation.",
    (n) => [
      `P term = ${2 * n}`,
      `Integral term = 3 + ${n}/2 = ${3 + n / 2}`,
      `Derivative term = ${2 * (n - 1)}`,
      `Output = ${2 * n + 3 + n / 2 + 2 * (n - 1)}`,
    ],
  );
  trace(
    "notation",
    "Expand an indexed expression",
    "Last index",
    1,
    6,
    3,
    "Bin i has i+1 labels. Contrast total labels with the number of complete selections.",
    (n) => {
      let total = 0,
        product = 1;
      const rows = ["Empty prefix · sum 0 · product 1"];
      for (let i = 1; i <= n; i++) {
        total += i + 1;
        product *= i + 1;
        rows.push(`i = ${i} · sum ${total} · product ${product}`);
      }
      return rows;
    },
  );
  for (const [id, target, position, prompt, reason] of [
    [
      "optimum",
      3,
      50,
      "Set cost to 3. Predict which fraction of the feasible width maximizes area.",
      "At half the width range the two spending shares match. Moving either way loses area.",
    ],
    [
      "endpoints",
      40,
      0,
      "At the left endpoint compare 8 terms with 40. Contrast the right endpoint.",
      "Alternating signs keep the signed sum close to −ln 2. The harmonic absolute sum continues growing. A finite plot cannot prove convergence.",
    ],
    [
      "sector",
      3,
      100,
      "Set scale 3 and trace the entire sweep. Predict what doubling angle from 1 does to area.",
      "Radius grows linearly, but integrating squared radius makes area grow with the cube of the angle.",
    ],
    [
      "orthogonal",
      4,
      100,
      "Set b=4 and remove the entire projection. What vector remains?",
      "The input is parallel to (1,1). The zero remainder cannot be normalized to a new basis direction.",
    ],
    [
      "locus",
      9,
      100,
      "Set K=9 and sweep to the end. Where do the roots meet?",
      "The discriminant vanishes. Higher gain separates imaginary parts while keeping the same negative real part.",
    ],
    [
      "piecewise",
      1,
      100,
      "Use width one. Predict the last time of positive-width overlap and sweep to the end.",
      "At t=3 only one point is shared. It contributes zero area.",
    ],
    [
      "bandwidth",
      2,
      40,
      "Set 2 Ω and find the frequency of peak current.",
      "At 4 rad/s reactances cancel. Resistance controls width but leaves the peak frequency fixed.",
    ],
    [
      "watts",
      0,
      100,
      "Remove reactive power and compare apparent to real power at full load.",
      "The phasor lies on the positive real axis. The ratio is one.",
    ],
    [
      "joint",
      1,
      100,
      "Make all four counts equal. Predict the correlation.",
      "The joint table factors into marginals. This implies zero correlation, but the converse is false in general.",
    ],
    [
      "pid",
      1,
      100,
      "Set the current error equal to the previous error. Which term vanishes?",
      "A constant error removes the derivative contribution. Integral action can still grow.",
    ],
  ])
    labs[id].guide = { target, position, prompt, reason };
  return labs;
})();
