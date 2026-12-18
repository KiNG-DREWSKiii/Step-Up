# Development log

## Baseline and migration

Started from 2136bca. Compared the extracted curriculum and every original problem object against the embedded data in Chromium before editing prompts. Preserved IDs, step order, accepted answers, storage key, difficulty filters, search aliases, Think first, hints, review, progress and all seven original SVG models. The former single-file distribution now requires index.html and src/ together.

## Mathematical review

Derived solution keys for the 43 original families. Checked 501 moves and clarified the assumptions listed in [VERIFY.md](VERIFY.md). Added separate symbolic checks and tests of the curriculum map, exercise identity and choices.

## New guided sequence

| ID | Course | Reasoning objective |
| --- | --- | --- |
| 151 | Statistics | Distinguish a sample mean from its sampling variability |
| 152 | Machine Learning | Derive the least-squares intercept and evaluate a held-out observation |
| 153 | Optimization | Decide when overshoot still leads to convergence |
| 154 | Real Analysis | Turn geometric decay into a strict epsilon bound |
| 155 | Numerical Methods | Distinguish stability from physical fidelity in an Euler approximation |
| 156 | PDEs | Reduce a heat mode to an amplitude equation and compute its half-life |

Interactive loss, iteration and rod plots use the same slider behavior as the original models. Moving a slider preserves its focus and updates the graph and accessible numerical readout.

## Release checks and remaining coverage

The browser suite exercises all choices along the accepted paths, verifies every model renders, changes sliders, reloads saved progress and retries a missed move. Local checks cover a narrow viewport and desktop Chromium. The CI workflow uses the hosted Chrome executable because the original installer did not support the default runner OS.

Ninety mapped courses still have no exercises. The new courses each have one worked problem. A useful next pass would add transfer problems with different parameters and boundary conditions, especially divergent iterations, and check whether students can choose a method without a prompted first step.

## Phase 4 · Intelligent mathematical practice

Work continued from 709a83a on development/reasoning. The earlier entries describe the library at that point. [The inventory](INVENTORY.md) names every template, its course, unit, prerequisite, level, visual model, route count and test key.

### Coverage and counting

| Measure | Preserved library | Generated practice | Combined |
| --- | ---: | ---: | ---: |
| Courses with exercises | 35 | 33 | 43 |
| Course-unit pairs | 46 | 95 | 116 |
| Exercise records or seeded prompts | 156 | 2,575 | 2,731 |
| Visual models | 10 | 15 | 25 |

The map still contains 16 disciplines, 125 courses and 527 units. The combined totals count course and unit overlaps once. An exercise count includes related numerical variants. A structure count uses one authored reasoning task per template, identified by its mathematical goal and decision sequence. For example, the integral of a logarithm, a repeated reduction on a half-line, and a cyclic integral requiring simultaneous equations involve different decisions. Two solutions to the same integral count once. Some structures overlap familiar library topics.

| Level | Templates | Validated seeds | Basis for classification |
| --- | ---: | ---: | --- |
| Foundation | 8 | 200 | One operation after identifying a rule |
| Application | 39 | 975 | A familiar setup and calculation |
| Intermediate | 37 | 925 | Combine operations, choose a representation or check a condition |
| Exam | 15 | 375 | Coordinate several steps or a physical model with constraints |
| Mastery | 4 | 100 | Recover a coupled relation, classify poles, establish a stability threshold or reason about an inverse response |

The 103 templates each produce 25 distinct statements. The automated sweep checks 5,900 worked answers across all paths, excluding strategy selection. These are 2,575 generated exercises, not 2,575 distinct concepts. The level describes the intended reasoning demand. Difficulty has not been calibrated on student performance.

### Learning design

Open Practice from the header or choose a generated skill inside a course unit. Select a skill and seed for a reproducible problem. Mixed practice rotates skills using the available pool and decision history. Choices shuffle independently. A seed alone does not identify a mixed session.

