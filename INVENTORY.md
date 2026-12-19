Phase 6 adds seven recognition decks, a daily selection and private assignments drawn from the existing bank. The two supervised forms contain three paired tasks each on integration, circuits and momentum. These six assessment prompts and the Home midpoint-sum demonstration are excluded from curriculum counts.

# Generated exercise inventory

Rebuild with `node tests/practice/inventory.mjs > INVENTORY.md` after running the validation suites. Each row has 25 seeds numbered 0–24. Routes and practice modes do not increase the exercise count.

- Generated coverage spans 33 courses and 100 course-unit pairs.
- Library coverage spans 35 courses and 46 course-unit pairs.
- Combined coverage spans 43 courses and 119 course-unit pairs.
- 119 structures yield 2975 generated prompts.
- 30 structures have two routes. Across all seeds there are 9100 worked moves counting both routes and excluding method selection.

- 22 generated visuals, 24 cross-course tactics and 10 pilot paths. Ratings are starting estimates shared by all seeds of a structure.

| Difficulty | Structures | Exercises |
| --- | ---: | ---: |
| Foundation | 8 | 200 |
| Application | 39 | 975 |
| Intermediate | 38 | 950 |
| Exam | 27 | 675 |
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

## Phase 8 unranked capstones

The original totals above exclude the following eight structures. Each has 25 seeds and two routes. The full generated bank now contains 127 structures and 3,175 seeded prompts. Checks sample the original bank.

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

