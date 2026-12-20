Phase 6 adds seven recognition decks, a daily selection and private assignments drawn from the existing bank. The two supervised forms contain three paired tasks each on integration, circuits and momentum. These six assessment prompts and the Home midpoint-sum demonstration are excluded from curriculum counts.

# Generated exercise inventory

Rebuild with `node tests/practice/inventory.mjs > INVENTORY.md` after running the validation suites. Each row has 25 seeds numbered 0–24. Routes and practice modes do not increase the exercise count.

- Generated coverage spans 34 courses and 129 course-unit pairs.
- Library coverage spans 35 courses and 46 course-unit pairs.
- Combined coverage spans 44 courses and 145 course-unit pairs.
- 163 structures yield 4075 generated prompts.
- 35 structures have two routes. Across all seeds there are 12900 worked moves counting both routes and excluding method selection.

- 22 generated visuals, 32 cross-course tactics and 10 pilot paths. Ratings are starting estimates shared by all seeds of a structure.

| Difficulty | Structures | Exercises |
| --- | ---: | ---: |
| Foundation | 9 | 225 |
| Application | 53 | 1325 |
| Intermediate | 59 | 1475 |
| Exam | 35 | 875 |
| Mastery | 7 | 175 |

| Course | Unit | Skill | Level | Prerequisite | Model | Routes | Item rating | Tactics | Reference key |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- |
| Calculus I | Limits | Removable limits | Application | Factoring | — | 1 | 930 | Hidden identities | `removable` |
| Calculus I | Continuity | Continuity at a junction | Intermediate | One-sided limits | — | 1 | 1095 | Reverse reasoning | `splice` |
| Calculus I | Derivatives | Chain rule | Foundation | Powers | — | 1 | 750 | Local linearization | `chain` |
| Calculus I | Applications of derivatives | Tangent intercept | Intermediate | Linear equations | — | 1 | 1095 | Local linearization | `tangent` |
| Calculus I | Integration fundamentals | Polynomial antiderivatives | Foundation | Powers | — | 1 | 750 | Verification | `primitive` |
| Calculus I | Integration fundamentals | Right Riemann sums | Application | Arithmetic series | riemann | 2 | 970 | Approximation and limiting behavior | `rectangles` |
| Calculus II | Substitution | Substitution with bounds | Application | Chain rule | — | 2 | 970 | Substitution | `substitution` |
| Calculus II | Integration by parts | Integration by parts | Intermediate | Product rule | — | 2 | 1135 | Product rule and its inverse | `parts` |
| Calculus II | Integration by parts | Repeated integration by parts | Exam | Product rule | — | 1 | 1315 | Approximation and limiting behavior, Product rule and its inverse | `repeated` |
| Calculus II | Integration by parts | Cyclic integration by parts | Mastery | Product rule | — | 1 | 1495 | Approximation and limiting behavior, Product rule and its inverse | `cyclic` |
| Calculus II | Partial fractions | Partial fractions | Intermediate | Logarithms | — | 1 | 1095 | Decomposition | `fractions` |
| Calculus II | Partial fractions | Division before partial fractions | Exam | Polynomial division | — | 1 | 1330 | Intermediate transformations, Decomposition | `division` |
| Calculus II | Trigonometric integrals | Power reduction | Application | Trigonometry | — | 1 | 930 | Hidden identities | `half-angle` |
| Calculus II | Trigonometric integrals | Trigonometric substitution | Intermediate | Pythagorean identity | — | 1 | 1115 | Substitution | `trig-sub` |
| Calculus II | Improper integrals | Improper power integrals | Intermediate | Negative powers | — | 1 | 1095 | Approximation and limiting behavior | `tail` |
| Calculus II | Substitution | Nested substitution | Exam | Logarithms | — | 1 | 1300 | Substitution, Intermediate transformations | `nested` |
| Calculus II | Power series | Maclaurin polynomials | Intermediate | Derivatives | taylor | 1 | 1095 | Approximation and limiting behavior | `taylor` |
| Calculus III | Vectors | Dot product | Foundation | Vector components | — | 1 | 750 | Projection and orientation | `dot` |
| Calculus III | Partial derivatives | Directional derivatives | Application | Unit vectors | — | 1 | 970 | Coordinate transformations, Projection and orientation | `directional` |
| Calculus III | Multiple integrals | Triangular regions | Intermediate | Iterated integration | — | 1 | 1095 | Support and integration bounds | `triangle` |
| Calculus III | Vector fields | Divergence | Application | Partial derivatives | field | 1 | 930 | Balance and constraints | `divergence` |
| Calculus III | Line integrals | Work along a path | Exam | Chain rule | — | 2 | 1305 | Projection and orientation | `work` |
| Calculus III | Integral theorems | Green’s theorem | Exam | Partial derivatives | — | 2 | 1300 | Balance and constraints | `circulation` |
| Linear Algebra | Linear systems | Two linear equations | Application | Linear equations | — | 2 | 955 | Verification | `elimination` |
| Linear Algebra | Matrices | Area by determinant | Foundation | Determinants | — | 1 | 750 | Projection and orientation | `area` |
| Linear Algebra | Eigenvalues | Eigenvector directions | Intermediate | Matrix products | eigen | 1 | 1115 | Change of basis, Reverse reasoning | `eigendirection` |
| Linear Algebra | Orthogonality | Orthogonal projection | Application | Dot products | project | 2 | 1015 | Change of basis, Coordinate transformations, Projection and orientation | `projection` |
| Linear Algebra | SVD | Rank-one singular values | Intermediate | Orthogonality | — | 2 | 1120 | Projection and orientation | `singular` |
| Differential Equations | Separable equations | Finite-time blow-up | Intermediate | Separation | — | 1 | 1095 | Substitution | `blowup` |
| Differential Equations | Linear first-order equations | Forced first-order equations | Intermediate | Linear equations | — | 2 | 1155 | Intermediate transformations, Product rule and its inverse | `forcing` |
| Differential Equations | Second-order equations | Harmonic oscillators | Exam | Trigonometry | — | 2 | 1340 | Domain transformations, Boundary and initial conditions | `oscillator` |
| Differential Equations | Laplace transforms | Laplace transforms | Application | Exponential decay | pole | 1 | 930 | Domain transformations | `laplace` |
| Probability | Counting | Ordered selections | Application | Counting | — | 1 | 930 | Conditional counting | `ordered` |
| Probability | Conditional probability | Sampling without replacement | Intermediate | Conditional probability | — | 2 | 1135 | Conditional counting | `draws` |
| Probability | Expectation | Geometric waiting time | Intermediate | Independence | — | 1 | 1095 | Conditional counting | `waiting` |
| Probability | Distributions | Binomial counts | Application | Independence | distribution | 1 | 930 | Conditional counting | `binomial` |
| Statistics | Estimation | Sample variance | Application | Sample mean | — | 1 | 930 | Normalization and rates | `variance` |
| Statistics | Hypothesis testing | Standardized means | Intermediate | Variance | — | 1 | 1095 | Normalization and rates | `z-score` |
| Statistics | Bayesian inference | Beta posterior prediction | Intermediate | Conditional probability | — | 1 | 1095 | Conditional counting | `posterior` |
| Discrete Mathematics | Sets | Inclusion and exclusion | Foundation | Counting | — | 1 | 750 | Conditional counting | `union` |
| Discrete Mathematics | Graphs | Bipartite graph edges | Application | Counting | — | 1 | 930 | Conditional counting | `bipartite` |
| Discrete Mathematics | Recurrences | Affine recurrences | Exam | Geometric series | — | 2 | 1300 | Intermediate transformations | `recurrence` |
| Numerical Methods | Root finding | Newton’s method | Application | Tangents | — | 1 | 950 | Approximation and limiting behavior, Local linearization | `newton` |
| Numerical Methods | Interpolation | Linear interpolation | Application | Linear equations | — | 1 | 930 | Local linearization | `interpolation` |
| Numerical Methods | Numerical integration | Trapezoidal error | Intermediate | Polynomials | — | 1 | 1115 | Approximation and limiting behavior | `quadrature` |
| Complex Analysis | Complex arithmetic | Complex division | Foundation | Complex arithmetic | — | 1 | 750 | Hidden identities | `conjugate` |
| Complex Analysis | Residues | Double-pole residues | Mastery | Contour integration | — | 1 | 1455 | Decomposition | `residue` |
| Optimization | Gradient methods | Gradient descent | Exam | Quadratics | descent | 1 | 1295 | Local linearization | `gradient` |
| Calculus III | Multiple integrals | Polar area and the Jacobian | Exam | Change of variables | polar | 2 | 1360 | Symmetry, Coordinate transformations, Support and integration bounds | `polar` |
| Circuits I | Ohm law | Ohm’s law | Foundation | Unit conversion | — | 1 | 750 | Dimensional analysis | `ohm` |
| Circuits I | Nodal analysis | Node voltage | Application | Kirchhoff laws | — | 2 | 1010 | Invariants, Balance and constraints | `node` |
| Circuits I | Thevenin and Norton | Maximum power transfer | Intermediate | Thévenin equivalent | — | 2 | 1180 | Reverse reasoning, Comparing feasible solutions | `loading` |
| Circuits I | RC circuits | Capacitor discharge | Intermediate | Exponential decay | circuit | 1 | 1135 | Boundary and initial conditions, Dimensional analysis | `discharge` |
| Circuits I | RL circuits | Initial inductor slope | Application | Differential equations | — | 1 | 950 | Boundary and initial conditions | `inductive` |
| Circuits II | Impedance | Series impedance | Application | Complex numbers | — | 2 | 970 | Domain transformations | `impedance` |
| Circuits II | RLC circuits | Series resonance | Application | Reactance | — | 1 | 950 | Balance and constraints | `resonance` |
| Electronics I | Diodes | Diode load line | Application | Kirchhoff laws | — | 1 | 930 | Balance and constraints | `diode` |
| Electronics I | MOSFET bias | MOSFET saturation | Exam | Inequalities | — | 1 | 1295 | Verification | `saturation` |
| Electronics II | Operational amplifiers | Inverting amplifiers | Application | Feedback | — | 1 | 970 | Balance and constraints | `inverter` |
| Signals and Systems | Convolution | Pulse convolution | Intermediate | Intervals | overlap | 1 | 1115 | Boundary and initial conditions, Support and integration bounds | `overlap` |
| Signals and Systems | Fourier series | Fourier mean power | Intermediate | Orthogonality | fourier | 1 | 1115 | Hidden identities, Change of basis | `harmonics` |
| Signals and Systems | Sampling | Sampling and aliasing | Application | Frequency folding | — | 1 | 950 | Quotients and remainders | `alias` |
| Digital Logic | Combinational logic | Adder width | Application | Binary arithmetic | — | 1 | 930 | Counting work | `adder` |
| Digital Logic | Counters | Modulo counters | Application | Modular arithmetic | — | 1 | 950 | Quotients and remainders | `counter` |
| Control Systems | Transfer functions | Closed-loop poles | Intermediate | Feedback | — | 1 | 1095 | Domain transformations | `closed-loop` |
| Control Systems | Stability | Routh stability | Mastery | Polynomial roots | — | 1 | 1440 | Verification | `routh` |
| Control Systems | Bode plots | Bode magnitude | Intermediate | Complex modulus | bode | 1 | 1135 | Domain transformations, Approximation and limiting behavior | `gain` |
| Power Systems | Three-phase systems | Three-phase power | Application | Phasors | — | 1 | 930 | Dimensional analysis | `wye` |
| Power Systems | Per-unit analysis | Per-unit impedance | Application | Unit conversion | — | 1 | 950 | Dimensional analysis, Normalization and rates | `per-unit` |
| Communication Systems | Modulation | Modulation sidebands | Application | Trigonometry | — | 1 | 930 | Hidden identities | `sidebands` |
| Communication Systems | Digital communications | Channel capacity | Intermediate | Logarithms | — | 1 | 1095 | Normalization and rates | `capacity` |
| Electromagnetics | Electrostatics | Line-charge fields | Intermediate | Gauss law | electric | 1 | 1115 | Symmetry, Dimensional analysis | `flux` |
| Electromagnetics | Plane waves | Waves in dielectrics | Application | Wave speed | — | 1 | 930 | Dimensional analysis | `propagation` |
| Physics I: Mechanics | Kinematics | Projectile apex | Application | Kinematics | apex | 2 | 955 | Reverse reasoning | `trajectory` |
| Physics I: Mechanics | Momentum | Inelastic collisions | Intermediate | Momentum | — | 2 | 1140 | Invariants, Balance and constraints | `collision` |
| Physics I: Mechanics | Rotation | Torque and rotation | Application | Cross products | — | 1 | 930 | Projection and orientation | `torque` |
| Classical Mechanics | Lagrangian mechanics | Euler–Lagrange equation | Exam | Partial derivatives | — | 1 | 1275 | Balance and constraints | `lagrange` |
| Physics II: Electricity and Magnetism | Capacitance | Capacitor energy | Application | Capacitors | — | 1 | 930 | Dimensional analysis | `stored` |
| Physics II: Electricity and Magnetism | Induction | Faraday’s law | Intermediate | Magnetic flux | — | 1 | 1095 | Projection and orientation | `induction` |
| Thermodynamics | Cycles | Carnot work | Intermediate | Absolute temperature | — | 1 | 1095 | Balance and constraints | `carnot` |
| Thermodynamics | Entropy | Isothermal entropy | Application | Logarithms | — | 1 | 930 | Dimensional analysis | `entropy` |
| Physics III: Waves and Optics | Interference | Double-slit interference | Application | Geometry | — | 1 | 930 | Dimensional analysis | `interference` |
| Physics III: Waves and Optics | Geometric optics | Thin lenses | Intermediate | Reciprocals | — | 1 | 1095 | Reverse reasoning | `lens` |
| Quantum Mechanics | Wavefunctions | Wavefunction normalization | Intermediate | Normalization | quantum | 1 | 1135 | Boundary and initial conditions, Normalization and rates | `wavefunction` |
| Quantum Mechanics | Operators | Energy expectation | Intermediate | Probability | — | 1 | 1095 | Change of basis | `expectation` |
| Control Systems | Transfer functions | Inverse response from a right-half-plane zero | Mastery | Laplace transforms | zero | 1 | 1495 | Decomposition, Reverse reasoning | `zero` |
| Programming I | Variables | Integer remainder | Foundation | Integer division | — | 1 | 750 | Quotients and remainders | `remainder` |
| Programming I | Control flow | Loop iteration count | Application | Integer division | — | 1 | 930 | Quotients and remainders | `stride` |
| Programming I | Arrays | Row-major addressing | Application | Arrays | — | 1 | 930 | Quotients and remainders | `indexing` |
| Programming I | Recursion | Recursive evaluation | Intermediate | Recursion | — | 1 | 1095 | Counting work | `recursive` |
| Data Structures | Stacks and queues | FIFO queues | Application | Queues | — | 1 | 930 | Counting work | `fifo` |
| Data Structures | Trees | Perfect trees | Intermediate | Geometric series | — | 1 | 1115 | Counting work | `tree` |
| Data Structures | Hash tables | Linear probing | Intermediate | Modular arithmetic | — | 1 | 1115 | Quotients and remainders | `probing` |
| Algorithms | Sorting | Inversion count | Intermediate | Ordering | — | 1 | 1095 | Invariants | `inversions` |
| Algorithms | Dynamic programming | 0/1 knapsack | Exam | Optimization | — | 1 | 1275 | Comparing feasible solutions | `knapsack` |
| Algorithms | Graph algorithms | Shortest paths | Exam | Graphs | — | 1 | 1275 | Comparing feasible solutions | `routing` |
| Computer Architecture | Binary arithmetic | Two’s complement | Application | Binary arithmetic | — | 1 | 930 | Quotients and remainders | `signed` |
| Computer Architecture | Pipelines | Pipeline latency | Application | Counting | — | 1 | 930 | Counting work | `pipeline` |
| Computer Architecture | Caches | Cache indexing | Intermediate | Integer division | — | 1 | 1115 | Quotients and remainders | `cache` |
| Machine Learning | Classification | Log odds | Intermediate | Odds | — | 1 | 1095 | Normalization and rates | `logit` |
| Machine Learning | Neural networks | Backpropagation | Exam | Chain rule | — | 1 | 1295 | Local linearization | `backprop` |
| Machine Learning | Evaluation | F1 score | Application | Fractions | — | 1 | 930 | Conditional counting | `fscore` |
| Fluid Mechanics | Bernoulli equation | Bernoulli pressure | Exam | Energy | — | 1 | 1260 | Dimensional analysis | `bernoulli` |
| Calculus II | Integration by parts | A logarithm inside a substitution | Exam | Logarithm laws | bounds | 2 | 1395 | Substitution, Intermediate transformations, Product rule and its inverse, Support and integration bounds | `logparts` |
| Calculus II | Trigonometric integrals | Power reduction and substitution | Intermediate | Trigonometric identities | — | 2 | 1170 | Hidden identities | `odd-sine` |
| Calculus II | Improper integrals | Convergence before evaluation | Mastery | Power tails | — | 2 | 1520 | Approximation and limiting behavior, Product rule and its inverse | `improper` |
| Differential Equations | Separable equations | Bernoulli substitution and equilibrium | Exam | Partial fractions | — | 2 | 1355 | Substitution, Verification | `reciprocal` |
| Differential Equations | Second-order equations | Repeated root with initial velocity | Exam | Initial conditions | — | 2 | 1415 | Intermediate transformations, Decomposition, Domain transformations, Boundary and initial conditions | `double-root` |
| Differential Equations | Linear first-order equations | Forced response and transient cancellation | Exam | Integrating factors | — | 2 | 1355 | Decomposition, Boundary and initial conditions | `modes` |
| Signals and Systems | Laplace transform | Two poles and the causal impulse response | Mastery | Laplace transforms | — | 2 | 1520 | Decomposition, Domain transformations | `cascade` |
| Signals and Systems | Frequency response | Sinusoidal steady-state phase | Exam | Complex modulus | phasor | 2 | 1335 | Domain transformations | `phase` |
| Signals and Systems | Convolution | Shifted pulse convolved with a ramp | Exam | Support intervals | — | 2 | 1355 | Boundary and initial conditions, Support and integration bounds | `shift` |
| Electromagnetics | Electrostatics | Enclosed charge and spherical flux | Exam | Gauss law | gaussian | 2 | 1355 | Symmetry, Coordinate transformations | `sphere` |
| Physics I: Mechanics | Momentum | Collision followed by a spring compression | Mastery | Energy and momentum | flight | 2 | 1500 | Invariants | `impact` |
| Algorithms | Complexity | Loop invariant and a counterexample | Exam | Loop invariants | trace | 2 | 1395 | Symmetry, Invariants, Verification, Counting work | `prefix` |
| Linear Algebra | Eigenvalues | Diagonalization of a symmetric map | Exam | Eigenvectors | — | 1 | 1330 | Symmetry, Change of basis | `basis` |
| Electromagnetics | Vector calculus | Circulation on a tilted loop | Exam | Cross products | — | 1 | 1315 | Coordinate transformations, Projection and orientation | `stokes` |
| Algorithms | Greedy algorithms | A counterexample to largest-first change | Exam | Optimal substructure | — | 1 | 1310 | Verification, Comparing feasible solutions | `greedy` |
| Data Structures | Stacks and queues | Accounting for stack operations | Exam | Loop invariants | — | 1 | 1315 | Invariants, Counting work | `amortized` |
| Programming I | Functions | Local bindings | Application | Variables | — | 1 | 965 | State and ownership | `scope` |
| Operating Systems | Scheduling | Round-robin waiting time | Intermediate | FIFO queues | — | 1 | 1145 | State and ownership | `round-robin` |
| Data Structures | Lists | Splice a linked chain | Application | Links and indices | — | 1 | 965 | State and ownership | `splice-list` |
| Data Structures | Heaps | Repair a min-heap | Intermediate | Zero-based arrays | — | 1 | 1150 | State and ownership | `sift` |
| Data Structures | Graphs | Graph storage | Application | Sets and arrays | — | 1 | 965 | State and ownership | `edges` |
| Algorithms | Graph algorithms | Breadth-first traversal | Intermediate | FIFO queues | — | 1 | 1150 | State and ownership | `breadth` |
| Algorithms | Searching | Binary search bounds | Application | Half-open intervals | — | 1 | 950 | State and ownership | `binary-locate` |
| Digital Logic | Boolean algebra | Boolean gating | Application | Integer comparisons | — | 1 | 965 | State and ownership | `gates` |
| Statistics | Regression | Fit a line with intercept | Intermediate | Means and slopes | — | 1 | 1145 | Weighted inputs | `fit` |
| Machine Learning | Linear models | Differentiate training loss | Intermediate | Chain rule | — | 1 | 1130 | Weighted inputs | `loss` |
| Linear Algebra | Matrices | Matrix prediction | Application | Dot products | — | 1 | 965 | Weighted inputs | `matvec` |
| Circuits I | Ohm law | Sensor voltage divider | Application | Ohm’s law | — | 1 | 965 | Weighted inputs | `divider` |
| Calculus I | Continuity | Domain and range of a radical | Foundation | Order and square roots | — | 1 | 780 | Boundaries and scale | `bounds` |
| Calculus II | Sequences and series | Geometric series remainder | Intermediate | Fractional powers | — | 2 | 1135 | Boundaries and scale | `geometric` |
| Linear Algebra | Vector spaces | Recover basis coordinates | Intermediate | Linear systems | — | 2 | 1135 | Decompose a system | `span` |
| Differential Equations | Systems | Separate coupled rates | Exam | Eigenvectors | — | 1 | 1290 | Decompose a system | `decouple` |
| Probability | Random variables | Expected net reward | Application | Equal likelihood | — | 1 | 945 | Decompose a system | `payout` |
| Statistics | Sampling | Known-noise confidence interval | Intermediate | Standard error | — | 1 | 1110 | Boundaries and scale | `interval` |
| Programming I | Control flow | Trace a conditional accumulator | Application | Integers and comparisons | — | 1 | 945 | Prefix invariants | `branch` |
| Data Structures | Stacks and queues | Undo a batch | Application | Last in first out | — | 1 | 945 | Prefix invariants | `stack` |
| Algorithms | Complexity | Prove a triangular loop count | Intermediate | Loop invariants | — | 1 | 1110 | Prefix invariants | `invariant` |
| Circuits I | Kirchhoff laws | Solve two coupled meshes | Exam | Linear elimination | — | 2 | 1300 | Decompose a system | `mesh` |
| Circuits I | Nodal analysis | Superpose ideal sources | Intermediate | Parallel resistance | — | 1 | 1110 | Decompose a system | `sources` |
| Circuits II | RLC circuits | Classify an RLC transient | Exam | Quadratic roots | — | 1 | 1275 | Decompose a system | `damping` |
| Circuits II | AC phasors | Resolve a sinusoidal current | Intermediate | Complex division | — | 1 | 1110 | Decompose a system | `phasor` |
| Signals and Systems | Signal properties | Transform a pulse | Application | Affine inequalities | — | 1 | 945 | Boundaries and scale | `warp` |
| Signals and Systems | Fourier transform | Transform a centered pulse | Intermediate | Sinusoidal integrals | — | 1 | 1110 | Boundaries and scale | `spectrum` |
| Discrete Mathematics | Logic | Count counterexamples | Application | Integer order | — | 1 | 945 | Witness and count | `implication` |
| Discrete Mathematics | Combinatorics | Indexed sums and products | Application | Integer operations | — | 1 | 945 | Witness and count | `blocks` |
| Calculus I | Applications of derivatives | Optimize a riverside enclosure | Exam | Quadratic functions | — | 2 | 1300 | Eliminate a constraint | `optimize` |
| Calculus II | Power series | Test a power series at both boundaries | Exam | Harmonic series | — | 1 | 1290 | Witness and count | `endpoints` |
| Calculus II | Polar and parametric curves | Spiral area | Intermediate | Radian measure | — | 1 | 1110 | Eliminate a constraint | `sector` |
| Linear Algebra | Orthogonality | Fit by orthogonal projection | Exam | Inner products | — | 1 | 1290 | Eliminate a constraint | `orthogonal` |
| Differential Equations | Exact equations | Recover an exact differential | Intermediate | Partial derivatives | — | 1 | 1110 | Eliminate a constraint | `potential` |
| Differential Equations | Series solutions | Build a recurrence from a differential equation | Intermediate | Power series | — | 2 | 1135 | Eliminate a constraint | `seriesode` |
| Probability | Joint distributions | Recover joint dependence | Intermediate | Conditional probability | — | 1 | 1125 | Identify the scale | `joint` |
| Statistics | Estimation | Interval with estimated noise | Intermediate | Sample variance | — | 1 | 1110 | Identify the scale | `student` |
| Programming I | Arrays | Separate alias and copy | Application | Integer parsing | — | 1 | 945 | Witness and count | `mutation` |
| Data Structures | Hash tables | Probe across deleted slots | Intermediate | Circular arrays | — | 1 | 1110 | Witness and count | `deleted` |
| Circuits II | AC power | Complex power from RMS phasors | Intermediate | Conjugation | — | 1 | 1110 | Identify the scale | `watts` |
| Circuits II | Two-port networks | Load a two-port network | Exam | Simultaneous equations | — | 1 | 1275 | Eliminate a constraint | `ports` |
| Control Systems | Root locus | Trace a root locus boundary | Exam | Quadratic discriminants | — | 1 | 1275 | Eliminate a constraint | `locus` |
| Control Systems | State space | Read a state model | Intermediate | Matrix products | — | 1 | 1110 | Eliminate a constraint | `state` |
| Control Systems | PID | One sampled PID update | Intermediate | Finite differences | — | 1 | 1110 | Identify the scale | `pid` |