- Guided Practice asks for a general approach, then checks the selected route move by move. Independent Practice retains the approach decision and replaces subsequent choices with typed values or expressions.
- Find the Error introduces one incorrect rule or result into an otherwise worked sequence. Technique Selection isolates recognition. A worked solution is available after completion.
- Exam Mode runs three exercises. The first allows assistance, the second removes hints and the toolkit, and the last asks only for the final result. Only unassisted first decisions score. A specific skill stays fixed across three seeds. Mixed exams can include several skills.
- Visual Challenges check a parameter chosen on a keyboard-operable slider. Review reopens the missed decision and reconstructs prior steps. An unassisted correct first try clears that decision. Each skill can retain several pending decisions, keeping the latest example per decision.
- Seven branching structures cover substitution versus direct primitives, area by shells versus squared radius, work by potential versus parameterization, Green’s theorem versus a boundary integral, elimination versus substitution, conditional draws versus counting pairs, and current balance versus series resistance. A branch records the accepted method and preserves its trail through completion.

Calculus practice includes limits, slopes, antiderivatives, Riemann sums, substitution, single, repeated and cyclic integration by parts, partial fractions with and without polynomial division, power reduction, trigonometric substitution, improper tails and nested substitutions. Other mathematics includes vector calculus, linear systems and eigenvectors, ODEs, probability, estimation, graphs, iterative methods and residues. Engineering and computing include analog and digital circuits, Fourier power, pulse overlap, aliasing, feedback, communications, energy balances, wavefunctions, recursion, data structures, optimization and backpropagation.

### Models and feedback

The new models illustrate right rectangles, Taylor truncation, vector divergence, polar mass, eigenvector alignment, Laplace poles, pole-zero placement, binomial probability, gradient descent, capacitor discharge, pulse convolution, harmonic reconstruction, Bode magnitude, a line-charge field and quantum probability density. Each uses the active parameters. Some tasks ask for a probe position and others require matching a target or reading a relationship. The original models remain in Learn.

Practice stores first decisions separately under `stepup-practice-v1`. Existing `stepup-rebuild-v3` keys and library XP are unchanged. The score uses 40% first-attempt accuracy, 20% unassisted typed accuracy, 20% unassisted recognition, 10% delayed recall and 10% hint-free decisions. Missing measures contribute zero. Multiply by min(1, decisions/5) and 0.95 raised to elapsed days. A return after 24 hours supplies a recall observation. The dashboard shows individual measures. Recommendations consider pending misses, linked prerequisites after repeated misses, delayed recall, unsupported independent work and the next available difficulty. These are heuristics, not grades.

### Verification and limits

Local results include 11 passing Node tests, 61 preserved symbolic checks, 600 generated symbolic checks and the Chromium suite described in [VERIFY.md](VERIFY.md). The GitHub workflow runs the same suites. Deployment remains restricted to main. This branch does not publish or merge itself.

- Eighty-two mapped courses remain without exercises. Many supported units have one structure. Four Mastery structures provide limited transfer practice.
- The two-parameter grid is finite. Some parameters change only the context or an intermediate value. For instance, a normalized eigenfunction’s peak density can stay the same across modes. The typed grader handles a bounded grammar. It does not prove arbitrary symbolic identities or validate free-form proofs.
- Strategy and misconception text is authored. Some secondary distractors use generic sign, factor or counting errors. Automated tests do not certify that every distractor diagnoses a unique misconception.
- Alternative paths fork at strategy selection. Later transformations follow the selected path. The learner model covers generated practice only. Its retention estimate and manually linked prerequisites need classroom evaluation.
- Progress is browser-local. There is no synchronization or recovery after site data is cleared. Chromium at desktop and mobile widths was exercised, with no live device, screen reader or cross-browser study.

### Recommended next priorities

1. Pilot recognition and delayed transfer with students. Review high-miss choices and calibrate the four Mastery families before expanding difficulty labels.
2. Add later branch points, especially substitutions after partial fractions and stability analysis with competing methods. Expand domain-aware algebra and units with negative test cases.
3. Add independent derivations for remaining numerical reference families, more physical boundary cases, and transfer problems in the sparsest units. Test touch and assistive technology on actual devices.