No problems added. The [version ledger](verification.json) covers all 127 generated structures. All 25 variants per structure have reference checks. Separate question-only solvers cover substitution, forcing, eigendirection, harmonics, node, flux, collision, routing and all eight capstones. Each result has a separate hint review status. See [verification scope](VERIFY.md#phase-9).

## Phase 11 instructional coverage

Each lesson has a separate worked example and a [reference calculation](lesson-verification.json). A link means that the lesson teaches a relevant technique. It does not certify complete instruction for the entire unit. Instructor review is pending for every lesson.

| Course | Linked structures including capstones | Skills without lessons |
| --- | ---: | --- |
| Calculus I | 4 / 6 | removable, splice |
| Calculus II | 15 / 15 | — |
| Calculus III | 0 / 7 | dot, directional, triangle, divergence, work, circulation, polar |
| Linear Algebra | 7 / 7 | — |
| Differential Equations | 8 / 8 | — |
| Probability | 1 / 4 | ordered, draws, waiting |
| Statistics | 0 / 3 | variance, z-score, posterior |
| Discrete Mathematics | 0 / 3 | union, bipartite, recurrence |
| Numerical Methods | 0 / 3 | newton, interpolation, quadrature |
| Complex Analysis | 1 / 2 | residue |
| Optimization | 1 / 1 | — |
| Circuits I | 6 / 6 | — |
| Circuits II | 0 / 2 | impedance, resonance |
| Electronics I | 0 / 2 | diode, saturation |
| Electronics II | 0 / 1 | inverter |
| Signals and Systems | 7 / 7 | — |
| Digital Logic | 0 / 2 | adder, counter |
| Control Systems | 1 / 4 | closed-loop, routh, gain |
| Power Systems | 0 / 2 | wye, per-unit |
| Communication Systems | 0 / 2 | sidebands, capacity |
| Electromagnetics | 5 / 5 | — |
| Physics I: Mechanics | 5 / 5 | — |
| Classical Mechanics | 0 / 1 | lagrange |
| Physics II: Electricity and Magnetism | 0 / 2 | stored, induction |
| Thermodynamics | 0 / 2 | carnot, entropy |
| Physics III: Waves and Optics | 1 / 2 | lens |
| Quantum Mechanics | 1 / 2 | wavefunction |
| Programming I | 4 / 4 | — |
| Data Structures | 4 / 4 | — |
| Algorithms | 6 / 6 | — |
| Computer Architecture | 3 / 3 | — |
| Machine Learning | 3 / 3 | — |
| Fluid Mechanics | 0 / 1 | bernoulli |

| Lesson | Version | Practice links in order |
| --- | --- | --- |
| [Change the variable](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/substitution) | 1 | substitution, nested, logparts, odd-sine |
| [Move a derivative](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/parts) | 1 | parts, logparts, repeated, cyclic, improper |
| [Reduce a polynomial in stages](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/repeated) | 1 | repeated, parts |
| [When an integral returns](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/cyclic) | 1 | cyclic |
| [Split a rational expression](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/fractions) | 1 | fractions, division, reciprocal, cascade, zero, summit-dose |
| [Divide before decomposing](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/division) | 1 | division, fractions |
| [Choose a trigonometric identity](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/identity) | 1 | half-angle, odd-sine |
| [Combine substitution and parts](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/combined) | 1 | logparts, improper |
| [Test an infinite tail](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/tail) | 1 | tail, improper, summit-dose |
| [Separate equilibrium and transient](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/forcing) | 1 | forcing, modes, summit-ramp, discharge |
| [Separate variables safely](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/separation) | 1 | blowup, reciprocal |
| [Find the natural modes](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/modes) | 1 | oscillator, double-root |
| [Read a causal transform](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/laplace) | 1 | laplace, cascade |
| [See the directions that survive](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/eigen) | 1 | eigendirection, basis, summit-mix |
| [Find the closest point on a line](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/projection) | 1 | projection |
| [Account for every branch](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/node) | 1 | node, ohm, loading, summit-charge |
| [Follow a circuit transient](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/storage) | 1 | discharge, inductive, summit-charge |
| [Why different waves separate](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/harmonics) | 1 | harmonics, summit-filter |
| [Read a filter as a rotation](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/phase) | 1 | phase, summit-filter |
| [Choose a Gaussian surface](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/flux) | 1 | flux, sphere, summit-field |
| [Separate impact from motion](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/momentum) | 1 | collision, impact, summit-cart, trajectory |
| [Keep the cheapest valid path](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/routing) | 1 | routing, summit-network |
| [Choose a sufficient state](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/knapsack) | 1 | knapsack, greedy, summit-network |
| [Match a function near a point](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/taylor) | 1 | taylor |
| [Choose a branch for a radical](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/radical) | 1 | trig-sub |
| [Eliminate without losing solutions](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/elimination) | 1 | elimination |
| [Measure oriented area](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/area) | 1 | area |
| [Find the greatest stretch](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/singular) | 1 | singular |
| [Slide one signal past another](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/overlap) | 1 | overlap, shift |
| [Recognize indistinguishable samples](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/alias) | 1 | alias |
| [Connect wave speed and wavelength](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/propagation) | 1 | propagation |
| [Turn circulation into surface flux](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/stokes) | 1 | stokes |
| [Measure rotational leverage](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/torque) | 1 | torque |
| [Count the disorder](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/inversions) | 1 | inversions |
| [Prove a running total](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/prefix) | 1 | prefix |
| [Track the oldest waiting item](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/fifo) | 1 | fifo |
| [Count levels in a perfect tree](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/tree) | 1 | tree |
| [Follow a circular probe sequence](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/probing) | 1 | probing |
| [Pay for future stack removals](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/amortized) | 1 | amortized |
| [Store values and split integers](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/remainder) | 1 | remainder |
| [Count visits to a loop](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/stride) | 1 | stride |
| [Separate a call from its result](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/functions) | 1 | recursive |
| [Locate an array element in memory](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/indexing) | 1 | indexing |
| [Unwind a call stack](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/recursive) | 1 | recursive |
| [Halve a sorted search space](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/search) | 1 | stride |
| [Test a local choice](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/greedy) | 1 | greedy |
| [Read a signed bit pattern](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/signed) | 1 | signed |
| [Overlap work across stages](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/pipeline) | 1 | pipeline |
| [Map an address to a cache line](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/cache) | 1 | cache |
| [Share a processor fairly](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/schedule) | 1 | fifo |
| [Turn odds into a score](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/logit) | 1 | logit |
| [Pass a sensitivity backward](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/backprop) | 1 | backprop |
| [Balance missed cases and false alarms](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/fscore) | 1 | fscore |
| [Recover factors from roots](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/factor) | 1 | fractions |
| [Keep an equation balanced](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/balance) | 1 | elimination |
| [Measure a local rate](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/chain) | 1 | chain, tangent |
| [Accumulate area in strips](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/rectangles) | 1 | rectangles, primitive |
| [Count independent successes](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/binomial) | 1 | binomial |
| [Choose a downhill step](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/gradient) | 1 | gradient |
| [Rotate and divide complex numbers](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/conjugate) | 1 | conjugate, phase |
| [Read a two-state measurement](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/expectation) | 1 | expectation |
| [Locate bright optical fringes](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/interference) | 1 | interference |

All lessons have a separate whole-number check. Interactive labs are listed by unit below. Selected fixed exercise types also link to lessons through the mapping in src/ui/concepts.js. Fixed-only units have no guaranteed instructional coverage.

## Phase 11 question-only verification

**reference grid** (59) — removable, splice, primitive, nested, dot, directional, triangle, divergence, work, circulation, blowup, oscillator, laplace, variance, z-score, posterior, union, bipartite, recurrence, newton, interpolation, quadrature, residue, polar, loading, discharge, inductive, impedance, resonance, diode, saturation, inverter, adder, counter, closed-loop, routh, gain, wye, per-unit, sidebands, capacity, lagrange, stored, induction, carnot, entropy, wavefunction, zero, bernoulli, logparts, odd-sine, improper, reciprocal, double-root, modes, cascade, phase, sphere, impact.
**printed prompt + reference grid** (68) — chain, tangent, rectangles, substitution, parts, repeated, cyclic, fractions, division, half-angle, trig-sub, tail, taylor, elimination, area, eigendirection, projection, singular, forcing, ordered, draws, waiting, binomial, conjugate, gradient, ohm, node, overlap, harmonics, alias, flux, propagation, trajectory, collision, torque, interference, lens, expectation, remainder, stride, indexing, recursive, fifo, tree, probing, inversions, knapsack, routing, signed, pipeline, cache, logit, backprop, fscore, shift, prefix, basis, stokes, greedy, amortized, summit-dose, summit-ramp, summit-mix, summit-filter, summit-charge, summit-field, summit-cart, summit-network.

## Phase 11 audit by discipline and unit

16 disciplines share 125 courses and 527 units. 61 units link to lessons with guided examples, 49 to a lesson lab, 119 to at least one fixed or generated exercise and 100 to independent generated practice. 408 have no bank exercises. 83 generated structures have concept links. A unit may link to more than one technique.

Each course counts once per discipline even when several specializations share it. Totals overlap across disciplines. Blank coverage is represented by zero or a dash. Human pedagogical review is pending throughout.

| Discipline | Courses | Mapped units | Learn + example | Lab | Practice | Independent |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mathematics | 21 | 111 | 32 | 28 | 60 | 54 |
| Physics | 21 | 113 | 32 | 25 | 57 | 52 |
| Computer Science | 29 | 144 | 43 | 35 | 67 | 62 |
| Electrical Engineering | 38 | 193 | 47 | 37 | 82 | 75 |
| Mechanical Engineering | 23 | 121 | 28 | 24 | 56 | 48 |
| Civil Engineering | 24 | 118 | 27 | 23 | 50 | 43 |
| Chemical Engineering | 19 | 96 | 27 | 23 | 46 | 42 |
| Aerospace Engineering | 19 | 97 | 28 | 24 | 52 | 46 |
| Biomedical Engineering | 18 | 97 | 37 | 32 | 56 | 52 |
| Computer Engineering | 18 | 98 | 31 | 25 | 54 | 49 |
| Industrial Engineering | 18 | 93 | 28 | 24 | 50 | 46 |
| Materials Engineering | 15 | 79 | 27 | 23 | 45 | 42 |
| Environmental Engineering | 17 | 90 | 27 | 23 | 48 | 44 |
| Nuclear Engineering | 15 | 80 | 27 | 23 | 49 | 44 |
| Petroleum & Mining Engineering | 15 | 80 | 27 | 23 | 47 | 43 |
| Agricultural Engineering | 15 | 81 | 27 | 23 | 48 | 43 |

The unit ledger shows linked lessons and worked examples, numbers of fixed exercises and generated challenge structures, and available visual resources. A lab is a parameterized diagram or execution trace. Model indicates a bank visualization. Example references are in the lesson ledger. Math lists the count of question-only solvers over generated structures, all of which also have reference checks. Fixed exercises have separate regression and symbolic checks. A lesson-only unit may link to practice in another unit. A comprehension check never counts as a bank exercise.

| Course | Mapped unit | Lessons + examples | Fixed | Independent | Visuals | Math | Pedagogy |
| --- | --- | --- | ---: | ---: | --- | --- | --- |
| Calculus I | Limits | — | 0 | 1 | — | 0/1 | Pending |
| Calculus I | Continuity | — | 0 | 1 | — | 0/1 | Pending |
| Calculus I | Derivatives | chain | 4 | 1 | 1 lab(s) | 1/1 | Pending |
| Calculus I | Applications of derivatives | chain | 4 | 1 | 1 lab(s) | 1/1 | Pending |
| Calculus I | Integration fundamentals | rectangles | 0 | 2 | 1 lab(s), Model | 1/2 | Pending |
| Calculus II | Substitution | substitution | 6 | 2 | 1 lab(s) | 1/2 | Pending |
| Calculus II | Integration by parts | substitution, parts, repeated, cyclic, combined | 13 | 4 | 2 lab(s), Model | 3/4 | Pending |
| Calculus II | Partial fractions | fractions, division, factor | 7 | 2 | 3 lab(s) | 2/2 | Pending |
| Calculus II | Trigonometric integrals | substitution, identity, radical | 1 | 3 | 2 lab(s) | 2/3 | Pending |
| Calculus II | Improper integrals | parts, fractions, combined, tail | 0 | 3 | 3 lab(s) | 2/3 | Pending |
| Calculus II | Sequences and series | — | 0 | 0 | — | — | — |
| Calculus II | Power series | taylor | 1 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Calculus II | Polar and parametric curves | — | 0 | 0 | — | — | — |
| Calculus III | Vectors | — | 0 | 1 | — | 0/1 | Pending |
| Calculus III | Partial derivatives | — | 4 | 1 | — | 0/1 | Pending |
| Calculus III | Multiple integrals | — | 0 | 2 | Model | 0/2 | Pending |
| Calculus III | Vector fields | — | 0 | 1 | Model | 0/1 | Pending |
| Calculus III | Line integrals | — | 0 | 1 | — | 0/1 | Pending |
| Calculus III | Surface integrals | — | 0 | 0 | — | — | — |
| Calculus III | Integral theorems | — | 0 | 1 | — | 0/1 | Pending |
| Linear Algebra | Linear systems | elimination, balance | 0 | 1 | — | 1/1 | Pending |
| Linear Algebra | Matrices | area | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Linear Algebra | Vector spaces | — | 0 | 0 | — | — | — |
| Linear Algebra | Eigenvalues | eigen | 6 | 3 | 1 lab(s), Model | 3/3 | Pending |
| Linear Algebra | Orthogonality | projection | 0 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Linear Algebra | SVD | singular | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Differential Equations | Separable equations | fractions, separation | 6 | 2 | 2 lab(s), Model | 0/2 | Pending |
| Differential Equations | Linear first-order equations | forcing | 6 | 3 | 1 lab(s), Model | 2/3 | Pending |
| Differential Equations | Exact equations | — | 0 | 0 | — | — | — |
| Differential Equations | Second-order equations | modes | 1 | 2 | 1 lab(s) | 0/2 | Pending |
| Differential Equations | Laplace transforms | laplace | 0 | 1 | 1 lab(s), Model | 0/1 | Pending |
| Differential Equations | Systems | — | 0 | 0 | — | — | — |
| Differential Equations | Series solutions | — | 0 | 0 | — | — | — |
| Probability | Counting | — | 0 | 1 | — | 1/1 | Pending |
| Probability | Conditional probability | — | 6 | 1 | — | 1/1 | Pending |
| Probability | Random variables | — | 0 | 0 | — | — | — |
| Probability | Expectation | — | 4 | 1 | — | 1/1 | Pending |
| Probability | Distributions | binomial | 0 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Probability | Joint distributions | — | 0 | 0 | — | — | — |
| Statistics | Sampling | — | 0 | 0 | — | — | — |
| Statistics | Estimation | — | 1 | 1 | — | 0/1 | Pending |
| Statistics | Hypothesis testing | — | 0 | 1 | — | 0/1 | Pending |
| Statistics | Regression | — | 0 | 0 | — | — | — |
| Statistics | Bayesian inference | — | 0 | 1 | — | 0/1 | Pending |
| Discrete Mathematics | Logic | — | 0 | 0 | — | — | — |
| Discrete Mathematics | Sets | — | 0 | 1 | — | 0/1 | Pending |
| Discrete Mathematics | Proofs | — | 0 | 0 | — | — | — |
| Discrete Mathematics | Combinatorics | — | 0 | 0 | — | — | — |
| Discrete Mathematics | Graphs | — | 0 | 1 | — | 0/1 | Pending |
| Discrete Mathematics | Recurrences | — | 0 | 1 | — | 0/1 | Pending |
| Numerical Methods | Root finding | — | 0 | 1 | — | 0/1 | Pending |
| Numerical Methods | Interpolation | — | 0 | 1 | — | 0/1 | Pending |
| Numerical Methods | Numerical integration | — | 0 | 1 | — | 0/1 | Pending |
| Numerical Methods | Linear systems | — | 0 | 0 | — | — | — |
| Numerical Methods | ODE solvers | — | 1 | 0 | Model | Fixed | Pending |
| Numerical Methods | Error analysis | — | 0 | 0 | — | — | — |
| Real Analysis | Sequences | — | 1 | 0 | — | Fixed | Pending |
| Real Analysis | Continuity | — | 0 | 0 | — | — | — |
| Real Analysis | Differentiation | — | 0 | 0 | — | — | — |
| Real Analysis | Integration | — | 0 | 0 | — | — | — |
| Real Analysis | Uniform convergence | — | 0 | 0 | — | — | — |
| Abstract Algebra | Groups | — | 0 | 0 | — | — | — |
| Abstract Algebra | Rings | — | 0 | 0 | — | — | — |
| Abstract Algebra | Fields | — | 0 | 0 | — | — | — |
| Abstract Algebra | Homomorphisms | — | 0 | 0 | — | — | — |
| Complex Analysis | Complex arithmetic | conjugate | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Complex Analysis | Analytic functions | — | 0 | 0 | — | — | — |
| Complex Analysis | Contour integration | — | 0 | 0 | — | — | — |
| Complex Analysis | Residues | — | 0 | 1 | — | 0/1 | Pending |
| Topology | Metric spaces | — | 0 | 0 | — | — | — |
| Topology | Open sets | — | 0 | 0 | — | — | — |
| Topology | Compactness | — | 0 | 0 | — | — | — |
| Topology | Connectedness | — | 0 | 0 | — | — | — |
| Number Theory | Divisibility | — | 0 | 0 | — | — | — |
| Number Theory | Congruences | — | 0 | 0 | — | — | — |
| Number Theory | Primes | — | 0 | 0 | — | — | — |
| Number Theory | Diophantine equations | — | 0 | 0 | — | — | — |
| Optimization | Convexity | — | 0 | 0 | — | — | — |
| Optimization | Linear programming | — | 0 | 0 | — | — | — |
| Optimization | Gradient methods | gradient | 1 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Optimization | Constrained optimization | — | 0 | 0 | — | — | — |
| PDEs | Classification | — | 0 | 0 | — | — | — |
| PDEs | Heat equation | — | 1 | 0 | Model | Fixed | Pending |
| PDEs | Wave equation | — | 0 | 0 | — | — | — |
| PDEs | Laplace equation | — | 0 | 0 | — | — | — |
| PDEs | Boundary conditions | — | 0 | 0 | — | — | — |
| Programming I | Variables | remainder | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Programming I | Control flow | stride, search | 0 | 1 | 2 lab(s) | 1/1 | Pending |
| Programming I | Functions | functions | 0 | 0 | 1 lab(s) | Example | Pending |
| Programming I | Arrays | indexing | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Programming I | Recursion | functions, recursive | 1 | 1 | 2 lab(s) | 1/1 | Pending |
| Programming II | Classes | — | 0 | 0 | — | — | — |
| Programming II | Interfaces | — | 0 | 0 | — | — | — |
| Programming II | Exceptions | — | 0 | 0 | — | — | — |
| Programming II | Testing | — | 0 | 0 | — | — | — |
| Data Structures | Lists | — | 0 | 0 | — | — | — |
| Data Structures | Stacks and queues | fifo, amortized, schedule | 4 | 2 | 2 lab(s) | 2/2 | Pending |
| Data Structures | Trees | tree | 0 | 1 | — | 1/1 | Pending |
| Data Structures | Hash tables | probing | 0 | 1 | — | 1/1 | Pending |
| Data Structures | Heaps | — | 0 | 0 | — | — | — |
| Data Structures | Graphs | — | 0 | 0 | — | — | — |
| Algorithms | Searching | search | 6 | 0 | 1 lab(s), Model | Fixed | Pending |
| Algorithms | Sorting | inversions | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Complexity | prefix, amortized | 1 | 1 | 1 lab(s), Model | 1/1 | Pending |
| Algorithms | Dynamic programming | knapsack | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Greedy algorithms | knapsack, greedy | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Algorithms | Graph algorithms | routing, knapsack | 0 | 2 | 1 lab(s) | 2/2 | Pending |
| Computer Architecture | Binary arithmetic | signed | 4 | 1 | — | 1/1 | Pending |
| Computer Architecture | Instruction sets | — | 0 | 0 | — | — | — |
| Computer Architecture | Pipelines | pipeline | 0 | 1 | — | 1/1 | Pending |
| Computer Architecture | Caches | cache | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Computer Architecture | Memory | — | 0 | 0 | — | — | — |
| Operating Systems | Processes | — | 0 | 0 | — | — | — |
| Operating Systems | Scheduling | schedule | 0 | 0 | 1 lab(s) | Example | Pending |
| Operating Systems | Concurrency | — | 0 | 0 | — | — | — |
| Operating Systems | Virtual memory | — | 0 | 0 | — | — | — |
| Operating Systems | File systems | — | 0 | 0 | — | — | — |
| Computer Networks | Layering | — | 0 | 0 | — | — | — |
| Computer Networks | Routing | — | 0 | 0 | — | — | — |
| Computer Networks | Transport | — | 0 | 0 | — | — | — |
| Computer Networks | Congestion | — | 0 | 0 | — | — | — |
| Databases | Relational algebra | — | 0 | 0 | — | — | — |
| Databases | SQL | — | 0 | 0 | — | — | — |
| Databases | Normalization | — | 0 | 0 | — | — | — |
| Databases | Transactions | — | 0 | 0 | — | — | — |
| Theory of Computation | Automata | — | 0 | 0 | — | — | — |
| Theory of Computation | Regular languages | — | 0 | 0 | — | — | — |
| Theory of Computation | Context-free languages | — | 0 | 0 | — | — | — |
| Theory of Computation | Computability | — | 0 | 0 | — | — | — |
| Software Engineering | Requirements | — | 0 | 0 | — | — | — |
| Software Engineering | Design patterns | — | 0 | 0 | — | — | — |
| Software Engineering | Testing | — | 0 | 0 | — | — | — |
| Software Engineering | Version control | — | 0 | 0 | — | — | — |
| Machine Learning | Linear models | — | 1 | 0 | Model | Fixed | Pending |
| Machine Learning | Classification | logit | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Machine Learning | Neural networks | backprop | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Machine Learning | Evaluation | fscore | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Artificial Intelligence | Search | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Planning | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Inference | — | 0 | 0 | — | — | — |
| Artificial Intelligence | Reinforcement learning | — | 0 | 0 | — | — | — |
| Cybersecurity | Cryptography | — | 0 | 0 | — | — | — |
| Cybersecurity | Authentication | — | 0 | 0 | — | — | — |
| Cybersecurity | Threat modeling | — | 0 | 0 | — | — | — |
| Cybersecurity | Secure systems | — | 0 | 0 | — | — | — |
| Computer Graphics | Transforms | — | 0 | 0 | — | — | — |
| Computer Graphics | Projection | — | 0 | 0 | — | — | — |
| Computer Graphics | Rasterization | — | 0 | 0 | — | — | — |
| Computer Graphics | Lighting | — | 0 | 0 | — | — | — |
| Physics I: Mechanics | Kinematics | momentum | 0 | 1 | Model | 1/1 | Pending |
| Physics I: Mechanics | Newton laws | — | 0 | 0 | — | — | — |
| Physics I: Mechanics | Work and energy | — | 6 | 0 | Model | Fixed | Pending |
| Physics I: Mechanics | Momentum | momentum | 0 | 3 | Model | 2/3 | Pending |
| Physics I: Mechanics | Rotation | torque | 0 | 1 | — | 1/1 | Pending |
| Physics I: Mechanics | Oscillations | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Electric fields | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Gauss law | — | 1 | 0 | — | Fixed | Pending |
| Physics II: Electricity and Magnetism | Potential | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Capacitance | — | 0 | 1 | — | 0/1 | Pending |
| Physics II: Electricity and Magnetism | Magnetic fields | — | 0 | 0 | — | — | — |
| Physics II: Electricity and Magnetism | Induction | — | 0 | 1 | — | 0/1 | Pending |
| Physics III: Waves and Optics | Wave equation | — | 0 | 0 | — | — | — |
| Physics III: Waves and Optics | Interference | interference | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Physics III: Waves and Optics | Diffraction | — | 0 | 0 | — | — | — |
| Physics III: Waves and Optics | Geometric optics | — | 0 | 1 | — | 1/1 | Pending |
| Physics III: Waves and Optics | Polarization | — | 0 | 0 | — | — | — |
| Modern Physics | Relativity | — | 0 | 0 | — | — | — |
| Modern Physics | Photons | — | 0 | 0 | — | — | — |
| Modern Physics | Matter waves | — | 0 | 0 | — | — | — |
| Modern Physics | Atomic structure | — | 0 | 0 | — | — | — |
| Classical Mechanics | Lagrangian mechanics | — | 0 | 1 | — | 0/1 | Pending |
| Classical Mechanics | Hamiltonian mechanics | — | 0 | 0 | — | — | — |
| Classical Mechanics | Central forces | — | 0 | 0 | — | — | — |
| Classical Mechanics | Normal modes | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Wavefunctions | — | 1 | 1 | Model | 0/1 | Pending |
| Quantum Mechanics | Operators | expectation | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Quantum Mechanics | Schrodinger equation | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Angular momentum | — | 0 | 0 | — | — | — |
| Quantum Mechanics | Perturbation theory | — | 0 | 0 | — | — | — |
| Thermodynamics | State variables | — | 0 | 0 | — | — | — |
| Thermodynamics | First law | — | 1 | 0 | — | Fixed | Pending |
| Thermodynamics | Second law | — | 0 | 0 | — | — | — |
| Thermodynamics | Cycles | — | 0 | 1 | — | 0/1 | Pending |
| Thermodynamics | Entropy | — | 0 | 1 | — | 0/1 | Pending |
| Statistical Mechanics | Microstates | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Ensembles | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Partition functions | — | 0 | 0 | — | — | — |
| Statistical Mechanics | Quantum statistics | — | 0 | 0 | — | — | — |
| Solid State Physics | Crystal structure | — | 0 | 0 | — | — | — |
| Solid State Physics | Band theory | — | 0 | 0 | — | — | — |
| Solid State Physics | Phonons | — | 0 | 0 | — | — | — |
| Solid State Physics | Semiconductors | — | 0 | 0 | — | — | — |
| Electromagnetics | Coordinate systems | — | 0 | 0 | — | — | — |
| Electromagnetics | Vector calculus | stokes | 0 | 1 | — | 1/1 | Pending |
| Electromagnetics | Electrostatics | flux | 0 | 3 | Model | 2/3 | Pending |
| Electromagnetics | Magnetostatics | — | 0 | 0 | — | — | — |
| Electromagnetics | Maxwell equations | — | 0 | 0 | — | — | — |
| Electromagnetics | Plane waves | propagation | 0 | 1 | — | 1/1 | Pending |
| Electromagnetics | Transmission lines | — | 0 | 0 | — | — | — |
| Circuits I | Ohm law | node | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Circuits I | Kirchhoff laws | — | 0 | 0 | — | — | — |
| Circuits I | Nodal analysis | node | 4 | 1 | 1 lab(s) | 1/1 | Pending |
| Circuits I | Thevenin and Norton | node | 0 | 1 | 1 lab(s) | 0/1 | Pending |
| Circuits I | RC circuits | forcing, node, storage | 6 | 2 | 3 lab(s), Model | 1/2 | Pending |
| Circuits I | RL circuits | storage | 0 | 1 | 1 lab(s) | 0/1 | Pending |
| Circuits II | AC phasors | — | 0 | 0 | — | — | — |
| Circuits II | Impedance | — | 0 | 1 | — | 0/1 | Pending |
| Circuits II | RLC circuits | — | 0 | 1 | — | 0/1 | Pending |
| Circuits II | AC power | — | 0 | 0 | — | — | — |
| Circuits II | Two-port networks | — | 0 | 0 | — | — | — |
| Signals and Systems | Signal properties | — | 0 | 0 | — | — | — |
| Signals and Systems | Convolution | overlap | 1 | 2 | Model | 2/2 | Pending |
| Signals and Systems | Fourier series | harmonics, phase | 0 | 2 | 2 lab(s), Model | 2/2 | Pending |
| Signals and Systems | Fourier transform | — | 0 | 0 | — | — | — |
| Signals and Systems | Laplace transform | fractions, laplace | 0 | 1 | 2 lab(s) | 0/1 | Pending |
| Signals and Systems | Frequency response | phase, conjugate | 6 | 1 | 2 lab(s), Model | 0/1 | Pending |
| Signals and Systems | Sampling | alias | 0 | 1 | 1 lab(s) | 1/1 | Pending |
| Electronics I | Diodes | — | 0 | 1 | — | 0/1 | Pending |
| Electronics I | BJT bias | — | 6 | 0 | — | Fixed | Pending |
| Electronics I | MOSFET bias | — | 0 | 1 | — | 0/1 | Pending |
| Electronics I | Small-signal amplifiers | — | 0 | 0 | — | — | — |
| Electronics II | Differential amplifiers | — | 0 | 0 | — | — | — |
| Electronics II | Feedback | — | 0 | 0 | — | — | — |
| Electronics II | Frequency response | — | 0 | 0 | — | — | — |
| Electronics II | Operational amplifiers | — | 0 | 1 | — | 0/1 | Pending |
| Digital Logic | Boolean algebra | — | 1 | 0 | — | Fixed | Pending |
| Digital Logic | Karnaugh maps | — | 0 | 0 | — | — | — |
| Digital Logic | Combinational logic | — | 0 | 1 | — | 0/1 | Pending |
| Digital Logic | Flip-flops | — | 0 | 0 | — | — | — |
| Digital Logic | Counters | — | 0 | 1 | — | 0/1 | Pending |
| Digital Logic | Finite state machines | — | 0 | 0 | — | — | — |
| Control Systems | Transfer functions | fractions | 0 | 2 | 1 lab(s), Model | 0/2 | Pending |
| Control Systems | Stability | — | 1 | 1 | — | 0/1 | Pending |
| Control Systems | Root locus | — | 0 | 0 | — | — | — |
| Control Systems | Bode plots | — | 0 | 1 | Model | 0/1 | Pending |
| Control Systems | State space | — | 0 | 0 | — | — | — |
| Control Systems | PID | — | 0 | 0 | — | — | — |
| Digital Signal Processing | Discrete-time signals | — | 0 | 0 | — | — | — |
| Digital Signal Processing | Z transform | — | 0 | 0 | — | — | — |
| Digital Signal Processing | DFT | — | 4 | 0 | — | Fixed | Pending |
| Digital Signal Processing | FFT | — | 0 | 0 | — | — | — |
| Digital Signal Processing | Digital filters | — | 0 | 0 | — | — | — |
| Power Systems | Three-phase systems | — | 4 | 1 | — | 0/1 | Pending |
| Power Systems | Per-unit analysis | — | 0 | 1 | — | 0/1 | Pending |
| Power Systems | Power flow | — | 0 | 0 | — | — | — |
| Power Systems | Fault analysis | — | 0 | 0 | — | — | — |
| Power Electronics | Rectifiers | — | 0 | 0 | — | — | — |
| Power Electronics | DC converters | — | 4 | 0 | — | Fixed | Pending |
| Power Electronics | Inverters | — | 0 | 0 | — | — | — |
| Power Electronics | Switching losses | — | 0 | 0 | — | — | — |
| Electric Machines | Transformers | — | 0 | 0 | — | — | — |
| Electric Machines | Induction machines | — | 0 | 0 | — | — | — |
| Electric Machines | Synchronous machines | — | 0 | 0 | — | — | — |
| Electric Machines | DC machines | — | 0 | 0 | — | — | — |
| Communication Systems | Modulation | — | 0 | 1 | — | 0/1 | Pending |
| Communication Systems | Noise | — | 0 | 0 | — | — | — |
| Communication Systems | Demodulation | — | 0 | 0 | — | — | — |
| Communication Systems | Digital communications | — | 0 | 1 | — | 0/1 | Pending |
| RF and Microwave | Transmission lines | — | 0 | 0 | — | — | — |
| RF and Microwave | Smith chart | — | 0 | 0 | — | — | — |
| RF and Microwave | S parameters | — | 0 | 0 | — | — | — |
| RF and Microwave | Matching | — | 0 | 0 | — | — | — |
| Antennas | Radiation | — | 0 | 0 | — | — | — |
| Antennas | Dipoles | — | 0 | 0 | — | — | — |
| Antennas | Arrays | — | 0 | 0 | — | — | — |
| Antennas | Gain | — | 0 | 0 | — | — | — |
| Photonics | Waveguides | — | 0 | 0 | — | — | — |
| Photonics | Interference | — | 0 | 0 | — | — | — |
| Photonics | Modulators | — | 0 | 0 | — | — | — |
| Photonics | Photodetectors | — | 0 | 0 | — | — | — |
| Photonics | Integrated optics | — | 0 | 0 | — | — | — |
| Semiconductor Devices | Carrier transport | — | 0 | 0 | — | — | — |
| Semiconductor Devices | PN junctions | — | 0 | 0 | — | — | — |
| Semiconductor Devices | MOS capacitors | — | 0 | 0 | — | — | — |
| Semiconductor Devices | Transistors | — | 0 | 0 | — | — | — |
| Embedded Systems | Microcontrollers | — | 0 | 0 | — | — | — |
| Embedded Systems | Timers | — | 0 | 0 | — | — | — |
| Embedded Systems | Interrupts | — | 0 | 0 | — | — | — |
| Embedded Systems | Serial buses | — | 0 | 0 | — | — | — |
| Embedded Systems | Real-time systems | — | 0 | 0 | — | — | — |
| VLSI | CMOS logic | — | 0 | 0 | — | — | — |
| VLSI | Timing | — | 0 | 0 | — | — | — |
| VLSI | Layout | — | 0 | 0 | — | — | — |
| VLSI | Power | — | 0 | 0 | — | — | — |
| Engineering Statics | Force vectors | — | 0 | 0 | — | — | — |
| Engineering Statics | Equilibrium | — | 1 | 0 | — | Fixed | Pending |
| Engineering Statics | Trusses | — | 0 | 0 | — | — | — |
| Engineering Statics | Centroids | — | 0 | 0 | — | — | — |
| Engineering Statics | Friction | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Particle kinetics | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Rigid body motion | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Impulse | — | 0 | 0 | — | — | — |
| Engineering Dynamics | Vibration | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Stress and strain | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Axial loading | — | 4 | 0 | — | Fixed | Pending |
| Mechanics of Materials | Torsion | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Bending | — | 0 | 0 | — | — | — |
| Mechanics of Materials | Buckling | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Fluid statics | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Continuity | — | 1 | 0 | — | Fixed | Pending |
| Fluid Mechanics | Bernoulli equation | — | 0 | 1 | — | 0/1 | Pending |
| Fluid Mechanics | Pipe flow | — | 0 | 0 | — | — | — |
| Fluid Mechanics | Dimensional analysis | — | 0 | 0 | — | — | — |
| Heat Transfer | Conduction | — | 4 | 0 | — | Fixed | Pending |
| Heat Transfer | Convection | — | 0 | 0 | — | — | — |
| Heat Transfer | Radiation | — | 0 | 0 | — | — | — |
| Heat Transfer | Heat exchangers | — | 0 | 0 | — | — | — |
| Machine Design | Failure theories | — | 0 | 0 | — | — | — |
| Machine Design | Fatigue | — | 0 | 0 | — | — | — |
| Machine Design | Gears | — | 0 | 0 | — | — | — |
| Machine Design | Bearings | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Free vibration | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Forced vibration | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Damping | — | 0 | 0 | — | — | — |
| Mechanical Vibrations | Modal analysis | — | 0 | 0 | — | — | — |
| Manufacturing | Machining | — | 0 | 0 | — | — | — |
| Manufacturing | Casting | — | 0 | 0 | — | — | — |
| Manufacturing | Forming | — | 0 | 0 | — | — | — |
| Manufacturing | Additive manufacturing | — | 0 | 0 | — | — | — |
| Materials Science | Crystal structure | — | 0 | 0 | — | — | — |
| Materials Science | Phase diagrams | — | 0 | 0 | — | — | — |
| Materials Science | Mechanical properties | — | 0 | 0 | — | — | — |
| Materials Science | Diffusion | — | 0 | 0 | — | — | — |
| Engineering Economics | Interest factors | — | 0 | 0 | — | — | — |
| Engineering Economics | Present worth | — | 4 | 0 | — | Fixed | Pending |
| Engineering Economics | Annual worth | — | 0 | 0 | — | — | — |
| Engineering Economics | Rate of return | — | 0 | 0 | — | — | — |
| Structural Analysis | Beams | — | 0 | 0 | — | — | — |
| Structural Analysis | Frames | — | 0 | 0 | — | — | — |
| Structural Analysis | Deflection | — | 0 | 0 | — | — | — |
| Structural Analysis | Indeterminate structures | — | 0 | 0 | — | — | — |
| Concrete Design | Flexure | — | 0 | 0 | — | — | — |
| Concrete Design | Shear | — | 0 | 0 | — | — | — |
| Concrete Design | Columns | — | 0 | 0 | — | — | — |
| Concrete Design | Serviceability | — | 0 | 0 | — | — | — |
| Steel Design | Tension | — | 0 | 0 | — | — | — |
| Steel Design | Compression | — | 0 | 0 | — | — | — |
| Steel Design | Bending | — | 0 | 0 | — | — | — |
| Steel Design | Connections | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Soil classification | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Effective stress | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Consolidation | — | 0 | 0 | — | — | — |
| Geotechnical Engineering | Bearing capacity | — | 0 | 0 | — | — | — |
| Transportation Engineering | Traffic flow | — | 0 | 0 | — | — | — |
| Transportation Engineering | Road design | — | 0 | 0 | — | — | — |
| Transportation Engineering | Pavement | — | 0 | 0 | — | — | — |
| Transportation Engineering | Capacity | — | 0 | 0 | — | — | — |
| Hydrology | Rainfall | — | 0 | 0 | — | — | — |
| Hydrology | Runoff | — | 0 | 0 | — | — | — |
| Hydrology | Hydrographs | — | 0 | 0 | — | — | — |
| Hydrology | Flood frequency | — | 0 | 0 | — | — | — |
| Environmental Engineering | Mass balance | — | 0 | 0 | — | — | — |
| Environmental Engineering | Water quality | — | 0 | 0 | — | — | — |
| Environmental Engineering | Treatment | — | 0 | 0 | — | — | — |
| Environmental Engineering | Air pollution | — | 0 | 0 | — | — | — |
| Water Resources | Open channel flow | — | 0 | 0 | — | — | — |
| Water Resources | Pumps | — | 0 | 0 | — | — | — |
| Water Resources | Pipe networks | — | 0 | 0 | — | — | — |
| Chemistry I | Stoichiometry | — | 1 | 0 | — | Fixed | Pending |
| Chemistry I | Bonding | — | 0 | 0 | — | — | — |
| Chemistry I | Gases | — | 0 | 0 | — | — | — |
| Chemistry I | Solutions | — | 0 | 0 | — | — | — |
| Chemistry II | Equilibrium | — | 0 | 0 | — | — | — |
| Chemistry II | Acids and bases | — | 0 | 0 | — | — | — |
| Chemistry II | Kinetics | — | 0 | 0 | — | — | — |
| Chemistry II | Electrochemistry | — | 0 | 0 | — | — | — |
| Organic Chemistry | Structure | — | 0 | 0 | — | — | — |
| Organic Chemistry | Stereochemistry | — | 0 | 0 | — | — | — |
| Organic Chemistry | Reaction mechanisms | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Phase equilibria | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Chemical potential | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Activity | — | 0 | 0 | — | — | — |
| Chemical Thermodynamics | Reaction equilibria | — | 0 | 0 | — | — | — |
| Transport Phenomena | Momentum transport | — | 0 | 0 | — | — | — |
| Transport Phenomena | Heat transport | — | 0 | 0 | — | — | — |
| Transport Phenomena | Mass transport | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | Rate laws | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | Batch reactors | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | CSTR | — | 0 | 0 | — | — | — |
| Chemical Reaction Engineering | PFR | — | 0 | 0 | — | — | — |
| Separation Processes | Distillation | — | 0 | 0 | — | — | — |
| Separation Processes | Absorption | — | 0 | 0 | — | — | — |
| Separation Processes | Extraction | — | 0 | 0 | — | — | — |
| Separation Processes | Membranes | — | 0 | 0 | — | — | — |
| Process Control | Dynamic models | — | 0 | 0 | — | — | — |
| Process Control | Feedback | — | 0 | 0 | — | — | — |
| Process Control | PID | — | 0 | 0 | — | — | — |
| Process Control | Stability | — | 0 | 0 | — | — | — |
| Process Design | Material balances | — | 0 | 0 | — | — | — |
| Process Design | Energy balances | — | 0 | 0 | — | — | — |
| Process Design | Flowsheets | — | 0 | 0 | — | — | — |
| Process Design | Safety | — | 0 | 0 | — | — | — |
| Aerodynamics | Potential flow | — | 0 | 0 | — | — | — |
| Aerodynamics | Airfoils | — | 0 | 0 | — | — | — |
| Aerodynamics | Compressible flow | — | 0 | 0 | — | — | — |
| Aerodynamics | Shock waves | — | 0 | 0 | — | — | — |
| Flight Mechanics | Aircraft performance | — | 0 | 0 | — | — | — |
| Flight Mechanics | Stability | — | 0 | 0 | — | — | — |
| Flight Mechanics | Flight dynamics | — | 0 | 0 | — | — | — |
| Propulsion | Nozzles | — | 0 | 0 | — | — | — |
| Propulsion | Jet cycles | — | 0 | 0 | — | — | — |
| Propulsion | Rocket performance | — | 0 | 0 | — | — | — |
| Orbital Mechanics | Kepler laws | — | 0 | 0 | — | — | — |
| Orbital Mechanics | Orbital energy | — | 4 | 0 | — | Fixed | Pending |
| Orbital Mechanics | Transfers | — | 0 | 0 | — | — | — |
| Aerospace Structures | Thin-walled structures | — | 0 | 0 | — | — | — |
| Aerospace Structures | Buckling | — | 0 | 0 | — | — | — |
| Aerospace Structures | Composites | — | 0 | 0 | — | — | — |
| Biology | Cells | — | 0 | 0 | — | — | — |
| Biology | Genetics | — | 0 | 0 | — | — | — |
| Biology | Metabolism | — | 0 | 0 | — | — | — |
| Biology | Physiology | — | 0 | 0 | — | — | — |
| Biomechanics | Forces in tissues | — | 0 | 0 | — | — | — |
| Biomechanics | Joint mechanics | — | 0 | 0 | — | — | — |
| Biomechanics | Biofluid mechanics | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Sensors | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Amplifiers | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Biopotentials | — | 0 | 0 | — | — | — |
| Biomedical Instrumentation | Filtering | — | 0 | 0 | — | — | — |
| Biomaterials | Biocompatibility | — | 0 | 0 | — | — | — |
| Biomaterials | Polymers | — | 0 | 0 | — | — | — |
| Biomaterials | Implants | — | 0 | 0 | — | — | — |
| Medical Imaging | X-ray | — | 0 | 0 | — | — | — |
| Medical Imaging | MRI | — | 0 | 0 | — | — | — |
| Medical Imaging | Ultrasound | — | 0 | 0 | — | — | — |
| Medical Imaging | Reconstruction | — | 0 | 0 | — | — | — |
| Systems Engineering | Requirements | — | 0 | 0 | — | — | — |
| Systems Engineering | Architecture | — | 0 | 0 | — | — | — |
| Systems Engineering | Trade studies | — | 0 | 0 | — | — | — |
| Systems Engineering | Reliability | — | 0 | 0 | — | — | — |
| Operations Research | Linear programming | — | 0 | 0 | — | — | — |
| Operations Research | Integer programming | — | 0 | 0 | — | — | — |
| Operations Research | Queues | — | 0 | 0 | — | — | — |
| Operations Research | Simulation | — | 0 | 0 | — | — | — |
| Quality Engineering | Control charts | — | 0 | 0 | — | — | — |
| Quality Engineering | Process capability | — | 0 | 0 | — | — | — |
| Quality Engineering | Experimental design | — | 0 | 0 | — | — | — |
| Supply Chain | Inventory | — | 0 | 0 | — | — | — |
| Supply Chain | Forecasting | — | 0 | 0 | — | — | — |
| Supply Chain | Scheduling | — | 0 | 0 | — | — | — |
| Supply Chain | Logistics | — | 0 | 0 | — | — | — |
| Human Factors | Ergonomics | — | 0 | 0 | — | — | — |
| Human Factors | Human performance | — | 0 | 0 | — | — | — |
| Human Factors | Interface design | — | 0 | 0 | — | — | — |
| Robotics | Kinematics | — | 0 | 0 | — | — | — |
| Robotics | Dynamics | — | 0 | 0 | — | — | — |
| Robotics | Trajectory planning | — | 0 | 0 | — | — | — |
| Robotics | Feedback | — | 0 | 0 | — | — | — |
| Robotics | Localization | — | 0 | 0 | — | — | — |
| Mechatronics | Sensors | — | 0 | 0 | — | — | — |
| Mechatronics | Actuators | — | 0 | 0 | — | — | — |
| Mechatronics | Microcontrollers | — | 0 | 0 | — | — | — |
| Mechatronics | Control | — | 0 | 0 | — | — | — |
| Composite Materials | Lamina mechanics | — | 0 | 0 | — | — | — |
| Composite Materials | Laminate theory | — | 0 | 0 | — | — | — |
| Composite Materials | Failure | — | 0 | 0 | — | — | — |
| Metallurgy | Phase transformations | — | 0 | 0 | — | — | — |
| Metallurgy | Heat treatment | — | 0 | 0 | — | — | — |
| Metallurgy | Corrosion | — | 0 | 0 | — | — | — |
| Polymer Engineering | Polymer structure | — | 0 | 0 | — | — | — |
| Polymer Engineering | Rheology | — | 0 | 0 | — | — | — |
| Polymer Engineering | Processing | — | 0 | 0 | — | — | — |
| Nuclear Physics | Nuclear structure | — | 0 | 0 | — | — | — |
| Nuclear Physics | Decay | — | 0 | 0 | — | — | — |
| Nuclear Physics | Reactions | — | 0 | 0 | — | — | — |
| Reactor Engineering | Neutron transport | — | 0 | 0 | — | — | — |
| Reactor Engineering | Criticality | — | 0 | 0 | — | — | — |
| Reactor Engineering | Reactor kinetics | — | 0 | 0 | — | — | — |
| Radiation Protection | Dose | — | 0 | 0 | — | — | — |
| Radiation Protection | Shielding | — | 0 | 0 | — | — | — |
| Radiation Protection | Detection | — | 0 | 0 | — | — | — |
| Geology | Minerals | — | 0 | 0 | — | — | — |
| Geology | Rock mechanics | — | 0 | 0 | — | — | — |
| Geology | Stratigraphy | — | 0 | 0 | — | — | — |
| Mining Engineering | Mine planning | — | 0 | 0 | — | — | — |
| Mining Engineering | Rock excavation | — | 0 | 0 | — | — | — |
| Mining Engineering | Ventilation | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Reservoirs | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Drilling | — | 0 | 0 | — | — | — |
| Petroleum Engineering | Production | — | 0 | 0 | — | — | — |
| Renewable Energy | Solar | — | 0 | 0 | — | — | — |
| Renewable Energy | Wind | — | 0 | 0 | — | — | — |
| Renewable Energy | Storage | — | 0 | 0 | — | — | — |
| Renewable Energy | Grid integration | — | 0 | 0 | — | — | — |
| Energy Systems | Energy balances | — | 0 | 0 | — | — | — |
| Energy Systems | Efficiency | — | 0 | 0 | — | — | — |
| Energy Systems | Storage | — | 0 | 0 | — | — | — |
| Energy Systems | Economics | — | 0 | 0 | — | — | — |
| Acoustics | Sound waves | — | 0 | 0 | — | — | — |
| Acoustics | Resonance | — | 0 | 0 | — | — | — |
| Acoustics | Impedance | — | 0 | 0 | — | — | — |
| Computational Physics | Numerical models | — | 0 | 0 | — | — | — |
| Computational Physics | Monte Carlo | — | 0 | 0 | — | — | — |
| Computational Physics | Simulation | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Likelihood | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Sufficiency | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Estimation | — | 0 | 0 | — | — | — |
| Mathematical Statistics | Asymptotics | — | 0 | 0 | — | — | — |
| Information Theory | Entropy | — | 0 | 0 | — | — | — |
| Information Theory | Mutual information | — | 0 | 0 | — | — | — |
| Information Theory | Channel capacity | — | 0 | 0 | — | — | — |
| Parallel Computing | Concurrency | — | 0 | 0 | — | — | — |
| Parallel Computing | Parallel algorithms | — | 0 | 0 | — | — | — |
| Parallel Computing | GPU computing | — | 0 | 0 | — | — | — |
| Distributed Systems | Consensus | — | 0 | 0 | — | — | — |
| Distributed Systems | Replication | — | 0 | 0 | — | — | — |
| Distributed Systems | Fault tolerance | — | 0 | 0 | — | — | — |
| Computer Vision | Image filters | — | 0 | 0 | — | — | — |
| Computer Vision | Features | — | 0 | 0 | — | — | — |
| Computer Vision | Geometry | — | 0 | 0 | — | — | — |
| Computer Vision | Recognition | — | 0 | 0 | — | — | — |
| Natural Language Processing | Tokenization | — | 0 | 0 | — | — | — |
| Natural Language Processing | Language models | — | 0 | 0 | — | — | — |
| Natural Language Processing | Attention | — | 0 | 0 | — | — | — |
| Engineering Design | Requirements | — | 0 | 0 | — | — | — |
| Engineering Design | Prototyping | — | 0 | 0 | — | — | — |
| Engineering Design | Verification | — | 0 | 0 | — | — | — |
| Engineering Design | Tradeoffs | — | 0 | 0 | — | — | — |
| Surveying | Coordinates | — | 0 | 0 | — | — | — |
| Surveying | Leveling | — | 0 | 0 | — | — | — |
| Surveying | Measurement error | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Soil water | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Irrigation | — | 0 | 0 | — | — | — |
| Agricultural Engineering | Machinery | — | 0 | 0 | — | — | — |
| Food Engineering | Heat processing | — | 0 | 0 | — | — | — |
| Food Engineering | Mass transfer | — | 0 | 0 | — | — | — |
| Food Engineering | Food safety | — | 0 | 0 | — | — | — |