## Phase 8 unranked capstones

The original totals above exclude the following eight structures. Each has 25 seeds and two routes. The full generated bank now contains 171 structures and 4,275 seeded prompts. Every generated variant has a question-only reference.

| Course | Unit | Challenge | Skill IDs | ID |
| --- | --- | --- | --- | --- |
| Calculus II | Improper integrals | Total dose from a decaying infusion | fractions, substitution, improper | summit-dose |
| Differential Equations | Linear first-order equations | Thermal response to a ramp | forcing, parts, modes | summit-ramp |
| Linear Algebra | Eigenvalues | Three rounds of coupled mixing | elimination, projection, basis | summit-mix |
| Signals and Systems | Fourier series | Power after a low-pass filter | harmonics, phase, impedance | summit-filter |
| Circuits I | RC circuits | Energy in a loaded RC sensor | node, loading, discharge | summit-charge |
| Electromagnetics | Electrostatics | Potential inside a graded sphere | flux, sphere, primitive | summit-field |
| Physics I: Mechanics | Momentum | Impact at a cliff edge | collision, trajectory, impact | summit-cart |
| Algorithms | Graph algorithms | Routing with a one-use discount | routing, knapsack, greedy | summit-network |

## Phase 9 review coverage

Phase 9 began independent printed-prompt verification. The current [version ledger](verification.json) covers every structure, including capstones. Each result has a separate hint review status. See [verification scope](VERIFY.md#phase-9).

## Phase 15 instructional coverage

Each lesson has a separate worked example and a [reference calculation](lesson-verification.json). A link means that the lesson teaches a relevant technique. It does not certify complete instruction for the entire unit. Instructor review is pending for every lesson.

| Course | Linked structures including capstones | Skills without lessons |
| --- | ---: | --- |
| Calculus I | 8 / 8 | — |
| Calculus II | 18 / 18 | — |
| Calculus III | 2 / 7 | triangle, divergence, work, circulation, polar |
| Linear Algebra | 10 / 10 | — |
| Differential Equations | 11 / 11 | — |
| Probability | 6 / 6 | — |
| Statistics | 6 / 6 | — |
| Discrete Mathematics | 3 / 5 | bipartite, recurrence |
| Numerical Methods | 2 / 3 | quadrature |
| Complex Analysis | 1 / 2 | residue |
| Optimization | 1 / 1 | — |
| Circuits I | 9 / 9 | — |
| Circuits II | 6 / 6 | — |
| Electronics I | 1 / 2 | saturation |
| Electronics II | 0 / 1 | inverter |
| Signals and Systems | 9 / 9 | — |
| Digital Logic | 1 / 3 | adder, counter |
| Control Systems | 7 / 7 | — |
| Power Systems | 0 / 2 | wye, per-unit |
| Communication Systems | 0 / 2 | sidebands, capacity |
| Electromagnetics | 5 / 5 | — |
| Physics I: Mechanics | 5 / 5 | — |
| Classical Mechanics | 0 / 1 | lagrange |
| Physics II: Electricity and Magnetism | 0 / 2 | stored, induction |
| Thermodynamics | 1 / 2 | entropy |
| Physics III: Waves and Optics | 1 / 2 | lens |
| Quantum Mechanics | 1 / 2 | wavefunction |
| Programming I | 7 / 7 | — |
| Data Structures | 9 / 9 | — |
| Algorithms | 9 / 9 | — |
| Computer Architecture | 3 / 3 | — |
| Machine Learning | 4 / 4 | — |
| Fluid Mechanics | 0 / 1 | bernoulli |
| Operating Systems | 1 / 1 | — |

| Lesson | Version | Practice links in order |
| --- | --- | --- |
| [Change the variable](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/substitution) | 1 | substitution, nested, logparts, odd-sine |
| [Move a derivative](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/parts) | 1 | parts, logparts, repeated, cyclic, improper |
| [Reduce a polynomial in stages](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/repeated) | 1 | repeated, parts |
| [When an integral returns](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/cyclic) | 1 | cyclic |
| [Split a rational expression](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/fractions) | 1 | fractions, division, reciprocal, cascade, zero, summit-dose |
| [Divide before decomposing](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/division) | 1 | division, fractions |
| [Choose a trigonometric identity](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/identity) | 1 | half-angle, odd-sine |
| [Combine substitution and parts](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/combined) | 1 | logparts, improper |
| [Test an infinite tail](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/tail) | 1 | tail, improper, summit-dose |
| [Separate equilibrium and transient](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/forcing) | 1 | forcing, modes, summit-ramp, discharge |
| [Separate variables safely](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/separation) | 1 | blowup, reciprocal |
| [Find the natural modes](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/modes) | 1 | oscillator, double-root |
| [Read a causal transform](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/laplace) | 1 | laplace, cascade |
| [See the directions that survive](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/eigen) | 1 | eigendirection, basis, summit-mix |
| [Find the closest point on a line](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/projection) | 1 | projection |
| [Account for every branch](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/node) | 1 | node, ohm, loading, summit-charge |
| [Follow a circuit transient](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/storage) | 1 | discharge, inductive, summit-charge |
| [Why different waves separate](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/harmonics) | 1 | harmonics, summit-filter |
| [Read a filter as a rotation](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/phase) | 1 | phase, summit-filter |
| [Choose a Gaussian surface](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/flux) | 1 | flux, sphere, summit-field |
| [Separate impact from motion](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/momentum) | 1 | collision, impact, summit-cart, trajectory |
| [Keep the cheapest valid path](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/routing) | 1 | routing, summit-network |
| [Choose a sufficient state](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/knapsack) | 1 | knapsack, greedy, summit-network |
| [Match a function near a point](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/taylor) | 1 | taylor |
| [Choose a branch for a radical](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/radical) | 1 | trig-sub |
| [Eliminate without losing solutions](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/elimination) | 1 | elimination |
| [Measure oriented area](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/area) | 1 | area |
| [Find the greatest stretch](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/singular) | 1 | singular |
| [Slide one signal past another](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/overlap) | 1 | overlap, shift |
| [Recognize indistinguishable samples](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/alias) | 1 | alias |
| [Connect wave speed and wavelength](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/propagation) | 1 | propagation |
| [Turn circulation into surface flux](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/stokes) | 1 | stokes |
| [Measure rotational leverage](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/torque) | 1 | torque |
| [Count the disorder](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/inversions) | 1 | inversions |
| [Prove a running total](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/prefix) | 1 | prefix |
| [Track the oldest waiting item](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/fifo) | 1 | fifo |
| [Count levels in a perfect tree](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/tree) | 1 | tree |
| [Follow a circular probe sequence](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/probing) | 1 | probing |
| [Pay for future stack removals](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/amortized) | 1 | amortized |
| [Store values and split integers](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/remainder) | 1 | remainder |
| [Count visits to a loop](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/stride) | 1 | stride |
| [Separate a call from its result](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/functions) | 1 | scope, recursive |
| [Locate an array element in memory](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/indexing) | 1 | indexing |
| [Unwind a call stack](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/recursive) | 1 | recursive |
| [Halve a sorted search space](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/search) | 1 | binary-locate, stride |
| [Test a local choice](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/greedy) | 1 | greedy |
| [Read a signed bit pattern](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/signed) | 1 | signed |
| [Overlap work across stages](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/pipeline) | 1 | pipeline |
| [Map an address to a cache line](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/cache) | 1 | cache |
| [Share a processor fairly](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/schedule) | 1 | round-robin, fifo |
| [Turn odds into a score](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/logit) | 1 | logit |
| [Pass a sensitivity backward](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/backprop) | 1 | backprop |
| [Balance missed cases and false alarms](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/fscore) | 1 | fscore |
| [Recover factors from roots](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/factor) | 1 | fractions |
| [Keep an equation balanced](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/balance) | 1 | elimination |
| [Measure a local rate](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/chain) | 1 | chain, tangent |
| [Accumulate area in strips](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/rectangles) | 1 | rectangles, primitive |
| [Count independent successes](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/binomial) | 1 | binomial |
| [Choose a downhill step](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/gradient) | 1 | gradient |
| [Rotate and divide complex numbers](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/conjugate) | 1 | conjugate, phase |
| [Read a two-state measurement](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/expectation) | 1 | expectation |
| [Locate bright optical fringes](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/interference) | 1 | interference |
| [Functions, slopes and intercepts](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/affine) | 1 | interpolation |
| [Vectors as weighted sums](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/dot) | 1 | dot |
| [Matrix transformations and predictions](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/matvec) | 1 | matvec |
| [Estimate spread from a sample](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/variance) | 1 | variance |
| [Fit a line to noisy measurements](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/fit) | 1 | fit |
| [Differentiate a prediction error](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/loss) | 1 | loss |
| [Decide with Boolean expressions](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/gates) | 1 | gates |
| [Rewire a linked list](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/list) | 1 | splice-list |
| [Restore a heap after insertion](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/heap) | 1 | sift |
| [Choose a graph representation](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/edges) | 1 | edges |
| [Explore a graph in waves](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/breadth) | 1 | breadth |
| [Design a voltage divider](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/divider) | 1 | divider |
| [Invert exponential growth](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/logs) | 1 | nested |
| [Measure change along a direction](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/directional) | 1 | directional |
| [Approximate a zero with a tangent](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/newton) | 1 | newton |
| [Model a restoring force](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/oscillator) | 1 | oscillator |
| [Test a conducting diode model](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/diode) | 1 | diode |
| [Close a feedback loop](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/feedback) | 1 | closed-loop |
| [Bound heat engine output](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/carnot) | 1 | carnot |
| [Read a formula as a rule with boundaries](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/bounds) | 1 | bounds |
| [Approach a missing point](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/limit) | 1 | removable |
| [Join two rules continuously](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/join) | 1 | splice |
| [Turn a derivative into a local prediction](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/tangent) | 1 | tangent |
| [Reverse a rate to recover a total](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/primitive) | 1 | primitive |
| [Distinguish a sequence from its sum](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/geometric) | 1 | geometric |
| [Change coordinates in a basis](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/span) | 1 | span |
| [Separate coupled differential equations](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/decouple) | 1 | decouple |
| [Update a sample space after a draw](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/draws) | 1 | draws |
| [Map outcomes to expected value](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/payout) | 1 | payout |
| [Measure sampling uncertainty](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/interval) | 1 | interval |
| [Compare a sample mean to a claim](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/testmean) | 1 | z-score |
| [Trace decisions without losing state](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/branch) | 1 | branch |
| [Undo changes with a stack](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/stack) | 1 | stack |
| [Prove correctness while counting operations](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/invariant) | 1 | invariant, prefix |
| [Combine series and parallel resistors](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/ohm) | 1 | ohm, divider |
| [Track voltage around coupled loops](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/mesh) | 1 | mesh |
| [Superpose linear circuit responses](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/sources) | 1 | sources |
| [Replace a network at its terminals](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/equivalent) | 1 | loading |
| [Follow an inductor after switching](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/inductor) | 1 | inductive |
| [Represent sinusoidal quantities by complex numbers](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/phasor) | 1 | phasor, impedance |
| [Classify a second-order transient](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/damping) | 1 | damping, resonance |
| [Shift, stretch and reverse a signal](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/warp) | 1 | warp |
| [Read the spectrum of a pulse](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/spectrum) | 1 | spectrum |
| [Read poles as transient modes](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/cascade) | 1 | cascade |
| [Test cubic feedback stability](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/stability) | 1 | routh |
| [Read fractions and scale a quantity](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/ratios) | 1 | divider |
| [Count factors and undo powers](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/powers) | 1 | geometric |
| [Turn a triangle into a rotating vector](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/circle) | 1 | impedance |
| [Read indices, sums and products](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/notation) | 1 | blocks |
| [Read membership, unions and intersections](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/sets) | 1 | union |
| [Read quantifiers and justify implications](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/logic) | 1 | implication |
| [Manipulate inequalities without losing solutions](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/order) | 1 | implication (related only) |
| [Reverse a function on a chosen branch](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/inverse) | 1 | bounds (related only) |
| [Choose an inverse trigonometric branch](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/arc) | 1 | trig-sub (related only) |
| [Distinguish one-sided infinite limits](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/infinity) | 1 | removable (related only) |
| [Differentiate a constraint](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/implicit) | 1 | chain (related only) |
| [Optimize a constrained design](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/optimum) | 1 | optimize |
| [Choose a series comparison](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/comparison) | 1 | tail (related only) |
| [Distinguish ratio and root tests](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/ratioTest) | 1 | endpoints (related only) |
| [Check absolute and conditional convergence](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/endpoints) | 1 | endpoints |
| [Certify a Taylor approximation](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/remainderBound) | 1 | taylor (related only) |
| [Sweep a polar curve and trace a parameter](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/sector) | 1 | sector |
| [Diagnose a deficient linear system](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/rank) | 1 | elimination (related only) |
| [Construct an orthonormal basis for fitting](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/orthogonal) | 1 | orthogonal |
| [Interpret singular values as stretches](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/svd) | 1 | singular |
| [Recover a potential from an exact equation](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/potential) | 1 | potential |
| [Recognize a resonant forcing term](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/resonant) | 1 | oscillator (related only) |
| [Evolve a system with too few eigenvectors](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/defective) | 1 | decouple (related only) |
| [Construct a solution coefficient by coefficient](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/seriesode) | 1 | seriesode |
| [Decide whether order matters](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/counting) | 1 | ordered |
| [Count trials through the first success](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/waiting) | 1 | waiting |
| [Read dependence from a joint table](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/joint) | 1 | joint |
| [Estimate an unknown noise scale](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/student) | 1 | student |
| [Plan power and control false alarms](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/powerTest) | 1 | z-score (related only) |
| [Update a probability with evidence](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/posterior) | 1 | posterior |
| [Parse values and track shared objects](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/mutation) | 1 | mutation |
| [Maintain a linked queue invariant](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/queue) | 1 | fifo (related only) |
| [Delete without breaking probe chains](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/deleted) | 1 | deleted |
| [Separate worst case from average cost](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/average) | 1 | binary-locate (related only) |
| [Test a network with a dependent source](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/dependent) | 1 | loading (related only) |
| [Switch a loaded divider with stored charge](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/initial) | 1 | discharge (related only) |
| [Distinguish real, reactive and apparent power](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/watts) | 1 | watts |
| [Terminate a two-port network](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/ports) | 1 | ports |
| [Estimate resonant bandwidth](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/bandwidth) | 1 | resonance (related only) |
| [Convolve a ramp with a moving window](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/piecewise) | 1 | shift (related only) |
| [Invert a transform with its convergence region](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/roc) | 1 | cascade (related only) |
| [Reconstruct a bandlimited waveform](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/reconstruct) | 1 | alias (related only) |
| [Follow poles as gain changes](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/locus) | 1 | locus |
| [Read Bode gain and phase margins](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/margin) | 1 | gain (related only) |
| [Build a state-space model](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/state) | 1 | state |
| [Update a sampled feedback controller](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/pid) | 1 | pid |
| [Track signs through zeros and poles](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/signs) | 1 | implication (related only) |
| [Select a convergence argument](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/mixedTests) | 1 | endpoints (related only) |
| [Distinguish redundancy from contradiction](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/consistent) | 1 | elimination (related only) |
| [Recover a missing independent mode](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/jordanChain) | 1 | decouple (related only) |
| [Carry state across a switching time](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/switchDrive) | 1 | forcing (related only) |
| [Normalize a conditional density](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/sliceLaw) | 1 | joint (related only) |
| [Find the independent sampling unit](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/designAudit) | 1 | student (related only) |
| [Prove a recursive call stops](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/descent) | 1 | recursive (related only) |
| [Predict a breadth-first queue](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/discovery) | 1 | breadth (related only) |
| [Split a moving convolution window](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/movingBounds) | 1 | shift (related only) |
| [Invert with a specified region of convergence](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/twoSided) | 1 | cascade (related only) |
| [Check controllability before feedback design](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/reachable) | 1 | state (related only) |

All lessons have a separate integer check. Interactive labs are listed by unit below. Selected fixed exercise types also link to lessons through the mapping in src/ui/concepts.js. Fixed-only units have no guaranteed instructional coverage.

## Independent reasoning opportunities

165 lessons have immediate checks. 84 include an alternate form. 12 also reserve a fresh question for later. The final group uses fixed prompts and related exercises. These additions cannot qualify an entire unit as comprehensive.

| Skill | Plans | Existing tactic families |
| --- | ---: | --- |
| logparts | 2 | Substitution, Intermediate transformations, Product rule and its inverse, Support and integration bounds |
| division | 1 | Intermediate transformations, Decomposition |
| sphere | 2 | Symmetry, Coordinate transformations |
| invariant | 1 | Prefix invariants |
| seriesode | 2 | Eliminate a constraint |
| optimize | 2 | Eliminate a constraint |
| mesh | 2 | Decompose a system |
| span | 2 | Decompose a system |
| forcing | 2 | Intermediate transformations, Product rule and its inverse |

| Another perspective | Rule slides | Solution reviews |
| --- | --- | --- |
| Area or a square of equal cost | optimum | optimize |
| Slope or accumulated change | tangent, primitive | chain, primitive, substitution, logparts |
| Waveform or frequency components | harmonics, phasor | harmonics, phasor |
| Cartesian grid or radial shells | circle, sector | polar, sector |
| One component or the full vector | dot, projection | dot, projection |
| Rows or simultaneous constraints | elimination, matvec | elimination, matvec, mesh |
| Call stack or loop | recursive, invariant | recursive, invariant |
| Capacitor or equilibrium error | forcing, storage | forcing, discharge |
| Coordinates or length | span, orthogonal | span, orthogonal |

| Additional context | Design | Related lesson |
| --- | --- | --- |
| Rinse a mixing tank | Cross-disciplinary | substitution |
| Read a filter transient | Cross-disciplinary | fractions |
| Follow two mixing chambers | Cross-disciplinary | eigen |
| Buy screen space | Near | optimum |
| Synchronize two buffers | Cross-disciplinary | momentum |
| Cancel a signal bias | Near | identity |
| Audit a distributed ledger | Cross-disciplinary | invariant |
| Flatten a circular sensor | Near | sector |

The original five transfer tasks remain available. The eight new tasks require an entered result and offer a written explanation. Distance is an author judgment. Unfamiliarity is self-reported.

## Phase 15 question-only verification

**printed prompt + reference grid** (171) — removable, splice, chain, tangent, primitive, rectangles, substitution, parts, repeated, cyclic, fractions, division, half-angle, trig-sub, tail, nested, taylor, dot, directional, triangle, divergence, work, circulation, elimination, area, eigendirection, projection, singular, blowup, forcing, oscillator, laplace, ordered, draws, waiting, binomial, variance, z-score, posterior, union, bipartite, recurrence, newton, interpolation, quadrature, conjugate, residue, gradient, polar, ohm, node, loading, discharge, inductive, impedance, resonance, diode, saturation, inverter, overlap, harmonics, alias, adder, counter, closed-loop, routh, gain, wye, per-unit, sidebands, capacity, flux, propagation, trajectory, collision, torque, lagrange, stored, induction, carnot, entropy, interference, lens, wavefunction, expectation, zero, remainder, stride, indexing, recursive, fifo, tree, probing, inversions, knapsack, routing, signed, pipeline, cache, logit, backprop, fscore, bernoulli, logparts, odd-sine, improper, reciprocal, double-root, modes, cascade, phase, shift, sphere, impact, prefix, basis, stokes, greedy, amortized, scope, round-robin, splice-list, sift, edges, breadth, binary-locate, gates, fit, loss, matvec, divider, bounds, geometric, span, decouple, payout, interval, branch, stack, invariant, mesh, sources, damping, phasor, warp, spectrum, implication, blocks, optimize, endpoints, sector, orthogonal, potential, seriesode, joint, student, mutation, deleted, watts, ports, locus, state, pid, summit-dose, summit-ramp, summit-mix, summit-filter, summit-charge, summit-field, summit-cart, summit-network.

## Phase 15 audit by discipline and unit

16 disciplines share 125 courses and 527 units. 106 units link to lessons with guided examples, 75 to a lesson lab, 145 to at least one fixed or generated exercise and 129 to independent generated practice. 382 have no bank exercises. 147 generated structures have concept links. A unit may link to more than one technique.

Each course counts once per discipline even when several specializations share it. Totals overlap across disciplines. Blank coverage is represented by zero or a dash. Human pedagogical review is pending throughout.

| Discipline | Courses | Mapped units | Learn + example | Lab | Practice | Independent |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mathematics | 21 | 111 | 58 | 41 | 73 | 68 |
| Physics | 21 | 113 | 50 | 33 | 66 | 61 |
| Computer Science | 29 | 144 | 72 | 52 | 84 | 81 |
| Electrical Engineering | 38 | 193 | 79 | 54 | 101 | 95 |
| Mechanical Engineering | 23 | 121 | 51 | 34 | 68 | 60 |
| Civil Engineering | 24 | 118 | 44 | 31 | 59 | 52 |
| Chemical Engineering | 19 | 96 | 44 | 31 | 55 | 51 |
| Aerospace Engineering | 19 | 97 | 50 | 34 | 64 | 58 |
| Biomedical Engineering | 18 | 97 | 57 | 43 | 68 | 64 |
| Computer Engineering | 18 | 98 | 50 | 33 | 64 | 60 |
| Industrial Engineering | 18 | 93 | 50 | 35 | 61 | 57 |
| Materials Engineering | 15 | 79 | 44 | 31 | 54 | 51 |
| Environmental Engineering | 17 | 90 | 45 | 31 | 57 | 53 |
| Nuclear Engineering | 15 | 80 | 45 | 31 | 58 | 53 |
| Petroleum & Mining Engineering | 15 | 80 | 44 | 31 | 56 | 52 |
| Agricultural Engineering | 15 | 81 | 44 | 31 | 57 | 52 |
- Comprehensive · 37
- Partial · 108
- Mapped · 382

### Foundational courses

Introductory algebra and trigonometry have no separate survey IDs in the map. Study balance, ratios, powers, affine functions, domains, logs, the unit circle, identities and complex numbers via the linked paths. Practice uses the original course IDs. The optional Mathematical foundations path adds notation, logic, inequalities and inverse branches. The new rational sign chart lesson includes a pole, repeated zero and three checks. Higher-degree factorization needs more independent work. The 33 marked related-practice links give supporting work only. They cannot qualify a lesson as direct coverage.

| Course | Comprehensive | Partial | Map only | Scope of selected objectives | Remaining academic gaps |
| --- | ---: | ---: | ---: | --- | --- |
| Discrete Mathematics | 0 | 5 | 1 | Sets, indexed products, implication and two proofs of parity | Develop quantifier negation practice and proofs with nested induction. |
| Calculus I | 5 | 0 | 0 | Rational sign charts, one-sided divergence, implicit slopes and constrained area | Add graded interval notation, vertical tangencies and competing extrema. |
| Calculus II | 3 | 5 | 0 | Mixed convergence arguments, ratio and root tests, endpoints, Taylor estimates, polar area and combined integration | Add free selection and justification for unfamiliar series, parametric length and rigorous remainder comparisons. |
| Linear Algebra | 2 | 4 | 0 | Inconsistency, rank loss, span, Gram–Schmidt, fitting and singular values | Develop generated augmented-matrix tasks, rank thresholds and noisy least squares. |
| Differential Equations | 1 | 6 | 0 | Potentials, resonance, Jordan chains, switched forcing, series and transform methods | Add independently graded generalized eigenvectors, multi-switch models and interval analysis. |
| Probability | 4 | 2 | 0 | Counting, waiting, joint laws and conditional density slices | Add nonrectangular piecewise supports, conditioning on partitions and continuous covariance. |
| Statistics | 3 | 2 | 0 | Sampling, paired and clustered designs, estimated variance, power, posterior updating and multiplicity | Add nonnormal alternatives, unequal variances, posterior intervals and study design. |
| Programming I | 2 | 3 | 0 | Conversion, scope, aliasing, mutation and recursion descent proofs | Practice nested scopes, malformed inputs and branching recurrences. |
| Data Structures | 4 | 2 | 0 | Queue links, tree invariants, deletion and probe chains | Add empty queue repairs, rebalancing and resizing with collisions. |
| Algorithms | 2 | 4 | 0 | FIFO tie breaking, shortest paths, greedy choice, recurrences and cost models | Add graded exchange arguments, generated discovery orders and adversarial inputs. |
| Circuits I | 4 | 2 | 0 | Dependent sources, loaded dividers and stored energy | Add independent source constraints and switched networks with multiple storage elements. |
| Circuits II | 3 | 2 | 0 | Complex power, port signs and bandwidth | Add measured resonance fits, matching and nonideal loads. |
| Signals and Systems | 2 | 5 | 0 | Moving convolution windows, two-sided inversion, support and reconstruction | Add independently graded moving boundaries, repeated poles and filter design. |
| Control Systems | 2 | 4 | 0 | Pole motion, margins, controllability, state models and sampled PID | Add gain crossover ambiguity, observability and saturation studies. |

### Components still needed

These gaps are for the named catalog unit, even if a related practice link appears elsewhere. Every row also needs human review. A missing lab refers to a primary lesson. The list of uncovered structures includes secondary practice links without a direct unit lesson.

| Course | Unit | Missing instructional components |
| --- | --- | --- |
| Discrete Mathematics | Logic | lab for logic · checked application |
| Discrete Mathematics | Sets | lab for sets · checked application |
| Discrete Mathematics | Proofs | direct lesson and example · generated practice and delayed retry · checked application |
| Discrete Mathematics | Combinatorics | checked application |
| Discrete Mathematics | Graphs | direct lesson and example · direct instruction for bipartite · checked application |
| Discrete Mathematics | Recurrences | direct lesson and example · direct instruction for recurrence · checked application |
| Calculus II | Substitution | lab for logs |
| Calculus II | Integration by parts | lab for repeated · lab for cyclic · lab for combined |
| Calculus II | Partial fractions | checked application |
| Calculus II | Trigonometric integrals | lab for radical · checked application |
| Calculus II | Polar and parametric curves | checked application |
| Linear Algebra | Linear systems | lab for elimination · lab for balance · checked application |
| Linear Algebra | Vector spaces | lab for span · checked application |
| Linear Algebra | Orthogonality | checked application |
| Linear Algebra | SVD | lab for svd · checked application |
| Differential Equations | Separable equations | checked application |
| Differential Equations | Linear first-order equations | checked application |
| Differential Equations | Exact equations | lab for potential · checked application |
| Differential Equations | Second-order equations | lab for oscillator · checked application |
| Differential Equations | Laplace transforms | checked application |
| Differential Equations | Series solutions | lab for seriesode · checked application |
| Probability | Counting | lab for counting · checked application |
| Probability | Expectation | lab for waiting · checked application |
| Statistics | Estimation | lab for variance · lab for student · checked application |
| Statistics | Bayesian inference | lab for posterior · checked application |
| Programming I | Variables | checked application |
| Programming I | Functions | checked application |
| Programming I | Recursion | checked application |
| Data Structures | Stacks and queues | lab for amortized |
| Data Structures | Trees | lab for tree · checked application |
| Algorithms | Searching | checked application |
| Algorithms | Dynamic programming | checked application |
| Algorithms | Greedy algorithms | lab for greedy · checked application |
| Algorithms | Graph algorithms | lab for routing |
| Circuits I | Ohm law | lab for divider · lab for ratios |
| Circuits I | Nodal analysis | checked application |
| Circuits II | Impedance | checked application |
| Circuits II | Two-port networks | lab for ports · checked application |
| Signals and Systems | Signal properties | lab for warp · checked application |
| Signals and Systems | Convolution | lab for overlap · checked application |
| Signals and Systems | Laplace transform | checked application |
| Signals and Systems | Frequency response | checked application |
| Signals and Systems | Sampling | checked application |
| Control Systems | Transfer functions | direct instruction for zero · lab for feedback · checked application |
| Control Systems | Stability | lab for stability · checked application |
| Control Systems | Bode plots | direct lesson and example · direct instruction for gain · checked application |
| Control Systems | State space | lab for state · checked application |

### All units

Mapped means curriculum only. Partial includes isolated exercises, related lessons and incomplete sequences. Comprehensive describes **content for the named objectives only**. It requires direct lessons with prerequisites, theory and conditions, an equation or definition, a worked example, a lab and a checked probe. Every generated structure in that unit must link to direct instruction and pass printed-question verification. At least one guided bank route and a project that exercises the objective must exist. Human approval is a separate gate. No unit has received it.

Read the seven flags left to right as introduction, formal explanation with conditions, equation or definition, worked example, guided bank, independent bank and delayed independent retry eligibility. A dot means no qualifying evidence. The first four flags require direct primary-skill links. A related reading can still appear in Lessons. Prior lists suggested lesson IDs or entry knowledge, falling back to generator requirements when no direct lesson is available. Advanced names a checked project objective, excluding suggested readings. Guided and independent variants share generators. A later seed may repeat a prompt. Math reports independently solved generated structures over total generated structures. Fixed and worked examples use separate checks. A lab is a lesson link, possibly shared. Model denotes an exercise graphic.

| Course | Mapped unit | Support | Lessons + examples | Prior | Seven flags | Advanced | Fixed | Independent | Visuals | Math | Pedagogy |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- | --- |
| Calculus I | Limits | Comprehensive | limit, infinity | factor, bounds | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | meter | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Calculus I | Continuity | Comprehensive | bounds, join, inverse | affine, limit, balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | meter | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Calculus I | Derivatives | Comprehensive | chain, implicit | limit, affine | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | meter | 4 | 1 | 1 lab(s) | 1/1 | Pending |
| Calculus I | Applications of derivatives | Comprehensive | chain, tangent, optimum | limit, chain, order, tangent | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | meter, garden | 4 | 2 | 3 lab(s) | 2/2 | Pending |
| Calculus I | Integration fundamentals | Comprehensive | rectangles, primitive | Arithmetic series, rectangles, chain | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | meter, meter | 0 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Calculus II | Substitution | Partial | substitution, logs | chain, affine, powers | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | washout | 6 | 2 | 1 lab(s) | 2/2 | Pending |
| Calculus II | Integration by parts | Partial | substitution, parts, repeated, cyclic, combined | chain, rectangles, parts, balance, substitution | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | washout | 13 | 4 | 2 lab(s), Model | 4/4 | Pending |
| Calculus II | Partial fractions | Partial | fractions, division, factor | factor, balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 7 | 2 | 3 lab(s) | 2/2 | Pending |
| Calculus II | Trigonometric integrals | Partial | substitution, identity, radical, arc | circle, identity, substitution | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 3 | 2 lab(s) | 3/3 | Pending |
| Calculus II | Improper integrals | Comprehensive | parts, fractions, combined, tail, comparison | parts | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | washout | 0 | 3 | 3 lab(s) | 3/3 | Pending |
| Calculus II | Sequences and series | Comprehensive | geometric, powers | balance, logs, ratios | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | echo | 0 | 1 | 2 lab(s) | 1/1 | Pending |
| Calculus II | Power series | Comprehensive | taylor, ratioTest, endpoints, remainderBound, mixedTests | geometric, chain, ratioTest, comparison | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | boundary | 1 | 2 | 3 lab(s), Model | 2/2 | Pending |
| Calculus II | Polar and parametric curves | Partial | sector | circle, primitive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Calculus III | Vectors | Partial | dot | affine | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Calculus III | Partial derivatives | Partial | directional | chain, dot | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 4 | 1 | — | 1/1 | Pending |
| Calculus III | Multiple integrals | Partial | — | Iterated integration, Change of variables | · · · · ✓ ✓ ✓ | — | 0 | 2 | Model | 2/2 | Pending |
| Calculus III | Vector fields | Partial | — | Partial derivatives | · · · · ✓ ✓ ✓ | — | 0 | 1 | Model | 1/1 | Pending |
| Calculus III | Line integrals | Partial | — | Chain rule | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Calculus III | Surface integrals | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Calculus III | Integral theorems | Partial | — | Partial derivatives | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Linear Algebra | Linear systems | Partial | elimination, balance, rank, consistent | balance, Linear equations | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Linear Algebra | Matrices | Comprehensive | area, matvec | Determinants, dot | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | thermal | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Linear Algebra | Vector spaces | Partial | span | matvec, elimination | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Linear Algebra | Eigenvalues | Comprehensive | eigen | elimination, matvec | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | thermal | 6 | 3 | 1 lab(s), Model | 3/3 | Pending |
| Linear Algebra | Orthogonality | Partial | projection, orthogonal | dot, projection, span, rank | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Linear Algebra | SVD | Partial | singular, svd | projection, orthogonal, eigen | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Differential Equations | Separable equations | Partial | fractions, separation | substitution | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 6 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Differential Equations | Linear first-order equations | Partial | forcing, switchDrive | balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 6 | 3 | 1 lab(s), Model | 3/3 | Pending |
| Differential Equations | Exact equations | Partial | potential | directional, primitive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Differential Equations | Second-order equations | Partial | modes, oscillator, resonant | factor, chain, identity | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 2 | 2 lab(s) | 2/2 | Pending |
| Differential Equations | Laplace transforms | Partial | laplace | fractions, forcing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Differential Equations | Systems | Comprehensive | decouple, defective, jordanChain | span, eigen, forcing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | thermal | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Differential Equations | Series solutions | Partial | seriesode | taylor, notation | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Probability | Counting | Partial | counting | notation, sets | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Probability | Conditional probability | Comprehensive | draws | ratios | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | inspect | 6 | 1 | 1 lab(s) | 1/1 | Pending |
| Probability | Random variables | Comprehensive | payout | draws | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | inspect | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Probability | Expectation | Partial | waiting | geometric, payout | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 4 | 1 | — | 1/1 | Pending |
| Probability | Distributions | Comprehensive | binomial | draws | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | inspect | 0 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Probability | Joint distributions | Comprehensive | joint, sliceLaw | draws, payout, variance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | survey | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Statistics | Sampling | Comprehensive | interval | variance, payout | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | audit | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Statistics | Estimation | Partial | variance, student, designAudit | binomial, interval, variance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 2 | — | 2/2 | Pending |
| Statistics | Hypothesis testing | Comprehensive | testmean, powerTest | interval | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | audit | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Statistics | Regression | Comprehensive | fit | affine, variance, matvec | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | calibrate | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Statistics | Bayesian inference | Partial | posterior | binomial, payout | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Discrete Mathematics | Logic | Partial | logic, order, signs | sets | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Discrete Mathematics | Sets | Partial | sets | notation | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Discrete Mathematics | Proofs | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Discrete Mathematics | Combinatorics | Partial | notation | balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Discrete Mathematics | Graphs | Partial | — | Counting | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Discrete Mathematics | Recurrences | Partial | — | Geometric series | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Numerical Methods | Root finding | Partial | newton | chain | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Numerical Methods | Interpolation | Partial | affine | balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Numerical Methods | Numerical integration | Partial | — | Polynomials | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Numerical Methods | Linear systems | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Numerical Methods | ODE solvers | Partial | — | — | · · · · · · · | — | 1 | 0 | Model | Fixed | Pending |
| Numerical Methods | Error analysis | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Real Analysis | Sequences | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Real Analysis | Continuity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Real Analysis | Differentiation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Real Analysis | Integration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Real Analysis | Uniform convergence | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Abstract Algebra | Groups | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Abstract Algebra | Rings | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Abstract Algebra | Fields | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Abstract Algebra | Homomorphisms | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Complex Analysis | Complex arithmetic | Partial | conjugate | Complex arithmetic | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Complex Analysis | Analytic functions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Complex Analysis | Contour integration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Complex Analysis | Residues | Partial | — | Contour integration | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Topology | Metric spaces | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Topology | Open sets | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Topology | Compactness | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Topology | Connectedness | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Number Theory | Divisibility | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Number Theory | Congruences | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Number Theory | Primes | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Number Theory | Diophantine equations | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Optimization | Convexity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Optimization | Linear programming | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Optimization | Gradient methods | Partial | gradient | chain | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Optimization | Constrained optimization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| PDEs | Classification | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| PDEs | Heat equation | Partial | — | — | · · · · · · · | — | 1 | 0 | Model | Fixed | Pending |
| PDEs | Wave equation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| PDEs | Laplace equation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| PDEs | Boundary conditions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Programming I | Variables | Partial | remainder | Integer division | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Programming I | Control flow | Comprehensive | stride, search, branch | remainder, gates, stride | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | queuecheck, queuecheck | 0 | 2 | 3 lab(s) | 2/2 | Pending |
| Programming I | Functions | Partial | functions | branch | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Programming I | Arrays | Comprehensive | indexing, mutation | stride, indexing, functions | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | registry | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Programming I | Recursion | Partial | functions, recursive, descent | functions | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 1 | 2 lab(s) | 1/1 | Pending |
| Programming II | Classes | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Programming II | Interfaces | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Programming II | Exceptions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Programming II | Testing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Data Structures | Lists | Comprehensive | list | indexing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | dispatch | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Data Structures | Stacks and queues | Partial | fifo, amortized, schedule, stack, queue | indexing, fifo, list | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | queuecheck | 4 | 3 | 3 lab(s) | 3/3 | Pending |
| Data Structures | Trees | Partial | tree | recursive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Data Structures | Hash tables | Comprehensive | probing, deleted | remainder, indexing, probing, invariant | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | registry | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Data Structures | Heaps | Comprehensive | heap | tree, indexing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | dispatch | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Data Structures | Graphs | Comprehensive | edges | list | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | dispatch | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Searching | Partial | search, average | indexing, stride | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 6 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Algorithms | Sorting | Comprehensive | inversions | indexing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | sort | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Complexity | Comprehensive | prefix, amortized, invariant | stride, branch | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | queuecheck | 1 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Algorithms | Dynamic programming | Partial | knapsack | recursive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Greedy algorithms | Partial | knapsack, greedy | stride | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Graph algorithms | Partial | routing, knapsack, breadth, discovery | fifo, edges | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | dispatch | 0 | 3 | 2 lab(s) | 3/3 | Pending |
| Computer Architecture | Binary arithmetic | Partial | signed | remainder | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 4 | 1 | — | 1/1 | Pending |
| Computer Architecture | Instruction sets | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Architecture | Pipelines | Partial | pipeline | stride | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Computer Architecture | Caches | Partial | cache | indexing, remainder | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Computer Architecture | Memory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operating Systems | Processes | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operating Systems | Scheduling | Partial | schedule | fifo | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Operating Systems | Concurrency | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operating Systems | Virtual memory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operating Systems | File systems | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Networks | Layering | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Networks | Routing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Networks | Transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Networks | Congestion | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Databases | Relational algebra | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Databases | SQL | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Databases | Normalization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Databases | Transactions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Theory of Computation | Automata | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Theory of Computation | Regular languages | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Theory of Computation | Context-free languages | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Theory of Computation | Computability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Software Engineering | Requirements | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Software Engineering | Design patterns | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Software Engineering | Testing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Software Engineering | Version control | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Machine Learning | Linear models | Partial | loss | fit, chain | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Machine Learning | Classification | Partial | logit | binomial | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Machine Learning | Neural networks | Partial | backprop | chain, gradient | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Machine Learning | Evaluation | Partial | fscore | binomial | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Artificial Intelligence | Search | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Planning | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Inference | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Reinforcement learning | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Cybersecurity | Cryptography | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Cybersecurity | Authentication | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Cybersecurity | Threat modeling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Cybersecurity | Secure systems | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Graphics | Transforms | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Graphics | Projection | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Graphics | Rasterization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Graphics | Lighting | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics I: Mechanics | Kinematics | Partial | momentum | Kinematics | · · · · ✓ ✓ ✓ | — | 0 | 1 | Model | 1/1 | Pending |
| Physics I: Mechanics | Newton laws | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics I: Mechanics | Work and energy | Partial | — | — | · · · · · · · | — | 6 | 0 | Model | Fixed | Pending |
| Physics I: Mechanics | Momentum | Partial | momentum | Momentum | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 3 | Model | 3/3 | Pending |
| Physics I: Mechanics | Rotation | Partial | torque | Cross products | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Physics I: Mechanics | Oscillations | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Electric fields | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Gauss law | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Physics II: Electricity and Magnetism | Potential | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Capacitance | Partial | — | Capacitors | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Physics II: Electricity and Magnetism | Magnetic fields | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Induction | Partial | — | Magnetic flux | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Physics III: Waves and Optics | Wave equation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics III: Waves and Optics | Interference | Partial | interference | phase | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Physics III: Waves and Optics | Diffraction | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Physics III: Waves and Optics | Geometric optics | Partial | — | Reciprocals | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Physics III: Waves and Optics | Polarization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Modern Physics | Relativity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Modern Physics | Photons | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Modern Physics | Matter waves | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Modern Physics | Atomic structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Classical Mechanics | Lagrangian mechanics | Partial | — | Partial derivatives | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Classical Mechanics | Hamiltonian mechanics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Classical Mechanics | Central forces | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Classical Mechanics | Normal modes | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Wavefunctions | Partial | — | Normalization | · · · · ✓ ✓ ✓ | — | 1 | 1 | Model | 1/1 | Pending |
| Quantum Mechanics | Operators | Partial | expectation | conjugate, projection | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Quantum Mechanics | Schrodinger equation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Angular momentum | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Perturbation theory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Thermodynamics | State variables | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Thermodynamics | First law | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Thermodynamics | Second law | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Thermodynamics | Cycles | Partial | carnot | balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Thermodynamics | Entropy | Partial | — | Logarithms | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Statistical Mechanics | Microstates | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Ensembles | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Partition functions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Quantum statistics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Solid State Physics | Crystal structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Solid State Physics | Band theory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Solid State Physics | Phonons | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Solid State Physics | Semiconductors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electromagnetics | Coordinate systems | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electromagnetics | Vector calculus | Partial | stokes | Cross products | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Electromagnetics | Electrostatics | Partial | flux | Gauss law | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 3 | Model | 3/3 | Pending |
| Electromagnetics | Magnetostatics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electromagnetics | Maxwell equations | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electromagnetics | Plane waves | Partial | propagation | Wave speed | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Electromagnetics | Transmission lines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Circuits I | Ohm law | Partial | node, divider, ohm, ratios | ohm, ratios, balance | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | loadline | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Circuits I | Kirchhoff laws | Comprehensive | mesh | ohm, elimination | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | loadline | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Circuits I | Nodal analysis | Partial | node, sources | ohm, elimination, node | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 4 | 2 | 2 lab(s) | 2/2 | Pending |
| Circuits I | Thevenin and Norton | Comprehensive | node, equivalent, dependent | sources, divider | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | loadline | 0 | 1 | 2 lab(s) | 1/1 | Pending |
| Circuits I | RC circuits | Comprehensive | forcing, node, storage, initial | forcing, node | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | timer | 6 | 2 | 3 lab(s), Model | 2/2 | Pending |
| Circuits I | RL circuits | Comprehensive | storage, inductor | forcing, ohm | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | ring | 0 | 1 | 2 lab(s) | 1/1 | Pending |
| Circuits II | AC phasors | Comprehensive | phasor | conjugate, identity, ohm | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | ring | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Circuits II | Impedance | Partial | phasor, circle | ratios | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 2 lab(s) | 1/1 | Pending |
| Circuits II | RLC circuits | Comprehensive | damping, bandwidth | oscillator, inductor, conjugate | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | ring | 0 | 2 | 2 lab(s) | 2/2 | Pending |
| Circuits II | AC power | Comprehensive | watts | phasor, conjugate | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | supply | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Circuits II | Two-port networks | Partial | ports | mesh, elimination | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Signals and Systems | Signal properties | Partial | warp | affine, bounds | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Signals and Systems | Convolution | Partial | overlap, piecewise, movingBounds | warp, primitive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 2 | 1 lab(s), Model | 2/2 | Pending |
| Signals and Systems | Fourier series | Comprehensive | harmonics, phase | identity | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | filter | 0 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Signals and Systems | Fourier transform | Comprehensive | spectrum | warp, harmonics, primitive | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | echo | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Signals and Systems | Laplace transform | Partial | fractions, laplace, cascade, roc, twoSided | laplace, fractions, modes | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 3 lab(s) | 1/1 | Pending |
| Signals and Systems | Frequency response | Partial | phase, conjugate | phasor | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 6 | 1 | 2 lab(s), Model | 1/1 | Pending |
| Signals and Systems | Sampling | Partial | alias, reconstruct | Frequency folding | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Electronics I | Diodes | Partial | diode | divider | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Electronics I | BJT bias | Partial | — | — | · · · · · · · | — | 6 | 0 | — | Fixed | Pending |
| Electronics I | MOSFET bias | Partial | — | Inequalities | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Electronics I | Small-signal amplifiers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electronics II | Differential amplifiers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electronics II | Feedback | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electronics II | Frequency response | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electronics II | Operational amplifiers | Partial | — | Feedback | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Digital Logic | Boolean algebra | Partial | gates | remainder | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 1 | — | 1/1 | Pending |
| Digital Logic | Karnaugh maps | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Digital Logic | Combinational logic | Partial | — | Binary arithmetic | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Digital Logic | Flip-flops | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Digital Logic | Counters | Partial | — | Modular arithmetic | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Digital Logic | Finite state machines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Control Systems | Transfer functions | Partial | fractions, feedback | forcing | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 2 | 1 lab(s), Model | 2/2 | Pending |
| Control Systems | Stability | Partial | stability | feedback, cascade | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 1 | 1 | — | 1/1 | Pending |
| Control Systems | Root locus | Comprehensive | locus | feedback, stability | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | servo | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Control Systems | Bode plots | Partial | margin | Complex modulus | · · · · ✓ ✓ ✓ | — | 0 | 1 | Model | 1/1 | Pending |
| Control Systems | State space | Partial | state, reachable | matvec, oscillator, stability | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Control Systems | PID | Comprehensive | pid | feedback, rectangles, tangent | ✓ ✓ ✓ ✓ ✓ ✓ ✓ | servo | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Digital Signal Processing | Discrete-time signals | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Digital Signal Processing | Z transform | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Digital Signal Processing | DFT | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Digital Signal Processing | FFT | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Digital Signal Processing | Digital filters | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Power Systems | Three-phase systems | Partial | — | Phasors | · · · · ✓ ✓ ✓ | — | 4 | 1 | — | 1/1 | Pending |
| Power Systems | Per-unit analysis | Partial | — | Unit conversion | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Power Systems | Power flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Power Systems | Fault analysis | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Power Electronics | Rectifiers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Power Electronics | DC converters | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Power Electronics | Inverters | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Power Electronics | Switching losses | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electric Machines | Transformers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electric Machines | Induction machines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electric Machines | Synchronous machines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Electric Machines | DC machines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Communication Systems | Modulation | Partial | — | Trigonometry | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Communication Systems | Noise | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Communication Systems | Demodulation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Communication Systems | Digital communications | Partial | — | Logarithms | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| RF and Microwave | Transmission lines | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| RF and Microwave | Smith chart | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| RF and Microwave | S parameters | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| RF and Microwave | Matching | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Antennas | Radiation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Antennas | Dipoles | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Antennas | Arrays | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Antennas | Gain | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Photonics | Waveguides | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Photonics | Interference | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Photonics | Modulators | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Photonics | Photodetectors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Photonics | Integrated optics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Semiconductor Devices | Carrier transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Semiconductor Devices | PN junctions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Semiconductor Devices | MOS capacitors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Semiconductor Devices | Transistors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Embedded Systems | Microcontrollers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Embedded Systems | Timers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Embedded Systems | Interrupts | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Embedded Systems | Serial buses | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Embedded Systems | Real-time systems | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| VLSI | CMOS logic | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| VLSI | Timing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| VLSI | Layout | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| VLSI | Power | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Statics | Force vectors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Statics | Equilibrium | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Engineering Statics | Trusses | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Statics | Centroids | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Statics | Friction | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Particle kinetics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Rigid body motion | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Impulse | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Vibration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Stress and strain | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Axial loading | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Mechanics of Materials | Torsion | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Bending | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Buckling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Fluid statics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Continuity | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Fluid Mechanics | Bernoulli equation | Partial | — | Energy | · · · · ✓ ✓ ✓ | — | 0 | 1 | — | 1/1 | Pending |
| Fluid Mechanics | Pipe flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Dimensional analysis | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Heat Transfer | Conduction | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Heat Transfer | Convection | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Heat Transfer | Radiation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Heat Transfer | Heat exchangers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Machine Design | Failure theories | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Machine Design | Fatigue | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Machine Design | Gears | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Machine Design | Bearings | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Free vibration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Forced vibration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Damping | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Modal analysis | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Manufacturing | Machining | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Manufacturing | Casting | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Manufacturing | Forming | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Manufacturing | Additive manufacturing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Materials Science | Crystal structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Materials Science | Phase diagrams | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Materials Science | Mechanical properties | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Materials Science | Diffusion | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Economics | Interest factors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Economics | Present worth | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Engineering Economics | Annual worth | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Economics | Rate of return | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Structural Analysis | Beams | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Structural Analysis | Frames | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Structural Analysis | Deflection | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Structural Analysis | Indeterminate structures | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Concrete Design | Flexure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Concrete Design | Shear | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Concrete Design | Columns | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Concrete Design | Serviceability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Steel Design | Tension | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Steel Design | Compression | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Steel Design | Bending | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Steel Design | Connections | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Soil classification | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Effective stress | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Consolidation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Bearing capacity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transportation Engineering | Traffic flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transportation Engineering | Road design | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transportation Engineering | Pavement | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transportation Engineering | Capacity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Hydrology | Rainfall | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Hydrology | Runoff | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Hydrology | Hydrographs | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Hydrology | Flood frequency | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Environmental Engineering | Mass balance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Environmental Engineering | Water quality | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Environmental Engineering | Treatment | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Environmental Engineering | Air pollution | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Water Resources | Open channel flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Water Resources | Pumps | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Water Resources | Pipe networks | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry I | Stoichiometry | Partial | — | — | · · · · · · · | — | 1 | 0 | — | Fixed | Pending |
| Chemistry I | Bonding | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry I | Gases | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry I | Solutions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry II | Equilibrium | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry II | Acids and bases | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry II | Kinetics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemistry II | Electrochemistry | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Organic Chemistry | Structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Organic Chemistry | Stereochemistry | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Organic Chemistry | Reaction mechanisms | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Phase equilibria | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Chemical potential | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Activity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Reaction equilibria | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transport Phenomena | Momentum transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transport Phenomena | Heat transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Transport Phenomena | Mass transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | Rate laws | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | Batch reactors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | CSTR | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | PFR | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Separation Processes | Distillation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Separation Processes | Absorption | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Separation Processes | Extraction | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Separation Processes | Membranes | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Control | Dynamic models | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Control | Feedback | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Control | PID | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Control | Stability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Design | Material balances | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Design | Energy balances | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Design | Flowsheets | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Process Design | Safety | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerodynamics | Potential flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerodynamics | Airfoils | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerodynamics | Compressible flow | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerodynamics | Shock waves | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Flight Mechanics | Aircraft performance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Flight Mechanics | Stability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Flight Mechanics | Flight dynamics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Propulsion | Nozzles | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Propulsion | Jet cycles | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Propulsion | Rocket performance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Orbital Mechanics | Kepler laws | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Orbital Mechanics | Orbital energy | Partial | — | — | · · · · · · · | — | 4 | 0 | — | Fixed | Pending |
| Orbital Mechanics | Transfers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerospace Structures | Thin-walled structures | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerospace Structures | Buckling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Aerospace Structures | Composites | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biology | Cells | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biology | Genetics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biology | Metabolism | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biology | Physiology | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomechanics | Forces in tissues | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomechanics | Joint mechanics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomechanics | Biofluid mechanics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Sensors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Amplifiers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Biopotentials | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Filtering | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomaterials | Biocompatibility | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomaterials | Polymers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Biomaterials | Implants | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Medical Imaging | X-ray | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Medical Imaging | MRI | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Medical Imaging | Ultrasound | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Medical Imaging | Reconstruction | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Systems Engineering | Requirements | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Systems Engineering | Architecture | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Systems Engineering | Trade studies | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Systems Engineering | Reliability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operations Research | Linear programming | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operations Research | Integer programming | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operations Research | Queues | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Operations Research | Simulation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quality Engineering | Control charts | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quality Engineering | Process capability | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Quality Engineering | Experimental design | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Supply Chain | Inventory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Supply Chain | Forecasting | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Supply Chain | Scheduling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Supply Chain | Logistics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Human Factors | Ergonomics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Human Factors | Human performance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Human Factors | Interface design | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Robotics | Kinematics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Robotics | Dynamics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Robotics | Trajectory planning | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Robotics | Feedback | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Robotics | Localization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechatronics | Sensors | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechatronics | Actuators | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechatronics | Microcontrollers | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mechatronics | Control | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Composite Materials | Lamina mechanics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Composite Materials | Laminate theory | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Composite Materials | Failure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Metallurgy | Phase transformations | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Metallurgy | Heat treatment | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Metallurgy | Corrosion | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Polymer Engineering | Polymer structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Polymer Engineering | Rheology | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Polymer Engineering | Processing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Nuclear Physics | Nuclear structure | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Nuclear Physics | Decay | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Nuclear Physics | Reactions | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Reactor Engineering | Neutron transport | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Reactor Engineering | Criticality | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Reactor Engineering | Reactor kinetics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Radiation Protection | Dose | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Radiation Protection | Shielding | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Radiation Protection | Detection | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geology | Minerals | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geology | Rock mechanics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Geology | Stratigraphy | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mining Engineering | Mine planning | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mining Engineering | Rock excavation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mining Engineering | Ventilation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Reservoirs | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Drilling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Production | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Renewable Energy | Solar | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Renewable Energy | Wind | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Renewable Energy | Storage | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Renewable Energy | Grid integration | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Energy Systems | Energy balances | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Energy Systems | Efficiency | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Energy Systems | Storage | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Energy Systems | Economics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Acoustics | Sound waves | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Acoustics | Resonance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Acoustics | Impedance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computational Physics | Numerical models | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computational Physics | Monte Carlo | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computational Physics | Simulation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Likelihood | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Sufficiency | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Estimation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Asymptotics | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Information Theory | Entropy | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Information Theory | Mutual information | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Information Theory | Channel capacity | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Parallel Computing | Concurrency | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Parallel Computing | Parallel algorithms | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Parallel Computing | GPU computing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Distributed Systems | Consensus | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Distributed Systems | Replication | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Distributed Systems | Fault tolerance | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Vision | Image filters | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Vision | Features | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Vision | Geometry | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Computer Vision | Recognition | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Natural Language Processing | Tokenization | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Natural Language Processing | Language models | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Natural Language Processing | Attention | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Design | Requirements | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Design | Prototyping | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Design | Verification | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Engineering Design | Tradeoffs | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Surveying | Coordinates | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Surveying | Leveling | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Surveying | Measurement error | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Soil water | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Irrigation | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Machinery | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Food Engineering | Heat processing | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Food Engineering | Mass transfer | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
| Food Engineering | Food safety | Mapped | — | — | · · · · · · · | — | 0 | 0 | — | — | — |
