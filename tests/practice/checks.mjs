const { PI: pi, sqrt, exp, log, sin, cos, atan, hypot } = Math;
const sum = (n, f) =>
  Array.from({ length: n }, (_, i) => f(i)).reduce((x, y) => x + y, 0);
export default {
  implication: (a, b) => [a, a >> 1, a - (a >> 1)],
  blocks: (a, b) => {
    const sizes = Array.from({ length: a }, (_, i) => b + i + 1);
    let s = 0,
      p = 1;
    for (const x of sizes) {
      s += x;
      p *= x;
    }
    return [s, p, p - s];
  },
  optimize: (a, b, r) =>
    r
      ? [2 * b, (2 * b) ** 2, (2 * b * b) / a]
      : [-4 * a, b / a, (b / a) * (4 * b - 2 * b)],
  endpoints: (a, b) => [a, b - a, a + b - 1, sum(2 * a, (i) => b - a + i)],
  sector: (a, b) => [
    (b * a) / 4,
    (a * a) / 2,
    (((a * b) / 4) ** 2 * (b / 4)) / 6,
  ],
  orthogonal: (a, b) => [
    1,
    1,
    (a + b) * 0.5,
    (a - (a + b) / 2) ** 2 + (b - (a + b) / 2) ** 2,
  ],
  potential: (a, b) => [1, b * b, (a + b) ** 2 - a * b],
  seriesode: (a, b, r) =>
    r
      ? [a / 2, b, (b * (a / 2) ** 2) / 2]
      : [0, (a * b) / 2, (a * ((a * b) / 2)) / 4],
  joint: (a, b) => {
    let m = (b + 1) / (a + b + 2),
      p = b / (a + b + 2);
    return [b / (b + 1), m, p, p - m * m];
  },
  student: (a, b) => [9 - 1, a / Math.sqrt(9), b + (a * 2.306) / 3],
  mutation: (a, b) => [a + b, b, a + b + b],
  deleted: (a, b) => [(b - 1 + a - 1) % b, a - 1, a],
  watts: (a, b) => [a * b, b * 3, (a * b) / Math.hypot(a * b, b * 3)],
  ports: (a, b) => [-1 / (2 + a), 1 - a / (2 + a), b - 1 / (a + 2)],
  locus: (a, b) => [a + b, -(a + b) * 0.5, ((a + b) / 2) ** 2 - a * b],
  state: (a, b) => [1, -b, 1 / a],
  pid: (a, b) => [b + 3 / 2, 2 / 0.5, 3 * a + 1.5 + b + 2 * 4],
  bounds: (a, b) => [a, b - a, Math.sqrt(b - a)],
  geometric: (a, b, r) =>
    r
      ? [b / (1 - 1 / a), b * (1 + 1 / a + 1 / a ** 2), b / (a ** 3 - a ** 2)]
      : [b / a, b / a ** 3, b / (a ** 3 - a ** 2)],
  span: (a, b, r) =>
    r
      ? [2, a * a + b * b, (a * a + b * b) / 2]
      : [(b + a) / 2, (b - a) / 2, ((b + a) ** 2 + (b - a) ** 2) / 4],
  decouple: (a, b) => [
    a + b,
    (a + b) / 2,
    (b - a) / 8,
    ((b + a) / 2 + (b - a) / 8) / 2,
  ],
  payout: (a, b) => [
    a / (b + a),
    (12 * a) / (a + b),
    (10 * a - 2 * b) / (a + b),
  ],
  interval: (a, b) => [3 / a, 5.88 / a, b + 5.88 / a],
  branch: (a, b) => [(a * (a + 1)) / 2, b - a, (a * (a + 3)) / 2 - b],
  stack: (a, b) => [b - a, b - a + 1, b - a + 2],
  invariant: (a, b) => [
    (a * (a + 1)) / 2,
    (b * (b + 1)) / 2,
    b * (2 * b + 1) - (b * (b + 1)) / 2,
  ],
  mesh: (a, b, r) =>
    r
      ? [0.5, b / (1 + 2 * a), b / (1 + 2 * a)]
      : [1 / 2, (2 * b) / (2 * a + 1), b / (2 * a + 1)],
  sources: (a, b) => [a / 3, a / 3 + b / 3, 3 * ((a + b) / 9) ** 2],
  damping: (a, b) => [a, a * a + b, Math.sqrt(b)],
  phasor: (a, b) => [a * a + 4, b / (a + 4 / a), -b / (2 + (a * a) / 2)],
  warp: (a, b) => [1 / a, b / a + 1 / a, b / a],
  spectrum: (a, b) => [b * a, 0, 1 / a],
  scope: (a, b) => [b + a, 2 * b + 2 * a, 2 * (b + a) - b],
  "round-robin": (a, b) => [a, a + a, b + a, a + (a - 1)],
  "splice-list": (a, b) => [a + 1, b - a, b],
  sift: (a, b) => [
    b,
    Math.floor((b - 1) / 2),
    10 * (Math.floor((b - 1) / 2) + 1),
  ],
  edges: (a, b) => [b * b, a + a, b * b - a - a],
  breadth: (a, b) => [a, b + a - 1, a + a * b],
  "binary-locate": (a, b) => {
    const find = (arr) => {
      let m = Math.floor(arr.length / 2);
      return arr[m] === a
        ? 1
        : 1 + find(arr[m] < a ? arr.slice(m + 1) : arr.slice(0, m));
    };
    return [Math.floor(b / 2), find(Array.from({ length: b }, (_, i) => i))];
  },
  gates: (a, b) => {
    const all = Array.from({ length: b + 1 }, (_, i) => i),
      even = all.filter((i) => i % 2 === 0);
    return [
      even.length,
      even.filter((i) => i < a).length,
      all.filter((i) => i < a || i % 2 === 0).length,
    ];
  },
  fit: (a, b) => [b + a + 1, a, b + 1, b + 1 + 3 * a],
  loss: (a, b) => [2 - b, 1 - a + 2 * (2 - b), 0.5 + 0.1 * a + 0.2 * b],
  matvec: (a, b) => [b + a, 2 - b, Math.hypot(a + b, 2 - b) ** 2],
  divider: (a, b) => [3 + a, b / (3 + a), b / (1 + a / 3)],
  basis: (a, b) => [b + a, b - a, 0.5, b ** 3 + 3 * b * a * a],
  stokes: (a, b) => [a + a, 2 * a * 0.8, 2 * a * pi * b * b * 0.8],
  greedy: (a, b) => [2 * b - (a + b - 1), 2 + b - a, 2, b - a],
  amortized: (a, b) => [a + b, b - a, b + a + b - a],
  logparts: (a, b, r) => [
    0,
    ...(r ? [(a * a) / 2, (a * a - 1) / 2] : [a * a, b / 2]),
    (b / 2) * (a * a * log(a * a) - a * a + 1),
  ],
  "odd-sine": (a, b, r) => [
    0,
    ...(r ? [(a - 1) / 2, b / 2] : [a + 2]),
    b / (a + 1) - b / (a + 3),
  ],
  improper: (a, b, r) => [
    a - 1,
    ...(r ? [a - 1] : [0, 1 / (a - 1)]),
    b / (a - 1) / (a - 1),
  ],
  reciprocal: (a, b, r) => [
    1,
    ...(r ? [b - 1] : [1 / (b - 1), exp(a) / (b - 1)]),
    exp(a) / (exp(a) + b - 1),
  ],
  "double-root": (a, b, r) => [
    -a,
    ...(r ? [2 * a + b, b + a] : [b + a]),
    (b + a + 1) / exp(a),
  ],
  modes: (a, b, r) => [
    b - a,
    ...(r ? [(exp(a - b) - 1) / (a - b)] : [1 / (a - b), 1 / (b - a)]),
    ((1 - exp(a - b)) * exp(-a)) / (b - a),
  ],
  cascade: (a, b, r) => [
    -a,
    ...(r ? [1, b - a] : [1 / (b - a), 1 / (a - b)]),
    (exp(-b) * Math.expm1(b - a)) / (b - a),
  ],
  phase: (a, b, r) => [
    1 / sqrt(1 + (b / a) ** 2),
    ...(r
      ? [1 / (1 + (b / a) ** 2), (-a * b) / (a * a + b * b)]
      : [Math.atan2(b, a)]),
    Math.atan2(-b, a),
  ],
  shift: (a, b, r) => [
    2,
    ...(r ? [Math.max(0, b - (a + 2)), b - a] : [a, Math.min(b, a + 2)]),
    ((b - a + Math.max(0, b - a - 2)) * Math.min(2, b - a)) / 2,
  ],
  sphere: (a, b, r) => [
    a / b,
    ...(r ? [0] : [(4 * pi * a * a * a) / 3, (4 * pi * a * a * a * a) / 3]),
    a ** 2 / 3,
  ],
  impact: (a, b, r) => [
    a * b,
    ...(r ? [1, b / (1 + 1 / a)] : [((a + 1) * ((a * b) / (a + 1)) ** 2) / 2]),
    b / (1 + 1 / a),
  ],
  prefix: (a, b, r) => [
    2,
    ...(r ? [a + a * b] : [0, a * 3]),
    sum(b, (i) => a * (i + 1)),
  ],
  polar: (a, b, r) =>
    r
      ? [pi, a * a, pi * a * a * ((b * a * a) / 2)]
      : [3, (b * (a * a) ** 2) / 4, pi * a * a * ((b * a * a) / 2)],
  zero: (a, b) => [a, a + b, -1, 1 / (b + a)],
  removable: (a, b, r) => [a + a, a + a + b],
  splice: (a, b, r) => [1 + a * 2, 1 - 2 * (b - a)],
  chain: (a, b, r) => [a * b * b + b * a * b + b * b * a],
  tangent: (a, b, r) => [3 * a ** 2, a ** 3 + b - 3 * a ** 3],
  primitive: (a, b, r) => [b, a],
  rectangles: (a, b, r) =>
    r
      ? [a / 2, a / 2 / b, sum(b, (i) => (a * (i + 1)) / b ** 2)]
      : [
          sum(b, (i) => (a * (i + 1)) / b),
          sum(b, (i) => (a * (i + 1)) / b ** 2),
        ],
  substitution: (a, b, r) =>
    r
      ? [
          b + 1,
          a ** (b + 1) / (b + 1),
          ((a + 1) ** (b + 1) - a ** (b + 1)) / (b + 1),
        ]
      : [1 + a, ((a + 1) ** (1 + b) - a ** (1 + b)) / (1 + b)],
  parts: (a, b, r) =>
    r
      ? [a - 1, a, b * (log(a ** a) - a + 1)]
      : [log(a ** a), b * (log(a ** a) - (a - 1))],
  repeated: (a, b, r) => [1 / a, 1 / (a * a), (2 * b) / (a * a * a)],
  cyclic: (a, b, r) => [
    1 / a,
    b / a,
    hypot(a, b) ** 2 / a ** 2,
    cos(atan(b / a)) / hypot(a, b),
  ],
  fractions: (a, b, r) => [
    1 / (b - a),
    (log(1 + 1 / a) - log(1 + 1 / b)) / (b - a),
  ],
  division: (a, b, r) => [
    1,
    a / b,
    -b - a / b,
    1 + (a * log(2) - (b * b + a) * log(1 + 1 / (b + 1))) / b,
  ],
  "half-angle": (a, b, r) => [
    a + a,
    sum(64, (i) => (b * sin((a * pi * i) / 64) ** 2 * pi) / 64),
  ],
  "trig-sub": (a, b, r) => [Math.asin(0.5), b * Math.asin(0.5)],
  tail: (a, b, r) => [1 - b, 1 / ((b - 1) * a ** (b - 1))],
  nested: (a, b, r) => [a, log(b + a) - log(b)],
  taylor: (a, b, r) => [(a * a) / 2, ((a + b) ** 2 + b * b) / (2 * b * b)],
  dot: (a, b, r) => [a * b - 2],
  directional: (a, b, r) => [2 * a, (2 * a * 3 + 4 * b) / hypot(3, 4)],
  triangle: (a, b, r) => [b * a * a, b * (a ** 3 / 2 - a ** 3 / 6)],
  divergence: (a, b, r) => [-b, a - b],
  work: (a, b, r) =>
    r ? [2 * hypot(a, b) ** 2, hypot(a, b) ** 2] : [0, hypot(a, b) ** 2],
  circulation: (a, b, r) =>
    r
      ? [a, b * pi, pi * (b + a)]
      : [
          b - -a,
          sum(
            64,
            (i) =>
              ((a * sin((i * pi) / 32) ** 2 + b * cos((i * pi) / 32) ** 2) *
                pi) /
              32,
          ),
        ],
  elimination: (a, b, r) =>
    r ? [b - 2 * a, a - (a + b) / 3] : [(a + b) / 3, a - (a + b) / 3],
  area: (a, b, r) => [Math.abs(1 - b * a)],
  eigendirection: (a, b, r) => [b, 1 / (b - a)],
  projection: (a, b, r) =>
    r
      ? [(b - 2 * a) / 5, (2 * (a + 2 * b)) / 5]
      : [(a + 2 * b) / 5, b - (b - 2 * a) / 5],
  singular: (a, b, r) =>
    r
      ? [1 / sqrt(1 + (b / a) ** 2), sqrt(a * a + b * b)]
      : [a ** 2 + b ** 2, sqrt(a ** 2 + b ** 2)],
  blowup: (a, b, r) => [-a, 1 / b / a],
  forcing: (a, b, r) =>
    r
      ? [exp(a), b * exp(a) - b, b + (1 - b) * exp(-a)]
      : [(a * b) / a, exp(-a) + b * (1 - exp(-a))],
  oscillator: (a, b, r) =>
    r
      ? [b, (b * sin(pi / 2)) / a]
      : [sqrt(a * a), b / a, (b * sin((a * pi) / (2 * a))) / a],
  laplace: (a, b, r) => [-a, b * (1 / a)],
  ordered: (a, b, r) => [
    1 + b - a,
    Array.from({ length: a }, (_, i) => b - a + 1 + i).reduce((x, y) => x * y),
  ],
  draws: (a, b, r) =>
    r
      ? [
          (a * (a - 1)) / 2,
          ((a + b) * (a + b - 1)) / 2,
          ((a / (a + b)) * (a - 1)) / (a + b - 1),
        ]
      : [
          (a - 1) / (a + b - 1),
          (a * (a - 1)) / 2 / (((a + b) * (a + b - 1)) / 2),
        ],
  waiting: (a, b, r) => [(b - a) / b, 1 / (1 - (b - a) / b)],
  binomial: (a, b, r) => [
    (b - 1) ** (a - 1) / b ** a,
    (a * (b - 1) ** (a - 1)) / b ** a,
  ],
  variance: (a, b, r) => [
    (a + b) / 3,
    sum(3, (i) => ([0, a, b][i] - (a + b) / 3) ** 2) / 2,
  ],
  "z-score": (a, b, r) => [sqrt(4 / a ** 2), (b - 1) / sqrt(4 / a ** 2)],
  posterior: (a, b, r) => [a + 2, 1 - (b + 3) / (a + b + 5)],
  union: (a, b, r) => [a - 1 + (b - 1) + 1],
  bipartite: (a, b, r) => [b, (a * b + b * a) / 2],
  recurrence: (a, b, r) =>
    r
      ? [
          2 ** b,
          sum(b, (i) => 2 ** i),
          Array.from({ length: b }).reduce((x) => 2 * x + 1, a),
        ]
      : [1, a + 1, Array.from({ length: b }).reduce((v) => 2 * v + 1, a)],
  newton: (a, b, r) => [a + a, a - (a * a - b - 0.5) / (2 * a)],
  interpolation: (a, b, r) => [-a / b, (a * (b - 1)) / b],
  quadrature: (a, b, r) => [
    (a * (b * a * a)) / 2,
    a * b * a * a * (1 / 2 - 1 / 3),
  ],
  conjugate: (a, b, r) => [(a * b - 1) / (b ** 2 + 1)],
  residue: (a, b, r) => [1, 2, (a * a) / (a - b), 1 - (b * b) / (a - b) ** 2],
  gradient: (a, b, r) => [
    1 - a / (a + 1),
    b - (a * b) / (a + 1),
    b * (1 - a / (a + 1)) ** 2,
  ],
  ohm: (a, b, r) => [(1000 * b) / (1000 * a)],
  node: (a, b, r) =>
    r
      ? [b / (a + 1), b - b / (a + 1), b / (a + 1)]
      : [a + 1, b - (b * a) / (a + 1)],
  loading: (a, b, r) =>
    r ? [b / (a + a), a * (b / (a + a)) ** 2] : [a, (b / (2 * a)) ** 2 * a],
  discharge: (a, b, r) => [
    a * 1000 * 1e-6 * 1000,
    b / exp(0.001 / (a * 1000 * 1e-6)),
  ],
  inductive: (a, b, r) => [b, b / a],
  impedance: (a, b, r) =>
    r
      ? [a / (a * a + b * b), -b / (a * a + b * b), sqrt(144 / (a * a + b * b))]
      : [sqrt(a * a + b * b), sqrt(144 / (a * a + b * b))],
  resonance: (a, b, r) => [a * (1 / b), 1 / sqrt(a / b)],
  diode: (a, b, r) => [(10 * b - 7) / 10, (10 * b - 7) / (10 * a)],
  saturation: (a, b, r) => [a - 1, b - (a - 1), a * a - 2 * a + 1],
  inverter: (a, b, r) => [1 / a, -b * (1 / a)],
  overlap: (a, b, r) => [1, sum(a, (i) => Number(i >= 1))],
  harmonics: (a, b, r) => [
    0,
    sum(32, (i) => (a * cos((i * pi) / 16) + b * sin((i * pi) / 8)) ** 2) / 32,
  ],
  alias: (a, b, r) => [(a + b) / 2, Math.abs(b - (b + a))],
  adder: (a, b, r) => [
    2 ** a - 1 + 2 ** b - 1,
    Math.ceil(Math.log2(2 ** a + 2 ** b - 1)),
  ],
  counter: (a, b, r) => [a + 2 * b - 1, (a + 2 * b - 1) % b],
  "closed-loop": (a, b, r) => [a + b, -a - b],
  routh: (a, b, r) => [a, (a * b - 1) / a, b * a],
  gain: (a, b, r) => [
    1 / sqrt(1 + (b / a) ** 2),
    10 * Math.log10((a * a) / (a * a + b * b)),
  ],
  wye: (a, b, r) => [a * b, Math.sqrt(3) * Math.sqrt(3) * b * a],
  "per-unit": (a, b, r) => [(b * 1000) ** 2 / (a * 1e6), 2 / ((b * b) / a)],
  sidebands: (a, b, r) => [b - a, b + a],
  capacity: (a, b, r) => [log(1 + b) / log(2), log((b + 1) ** a) / log(2)],
  flux: (a, b, r) => [2 * pi * a, (b * 2 * pi) / (2 * pi * a)],
  propagation: (a, b, r) => [sqrt(a * a), 3e8 / (a * b * 1e6)],
  trajectory: (a, b, r) =>
    r
      ? [b ** 2 / 2, a + (b * b) / 20]
      : [b / 10, a + b * (b / 10) - 5 * (b / 10) ** 2],
  collision: (a, b, r) =>
    r
      ? [
          1 / (1 + 1 / a),
          (a * b * b) / 2 - ((a + 1) * ((a * b) / (a + 1)) ** 2) / 2,
        ]
      : [
          (a * b) / (a + 1),
          (a * b * b) / 2 - ((a + 1) * ((a * b) / (a + 1)) ** 2) / 2,
        ],
  torque: (a, b, r) => [a * b, (b * a) / 2],
  lagrange: (a, b, r) => [a, -b, -(b / a)],
  stored: (a, b, r) => [a * b, (a * b) ** 2 / (2 * a)],
  induction: (a, b, r) => [a * 3, b * a * (3 / 2)],
  carnot: (a, b, r) => [(100 * a) / b, 100 - (100 * a) / b],
  entropy: (a, b, r) => [log(a), log(a ** b)],
  interference: (a, b, r) => [
    (500e-9 / (a * 0.001)) * 1000,
    ((500e-9 * b) / (a * 0.001)) * 1000,
  ],
  lens: (a, b, r) => [(b - a) / (a * b), 1 / (1 / a - 1 / b)],
  wavefunction: (a, b, r) => [
    1 / sqrt(b / 2),
    sin((a * pi * (b / (2 * a))) / b) ** 2 / (b / 2),
  ],
  expectation: (a, b, r) => [
    1 / (1 + (a / b) ** 2),
    1 + 2 / (1 + (a / b) ** 2),
  ],
  remainder: (a, b, r) => [b - a * Math.floor(b / a)],
  stride: (a, b, r) => [
    Math.ceil(b / a) - 1,
    sum(b, (i) => Number(i % a === 0)),
  ],
  indexing: (a, b, r) => [(a - 1) * b + b - 1, (a - 1) * 4 * b + 4 * (b - 1)],
  recursive: (a, b, r) => [b + 1, 1 + sum(b, () => a)],
  fifo: (a, b, r) => [
    b - a,
    Array.from({ length: b }, (_, i) => i + 1).slice(a)[0],
  ],
  tree: (a, b, r) => [a ** b, sum(b, (i) => a ** i)],
  probing: (a, b, r) => [0, b - (b - a) + 1],
  inversions: (a, b, r) => [0, sum(a, (i) => Number(b > i + 1))],
  knapsack: (a, b, r) => [a + (b - a + 1), b - a, Math.max(...[0, b, b + 1])],
  routing: (a, b, r) => [a + b, 1 + a, Math.min(a + b, 1 + a, b + 1)],
  signed: (a, b, r) => [2 ** b, parseInt((-a >>> 0).toString(2).slice(-b), 2)],
  pipeline: (a, b, r) => [a, b + (a - 1)],
  cache: (a, b, r) => [
    Math.floor((8 * b + 3) / 8),
    Math.floor(((8 * b + 3) % (8 * a)) / 8),
  ],
  logit: (a, b, r) => [a / (a + b), log(a) - log(b)],
  backprop: (a, b, r) => [Math.max(0, a - 1), b * a, b * (a - 1) * b * a],
  fscore: (a, b, r) => [1 / (1 + a / b), 2 / ((a + b) / b + (b + 1) / b)],
  bernoulli: (a, b, r) => [
    (b - a) * (b + a),
    (1000 * (b - a) * (a + b)) / 2000,
  ],
};
