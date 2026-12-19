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

## Phase 10 instructional coverage

Each lesson has a separate worked example and a [reference calculation](lesson-verification.json). A link means that the lesson teaches a relevant technique. It does not certify complete instruction for the entire unit. Instructor review is pending for every lesson.

| Course | Linked structures including capstones | Skills without lessons |
| --- | ---: | --- |
| Calculus I | 0 / 6 | removable, splice, chain, tangent, primitive, rectangles |
| Calculus II | 15 / 15 | — |
| Calculus III | 0 / 7 | dot, directional, triangle, divergence, work, circulation, polar |
| Linear Algebra | 7 / 7 | — |
| Differential Equations | 8 / 8 | — |
| Probability | 0 / 4 | ordered, draws, waiting, binomial |
| Statistics | 0 / 3 | variance, z-score, posterior |
| Discrete Mathematics | 0 / 3 | union, bipartite, recurrence |
| Numerical Methods | 0 / 3 | newton, interpolation, quadrature |
| Complex Analysis | 0 / 2 | conjugate, residue |
| Optimization | 0 / 1 | gradient |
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
| Physics III: Waves and Optics | 0 / 2 | interference, lens |
| Quantum Mechanics | 0 / 2 | wavefunction, expectation |
| Programming I | 0 / 4 | remainder, stride, indexing, recursive |
| Data Structures | 4 / 4 | — |
| Algorithms | 6 / 6 | — |
| Computer Architecture | 0 / 3 | signed, pipeline, cache |
| Machine Learning | 0 / 3 | logit, backprop, fscore |
| Fluid Mechanics | 0 / 1 | bernoulli |

| Lesson | Version | Practice links in order |
| --- | --- | --- |
| [Change the variable](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/substitution) | 1 | substitution, nested, logparts, odd-sine |
| [Move a derivative](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/parts) | 1 | parts, logparts, repeated, cyclic, improper |
| [Reduce a polynomial in stages](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/repeated) | 1 | repeated, parts |
| [When an integral returns](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/cyclic) | 1 | cyclic |
| [Split a rational expression](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/fractions) | 1 | fractions, division, reciprocal, cascade, zero, summit-dose |
| [Divide before decomposing](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/division) | 1 | division, fractions |
| [Choose a trigonometric identity](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/identity) | 1 | half-angle, odd-sine |
| [Combine substitution and parts](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/combined) | 1 | logparts, improper |
| [Test an infinite tail](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/tail) | 1 | tail, improper, summit-dose |
| [Separate equilibrium and transient](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/forcing) | 1 | forcing, modes, summit-ramp, discharge |
| [Separate variables safely](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/separation) | 1 | blowup, reciprocal |
| [Find the natural modes](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/modes) | 1 | oscillator, double-root |
| [Read a causal transform](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/laplace) | 1 | laplace, cascade |
| [See the directions that survive](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/eigen) | 1 | eigendirection, basis, summit-mix |
| [Find the closest point on a line](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/projection) | 1 | projection |
| [Account for every branch](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/node) | 1 | node, ohm, loading, summit-charge |
| [Follow a circuit transient](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/storage) | 1 | discharge, inductive, summit-charge |
| [Why different waves separate](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/harmonics) | 1 | harmonics, summit-filter |
| [Read a filter as a rotation](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/phase) | 1 | phase, summit-filter |
| [Choose a Gaussian surface](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/flux) | 1 | flux, sphere, summit-field |
| [Separate impact from motion](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/momentum) | 1 | collision, impact, summit-cart, trajectory |
| [Keep the cheapest valid path](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/routing) | 1 | routing, summit-network |
| [Choose a sufficient state](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/knapsack) | 1 | knapsack, greedy, summit-network |
| [Match a function near a point](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/taylor) | 1 | taylor |
| [Choose a branch for a radical](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/radical) | 1 | trig-sub |
| [Eliminate without losing solutions](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/elimination) | 1 | elimination |
| [Measure oriented area](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/area) | 1 | area |
| [Find the greatest stretch](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/singular) | 1 | singular |
| [Slide one signal past another](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/overlap) | 1 | overlap, shift |
| [Recognize indistinguishable samples](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/alias) | 1 | alias |
| [Connect wave speed and wavelength](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/propagation) | 1 | propagation |
| [Turn circulation into surface flux](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/stokes) | 1 | stokes |
| [Measure rotational leverage](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/torque) | 1 | torque |
| [Count the disorder](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/inversions) | 1 | inversions |
| [Prove a running total](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/prefix) | 1 | prefix |
| [Track the oldest waiting item](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/fifo) | 1 | fifo |
| [Count levels in a perfect tree](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/tree) | 1 | tree |
| [Follow a circular probe sequence](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/probing) | 1 | probing |
| [Pay for future stack removals](https://king-drewskiii.github.io/Step-Up/phase-10/#/lesson/amortized) | 1 | amortized |

Interactive illustrations accompany substitution, fractions, storage, forcing, tail, phase, harmonics and eigen. Other modules use text and mathematical notation. Selected fixed exercise types also link to lessons through the mapping in src/ui/concepts.js. Fixed-only units have no guaranteed instructional coverage.

## Phase 10 question-only verification

**reference grid** (87) — removable, splice, chain, tangent, primitive, rectangles, nested, dot, directional, triangle, divergence, work, circulation, blowup, oscillator, laplace, ordered, draws, waiting, binomial, variance, z-score, posterior, union, bipartite, recurrence, newton, interpolation, quadrature, conjugate, residue, gradient, polar, loading, discharge, inductive, impedance, resonance, diode, saturation, inverter, adder, counter, closed-loop, routh, gain, wye, per-unit, sidebands, capacity, lagrange, stored, induction, carnot, entropy, interference, lens, wavefunction, expectation, zero, remainder, stride, indexing, recursive, fifo, tree, probing, knapsack, signed, pipeline, cache, logit, backprop, fscore, bernoulli, logparts, odd-sine, improper, reciprocal, double-root, modes, cascade, phase, sphere, impact, greedy, amortized.
**printed prompt + reference grid** (40) — substitution, parts, repeated, cyclic, fractions, division, half-angle, trig-sub, tail, taylor, elimination, area, eigendirection, projection, singular, forcing, ohm, node, overlap, harmonics, alias, flux, propagation, trajectory, collision, torque, inversions, routing, shift, prefix, basis, stokes, summit-dose, summit-ramp, summit-mix, summit-filter, summit-charge, summit-field, summit-cart, summit-network.
