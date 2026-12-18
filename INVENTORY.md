# Generated exercise inventory

Rebuild with `node tests/practice/inventory.mjs > INVENTORY.md` after running the validation suites. Each row has 25 seeds numbered 0–24. Routes and practice modes do not increase the exercise count.

- Generated coverage spans 33 courses and 95 course-unit pairs.
- Library coverage spans 35 courses and 46 course-unit pairs.
- Combined coverage spans 43 courses and 116 course-unit pairs.
- 103 structures yield 2575 generated prompts.
- 7 structures have two routes. Across all seeds there are 5900 worked moves counting both routes and excluding method selection.

| Difficulty | Structures | Exercises |
| --- | ---: | ---: |
| Foundation | 8 | 200 |
| Application | 39 | 975 |
| Intermediate | 37 | 925 |
| Exam | 15 | 375 |
| Mastery | 4 | 100 |

| Course | Unit | Skill | Level | Prerequisite | Model | Routes | Reference key |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| Calculus I | Limits | Removable limits | Application | Factoring | — | 1 | `removable` |
| Calculus I | Continuity | Continuity at a junction | Intermediate | One-sided limits | — | 1 | `splice` |
| Calculus I | Derivatives | Chain rule | Foundation | Powers | — | 1 | `chain` |
| Calculus I | Applications of derivatives | Tangent intercept | Intermediate | Linear equations | — | 1 | `tangent` |
| Calculus I | Integration fundamentals | Polynomial antiderivatives | Foundation | Powers | — | 1 | `primitive` |
| Calculus I | Integration fundamentals | Right Riemann sums | Application | Arithmetic series | riemann | 1 | `rectangles` |
| Calculus II | Substitution | Substitution with bounds | Application | Chain rule | — | 2 | `substitution` |
| Calculus II | Integration by parts | Integration by parts | Intermediate | Product rule | — | 1 | `parts` |
| Calculus II | Integration by parts | Repeated integration by parts | Exam | Product rule | — | 1 | `repeated` |
| Calculus II | Integration by parts | Cyclic integration by parts | Mastery | Product rule | — | 1 | `cyclic` |
| Calculus II | Partial fractions | Partial fractions | Intermediate | Logarithms | — | 1 | `fractions` |
| Calculus II | Partial fractions | Division before partial fractions | Exam | Polynomial division | — | 1 | `division` |
| Calculus II | Trigonometric integrals | Power reduction | Application | Trigonometry | — | 1 | `half-angle` |
| Calculus II | Trigonometric integrals | Trigonometric substitution | Intermediate | Pythagorean identity | — | 1 | `trig-sub` |
| Calculus II | Improper integrals | Improper power integrals | Intermediate | Negative powers | — | 1 | `tail` |
| Calculus II | Substitution | Nested substitution | Exam | Logarithms | — | 1 | `nested` |
| Calculus II | Power series | Maclaurin polynomials | Intermediate | Derivatives | taylor | 1 | `taylor` |
| Calculus III | Vectors | Dot product | Foundation | Vector components | — | 1 | `dot` |
| Calculus III | Partial derivatives | Directional derivatives | Application | Unit vectors | — | 1 | `directional` |
| Calculus III | Multiple integrals | Triangular regions | Intermediate | Iterated integration | — | 1 | `triangle` |
| Calculus III | Vector fields | Divergence | Application | Partial derivatives | field | 1 | `divergence` |
| Calculus III | Line integrals | Work along a path | Exam | Chain rule | — | 2 | `work` |
| Calculus III | Integral theorems | Green’s theorem | Exam | Partial derivatives | — | 2 | `circulation` |
| Linear Algebra | Linear systems | Two linear equations | Application | Linear equations | — | 2 | `elimination` |
| Linear Algebra | Matrices | Area by determinant | Foundation | Determinants | — | 1 | `area` |
| Linear Algebra | Eigenvalues | Eigenvector directions | Intermediate | Matrix products | eigen | 1 | `eigendirection` |
| Linear Algebra | Orthogonality | Orthogonal projection | Application | Dot products | — | 1 | `projection` |
| Linear Algebra | SVD | Rank-one singular values | Intermediate | Orthogonality | — | 1 | `singular` |
| Differential Equations | Separable equations | Finite-time blow-up | Intermediate | Separation | — | 1 | `blowup` |
| Differential Equations | Linear first-order equations | Forced first-order equations | Intermediate | Linear equations | — | 1 | `forcing` |
| Differential Equations | Second-order equations | Harmonic oscillators | Exam | Trigonometry | — | 1 | `oscillator` |
| Differential Equations | Laplace transforms | Laplace transforms | Application | Exponential decay | pole | 1 | `laplace` |
| Probability | Counting | Ordered selections | Application | Counting | — | 1 | `ordered` |
| Probability | Conditional probability | Sampling without replacement | Intermediate | Conditional probability | — | 2 | `draws` |
| Probability | Expectation | Geometric waiting time | Intermediate | Independence | — | 1 | `waiting` |
| Probability | Distributions | Binomial counts | Application | Independence | distribution | 1 | `binomial` |
| Statistics | Estimation | Sample variance | Application | Sample mean | — | 1 | `variance` |
| Statistics | Hypothesis testing | Standardized means | Intermediate | Variance | — | 1 | `z-score` |
| Statistics | Bayesian inference | Beta posterior prediction | Intermediate | Conditional probability | — | 1 | `posterior` |
| Discrete Mathematics | Sets | Inclusion and exclusion | Foundation | Counting | — | 1 | `union` |
| Discrete Mathematics | Graphs | Bipartite graph edges | Application | Counting | — | 1 | `bipartite` |
| Discrete Mathematics | Recurrences | Affine recurrences | Exam | Geometric series | — | 1 | `recurrence` |
| Numerical Methods | Root finding | Newton’s method | Application | Tangents | — | 1 | `newton` |
| Numerical Methods | Interpolation | Linear interpolation | Application | Linear equations | — | 1 | `interpolation` |
| Numerical Methods | Numerical integration | Trapezoidal error | Intermediate | Polynomials | — | 1 | `quadrature` |
| Complex Analysis | Complex arithmetic | Complex division | Foundation | Complex arithmetic | — | 1 | `conjugate` |
| Complex Analysis | Residues | Double-pole residues | Mastery | Contour integration | — | 1 | `residue` |
| Optimization | Gradient methods | Gradient descent | Exam | Quadratics | descent | 1 | `gradient` |
| Calculus III | Multiple integrals | Polar area and the Jacobian | Exam | Change of variables | polar | 2 | `polar` |
| Circuits I | Ohm law | Ohm’s law | Foundation | Unit conversion | — | 1 | `ohm` |
| Circuits I | Nodal analysis | Node voltage | Application | Kirchhoff laws | — | 2 | `node` |
| Circuits I | Thevenin and Norton | Maximum power transfer | Intermediate | Thévenin equivalent | — | 1 | `loading` |
| Circuits I | RC circuits | Capacitor discharge | Intermediate | Exponential decay | circuit | 1 | `discharge` |
| Circuits I | RL circuits | Initial inductor slope | Application | Differential equations | — | 1 | `inductive` |
| Circuits II | Impedance | Series impedance | Application | Complex numbers | — | 1 | `impedance` |
| Circuits II | RLC circuits | Series resonance | Application | Reactance | — | 1 | `resonance` |
| Electronics I | Diodes | Diode load line | Application | Kirchhoff laws | — | 1 | `diode` |
| Electronics I | MOSFET bias | MOSFET saturation | Exam | Inequalities | — | 1 | `saturation` |
| Electronics II | Operational amplifiers | Inverting amplifiers | Application | Feedback | — | 1 | `inverter` |
| Signals and Systems | Convolution | Pulse convolution | Intermediate | Intervals | overlap | 1 | `overlap` |
| Signals and Systems | Fourier series | Fourier mean power | Intermediate | Orthogonality | fourier | 1 | `harmonics` |
| Signals and Systems | Sampling | Sampling and aliasing | Application | Frequency folding | — | 1 | `alias` |
| Digital Logic | Combinational logic | Adder width | Application | Binary arithmetic | — | 1 | `adder` |
| Digital Logic | Counters | Modulo counters | Application | Modular arithmetic | — | 1 | `counter` |
| Control Systems | Transfer functions | Closed-loop poles | Intermediate | Feedback | — | 1 | `closed-loop` |
| Control Systems | Stability | Routh stability | Mastery | Polynomial roots | — | 1 | `routh` |
| Control Systems | Bode plots | Bode magnitude | Intermediate | Complex modulus | bode | 1 | `gain` |
| Power Systems | Three-phase systems | Three-phase power | Application | Phasors | — | 1 | `wye` |
| Power Systems | Per-unit analysis | Per-unit impedance | Application | Unit conversion | — | 1 | `per-unit` |
| Communication Systems | Modulation | Modulation sidebands | Application | Trigonometry | — | 1 | `sidebands` |
| Communication Systems | Digital communications | Channel capacity | Intermediate | Logarithms | — | 1 | `capacity` |
| Electromagnetics | Electrostatics | Line-charge fields | Intermediate | Gauss law | electric | 1 | `flux` |
| Electromagnetics | Plane waves | Waves in dielectrics | Application | Wave speed | — | 1 | `propagation` |
| Physics I: Mechanics | Kinematics | Projectile apex | Application | Kinematics | — | 1 | `trajectory` |
| Physics I: Mechanics | Momentum | Inelastic collisions | Intermediate | Momentum | — | 1 | `collision` |
| Physics I: Mechanics | Rotation | Torque and rotation | Application | Cross products | — | 1 | `torque` |
| Classical Mechanics | Lagrangian mechanics | Euler–Lagrange equation | Exam | Partial derivatives | — | 1 | `lagrange` |
| Physics II: Electricity and Magnetism | Capacitance | Capacitor energy | Application | Capacitors | — | 1 | `stored` |
| Physics II: Electricity and Magnetism | Induction | Faraday’s law | Intermediate | Magnetic flux | — | 1 | `induction` |
| Thermodynamics | Cycles | Carnot work | Intermediate | Absolute temperature | — | 1 | `carnot` |
| Thermodynamics | Entropy | Isothermal entropy | Application | Logarithms | — | 1 | `entropy` |
| Physics III: Waves and Optics | Interference | Double-slit interference | Application | Geometry | — | 1 | `interference` |
| Physics III: Waves and Optics | Geometric optics | Thin lenses | Intermediate | Reciprocals | — | 1 | `lens` |
| Quantum Mechanics | Wavefunctions | Wavefunction normalization | Intermediate | Normalization | quantum | 1 | `wavefunction` |
| Quantum Mechanics | Operators | Energy expectation | Intermediate | Probability | — | 1 | `expectation` |
| Control Systems | Transfer functions | Inverse response from a right-half-plane zero | Mastery | Laplace transforms | zero | 1 | `zero` |
| Programming I | Variables | Integer remainder | Foundation | Integer division | — | 1 | `remainder` |
| Programming I | Control flow | Loop iteration count | Application | Integer division | — | 1 | `stride` |
| Programming I | Arrays | Row-major addressing | Application | Arrays | — | 1 | `indexing` |
| Programming I | Recursion | Recursive evaluation | Intermediate | Recursion | — | 1 | `recursive` |
| Data Structures | Stacks and queues | FIFO queues | Application | Queues | — | 1 | `fifo` |
| Data Structures | Trees | Perfect trees | Intermediate | Geometric series | — | 1 | `tree` |
| Data Structures | Hash tables | Linear probing | Intermediate | Modular arithmetic | — | 1 | `probing` |
| Algorithms | Sorting | Inversion count | Intermediate | Ordering | — | 1 | `inversions` |
| Algorithms | Dynamic programming | 0/1 knapsack | Exam | Optimization | — | 1 | `knapsack` |
| Algorithms | Graph algorithms | Shortest paths | Exam | Graphs | — | 1 | `routing` |
| Computer Architecture | Binary arithmetic | Two’s complement | Application | Binary arithmetic | — | 1 | `signed` |
| Computer Architecture | Pipelines | Pipeline latency | Application | Counting | — | 1 | `pipeline` |
| Computer Architecture | Caches | Cache indexing | Intermediate | Integer division | — | 1 | `cache` |
| Machine Learning | Classification | Log odds | Intermediate | Odds | — | 1 | `logit` |
| Machine Learning | Neural networks | Backpropagation | Exam | Chain rule | — | 1 | `backprop` |
| Machine Learning | Evaluation | F1 score | Application | Fractions | — | 1 | `fscore` |
| Fluid Mechanics | Bernoulli equation | Bernoulli pressure | Exam | Energy | — | 1 | `bernoulli` |
