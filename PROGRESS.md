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

## Phase 5

Development started from 374ff1f on development/reasoning. The baseline inventory reproduced exactly. Before edits, the 11 Node tests, library and generated symbolic suites, and the Chromium regression all passed. Phase 4 entries above are historical.

### Results

| Measure | Phase 4 | Phase 5 |
| --- | ---: | ---: |
| Generated structures | 103 | 119 |
| Generated prompts | 2,575 | 2,975 |
| Preserved exercises | 156 | 156 |
| Courses with any practice | 43 | 43 |
| Course-unit pairs with practice | 116 | 119 |
| Two-route structures | 7 | 30 |
| Visual models across both systems | 25 | 32 |

The catalog remains 125 courses. See [INVENTORY.md](INVENTORY.md) for the 33 courses and 100 units with generated practice, item estimates, prerequisites, tags and difficulty breakdown. A seed changes the data within a structure. A route, replay, mode or assignment does not add another exercise.

### Pilot sequences

Practice → Paths offers ten sequences across the pilot disciplines. Each step offers guided or typed practice, plus a visual task where available. The sequences include Circuits I and II separately, and Data Structures and Algorithms separately. Practice → Tactics connects 24 motifs to conditions, a misconception, a rule or example identity, and exercises across courses. Every generated skill has at least one tag.

| Area | New reasoning work |
| --- | --- |
| Calculus II | Logarithmic substitution followed by parts, odd sine power reduction, convergence before evaluating a logarithmic tail |
| Differential equations | Reciprocal versus separation for logistic growth, repeated roots with initial velocity, forced and complementary modes |
| Linear algebra | Change of basis to apply a symmetric matrix power, alternate projection and singular value arguments |
| Circuits and signals | Alternative load optimization and admittance solutions, deriving two poles from a differential equation, principal phase, piecewise ramp convolution |
| Electromagnetics | Spherical flux versus radial divergence, Stokes’ theorem on a tilted disk |
| Mechanics | Sticking impact followed by spring compression, energy and relative-motion alternatives |
| Computing | Prefix invariant with counterexample, amortized stack cost, optimal change versus greedy |

The seven added controls cover transformed integration bounds, rotating a phasor, setting a concentric Gaussian radius, projecting a vector, finding a projectile apex, locating spring reversal and tracing a running sum. Existing eigenvector, pole-zero, harmonic and other models remain available.

### Reasoning and analysis

The engine compiles paths into states with justified outgoing edges. Seven existing branches remain. Eleven existing exercises gained a second route. Twelve new exercises share an intermediate decision, branch and rejoin a common final calculation. At these shared states **Other valid next moves** changes the continuation. A wrong answer leaves the student on the same decision. Unverified input can be reformatted without consuming the first attempt.

The analysis panel replays answers, rejected moves, unverified entries and route switches with hint and toolkit usage, first-decision accuracy, independent typed performance and related tactics. A step retry can return to analysis without changing the original result. The comparison cost is the number of authored calculations after strategy selection. An extra calculation is reported as such. The app does not infer that it was pointless or claim an optimal proof. The replay lives in memory until the learner leaves. Rated exercises record a single final decision, show score changes and worked methods, and offer an unrated retry.

### Independent assessment

Practice → Rated uses the first three scored submissions in a course as placement. Only final answers are requested. A gradeable response or explicit pass ends the item. A pending prompt resumes after reload. Hints are freely available in ordinary guided and independent practice. Exam Mode retains its original staged assistance. XP, library completion, first-attempt practice evidence, delayed recall and rating history remain separate.

Course and skill ratings start at 1000 and update separately against the item. The six divisions are Foundation, Intermediate, Advanced, Expert, Master and Grandmaster. Thresholds above Foundation are 1050, 1150, 1250, 1350 and 1500. Placement, a first win, a win above one's previous course estimate and reaching Advanced are recognized. Placement plus 1050 unlocks a stretch target and an independent training recommendation. Materials remain open regardless of rating. The same skill and seed cannot earn credit twice. An ordinary practice opening excludes that variant and cancels an identical pending item. A skill allows three scored decisions per rolling 24 hours. See [VERIFY.md](VERIFY.md#phase-5) for formulas and limitations.

### Local assignments

Practice → Classroom filters generated skills by course, optional unit and inclusive difficulty range. Each record includes an anonymous code, due date and one prompt per selected skill. The code, skill and date determine the seed. Reusing them reproduces the variant, and collisions are possible with only 25 seeds. Due dates are informational. The first completed run records assisted and correct first decisions. The instructor view summarizes completions by skill. Records and scores stay in this browser. A code is not a login. Anyone on the same profile can see the assignments and the same practice and rating history. There is no LMS transport, remote instructor dashboard or cheating detection.

### Pilot protocol and blockers

1. Have an instructor check a sample from each chosen course, including both routes and the smallest and largest seeds. Log the skill key, seed and route for any disputed prompt or grading result.
2. Use separate browser profiles for each participant and only anonymous trial codes. Have students explain an unrated solution aloud, then switch methods and retry a missed decision. Collect unsupported equivalent answers separately from mathematical errors.
3. Run the optional three-item placement without outside help. Compare estimates with an instructor-marked transfer problem on different data. Retest after at least 24 hours. Ask whether the student recognized the tactic before seeing hints. Do not use provisional ratings for grades.
4. Test keyboard-only navigation, screen readers and real touch devices. Review student feedback about notation, graph controls, hint dependence and whether recommendations identify actual weaknesses.
5. Before institutional deployment, establish consent, privacy controls, secure identity and data separation, instructor review and appeal workflows, durable synchronization and a validated assessment model. Calibrate item estimates, divisions and uncertainty with representative data. Broaden intermediate graph choices and proof feedback.

Remaining constraints include 82 courses without practice, limited deep material per unit, a finite seed pool, local data loss if storage is cleared, a bounded grammar, and authored step sequences. Numeric checkpoints do not certify a student's reasoning or free-form proof. A student's independent performance remains self-reported outside the in-app assistance rules.

## Phase 6

Started from d6e5437 on `development/reasoning`. The [release checklist](MVP.md) tracks readiness and remaining review. No main deployment was requested for this phase.

| Commit | Review focus |
| --- | --- |
| ce98c50 | Separate guest and account storage, optional Node/SQLite service, teacher and student authorization, conflict and deletion tests |
| 727ea9d | Step-function logo, theme switch, interactive midpoint sum, five destinations, semester preferences, search, resumable practice and private classes |
| a98473e | Seven Rush decks, parallel assessment forms, practice measures and independent mathematical checks |
| d706634 | End-to-end product journeys, three browser engines and a downloadable branch artifact |
| 57a4422 | Legacy counter migration, same-class privacy, course filtering and current-unit recommendations |

The [first three-engine CI run](https://github.com/KiNG-DREWSKiii/Step-Up/actions/runs/50328015668) passed on d706634. After the migration refinements, all 21 Node tests and the Chromium product journey passed locally. The local WebKit runtime lacked system libraries, so WebKit verification used the Actions environment. The guest snapshot was served through a private Cloud preview on port 3000. Its server returned the Step Up HTML and rejected the backend source path with HTTP 404.

See [deployment](DEPLOYMENT.md) for local setup, [architecture](ARCHITECTURE.md) for storage and trust boundaries, and [pilot protocol](PILOT.md) for interpretation and consent. No real student outcome data, public account service or institutional approval is claimed.

### Phase 6 follow-up

Changed the pilot delay from a start-time estimate to a recorded finish-to-start interval. Profile now offers an independent variant when a skill is due. Existing records without completion timestamps retain their original practice evidence. No assessment, rating or curriculum keys changed.

## Phase 7 · Audit and release preparation

Started from 5e86e9e. Review [the audit](AUDIT.md), [the decision checklist](RELEASE.md), [the protocol](PILOT.md) and [staging instructions](DEPLOYMENT.md). No main deployment or student enrollment.

- c8b552b clarified notation and physical checks, sequenced mixed exams, staged hints and added independent mathematical checks.
- 3c7d2da required two independent variants for milestones, corrected seed progression and distinguished observed ratings from unattempted skills.
- f9f3cdc added a disposable staging service and verified student and instructor isolation.
- 9b81860 simplified student entry, Courses, Practice and Progress. Added automated keyboard, axe and width checks. Fixed the duplicate Practice action caught by the original touch test.
- c956c4a recorded evidence and supplied a printable student guide and feedback sheet.

Local verification passed 25 Node tests, 61 symbolic fixed cases, 24 symbolic families across 25 seeds, physical residuals, branching checks, all 531 fixed moves, the synthetic role test, Chromium and Firefox product journeys, and both the original and expanded accessibility checks. WebKit is covered by GitHub Actions. The personal staging listener returned the demo bootstrap, accepted a synthetic role request with the configured origin and returned 404 for backend source. This does not verify the external proxy path on a participant's device.

## Phase 8 · Academic progression review

Branched from the Phase 7 work at 5cadbb9 with the subsequent deployment checks at e0c6500. The stable site remains at the root. [Open the review build](https://king-drewskiii.github.io/Step-Up/phase-8/).

- Added the editable Academic Passport with degree, specialization, year, course status, topic familiarity and a separate independent evidence record. Recommendations consider current courses first. Prior study and advanced preference allow immediate exam-level practice where available.
- Added optional course, unit and individual checks. Students can resume, leave, reassess on fresh variants, skip a passed sequence or restore skipped skills. The existing rated placement remains separate.
- Connected generated skills through existing prerequisites, named transfer relationships and the tactic catalog. The keyboard-accessible map keeps application evidence separate. The ladder leads from guided choices through typed steps to hidden intermediate work and eight unranked capstones.
- Kept daily puzzles, Rush, practice milestones and rated stretch challenges. Added a course rating record and capstone completion and clean-solution goals. No new runtime services or dependencies.

The review build copies existing guest learning keys on first visit and keeps subsequent writes in a separate browser namespace. It does not migrate classroom assignments or synchronize back to Phase 7. Test guest flows on the same browser and origin to check migration. No changes to main are needed for review.

## Phase 9 · Teaching and verification

Built from 5442271. [Review Phase 9 as a guest](https://king-drewskiii.github.io/Step-Up/phase-9/). The root release and Phase 8 stay separate.

- Replaced two-step generated and fixed hints with four stages. Removed worked answers from retry feedback. Added issue report downloads and a version gate for 127 structures. The question-only audit identified a nondecaying eigenmode. See [VERIFY](VERIFY.md#phase-9).
- Added four opt-in demonstrations with text descriptions and reduced-motion controls. Kept the same navigation and practice entry points. Disclosure panels keep playback, reporting and recovery out of the main solving sequence. The expanded layout audit caught an overflowing file picker on mobile and tablet.
- Guest progress gains an IndexedDB mirror, local recovery, JSON import and offline static practice. Added optional cloud setup, a migration and access-control tests. No real provider credentials or student data are required or deployed.
- Kept ratings, goals, XP and optional streaks unchanged. Rush remains a separate recognition activity. Practice history now distinguishes first attempts on a different structure sharing a tactic after prior work with or without hints. This is exploratory evidence. There are no student learning or motivational outcomes yet.

## Phase 10 · Context and instruction

Built from 094e286 on development/reasoning. [Guest preview](https://king-drewskiii.github.io/Step-Up/phase-10/) · [Route audit](NAVIGATION.md) · [Instructional inventory](INVENTORY.md#phase-10-instructional-coverage)

- Added a shared contextual header, native history, guest draft recovery, direct entry fallbacks and isolated offline storage. Rush now returns to its actual entry point.
- Added optional Learn, Practice and Challenge choices. The 39 modules link to 64 of 127 generated structures, covering the eight pilot banks, the separate Data Structures bank and one Control Systems application. Eight lessons include interactive diagrams. Fixed exercise links are selective.
- Review concept retains the solution trail and marks generated practice as assisted. Rated attempts offer unranked continuation. Placement checks and exam sessions keep their own restrictions.
- Fixed solution route menu order, absolute-value bars splitting logarithms into extra steps and inconsistent access to the ladder after a check reload. Expanded the printed-question checks to 1,000 prompts and added the lesson reference gate.
- Human instructional review, physical device and assistive technology testing, broader fixed lesson links and 87 remaining question-only solver families are outstanding. The public preview contains only static student assets. Production promotion requires separate review.

## Phase 11 · Interactive instruction and goal paths

Started from a9a1e35. [Open the public guest preview](https://king-drewskiii.github.io/Step-Up/phase-11/) · [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-11/#/goals) · [Full coverage audit](INVENTORY.md#phase-11-audit-by-discipline-and-unit) · [Living backlog](ROADMAP.md)

The 39 previous lessons and 23 additions share a self-paced player. Each has an example, a check and linked practice. The 18 reusable explorations include ten mathematical models and eight deterministic traces. They appear in 43 lessons. The other 19 lessons use stepped text and equations. Eight introductory paths reuse the same material. No additional scored problem families, runtime AI, arbitrary code execution or mandatory account were introduced.

### Computing audit

| Sequence | What a learner can do | Remaining gap |
| --- | --- | --- |
| Programming I | Follow value types, integer operations, Boolean conditions, stride, local calls, array addresses and recursive stack frames | Functions has a check and related recursion practice. There is no separate functions bank |
| Data Structures | Trace FIFO behavior, count perfect trees, follow linear probing and reason about amortized stack cost | Lists, heaps and graph representations have no dedicated teaching sequence |
| Algorithms | Search a sorted array, count adjacent swaps, analyze loop cost, compare greedy and subset choices, find shortest routes | Search has fixed exercises. Broader proofs and runnable student code are deferred |
| Computer Architecture | Interpret signed words, calculate pipeline latency, follow address-to-cache mapping | Instruction sets and a dedicated memory unit remain open |
| Operating Systems | Trace a ready queue, vary the quantum and predict completion time | Scheduling is introductory and links to FIFO practice. Processes, concurrency, virtual memory and file systems need instruction |
| Machine Learning | Relate binomial outcomes, log odds, gradients, backpropagation and F₁ | Linear models has an existing fixed exercise. Training a complete model on data is outside this sequence |

The [unit matrix](INVENTORY.md#phase-11-audit-by-discipline-and-unit) distinguishes 527 mapped units from 61 with linked lessons, 119 with bank exercises, 100 with independent generated practice and 49 with lesson labs. The 408 units without bank exercises include some lesson-only introductions. A path is a suggested progression, not a degree or certification.

### Evaluation notes

The navigation regression exposed a collision between instructional state and supervised learning checks. The new data now lives under instruction. The lesson player follows reduced-motion preference changes, and diagram colors now match the input vector and its image. Entering a lesson while rated play is pending requires an explicit choice. Assisted attempts remain distinguishable from clean solves. The repertoire's later-recall label requires two different variants at least a day apart.

The staged guest build completed all eight capstone journeys and followed all 107 quick-review practice links offline. [Verification notes](VERIFY.md#phase-11) explain evidence boundaries. Instructor evaluation, physical touch devices and screen readers remain open. The backlog records dependencies and acceptance criteria for follow-up.

## Phase 12

Starting point 3898e92 on development/reasoning. [Open the guest preview](https://king-drewskiii.github.io/Step-Up/phase-12/). The preview reads the latest initialized earlier guest generation once, then stores its own changes. The previous site retains its own progress. Export before changing devices or clearing storage.

### From a question to independent practice

1. Open Courses → Learning paths → Artificial intelligence fundamentals. Skip familiar material or start with affine functions. The 14 lessons connect derivatives and log coordinates to vectors, matrices, probability, spread, regression, loss, descent, classification and backpropagation.
2. At Fit a line, review the smallest unfamiliar dependency. Predict the slope, then open Explore and vary it. Explain why the best intercept makes the residuals sum to zero. Use Apply to solve a fresh generated problem without hints.
3. Calibrate a probe and test a prediction against a reserved measurement. Explain why one holdout cannot establish reliability. Revisit the generated skill on a different seed after at least 24 hours. Progress → My repertoire separates assisted work from later independent performance.
4. Try the separate transfer set. Ask the learner to justify a method aloud. Only the selected method and numerical answer are machine checked.

### Scope and remaining gaps

The eight existing paths retain their order and allow direct entry. Software development now links decisions, loops, calls, lists, search, sorting, heaps, graph representation and traversal to systems work. Applied mathematics, electronics, robotics, quantitative computing, quantum computing and photonics remain suggested paths of different depth. Quantum gates, multivariable integration sequences, systems concurrency, rigorous complexity proofs and closed-loop design still need work.

Nineteen new lessons bring the library to 81. Twelve new generated structures add 300 prompts. The encyclopedia searches lesson content, aliases, skill IDs and course terms offline. The 19 shared interactive models have 46 lesson links. Nine model families include optional experiments. Four projects offer 16 checked steps in calibration, RC timing, harmonic rejection and tracing insertion sort. Five transfer tasks combine technique selection and numeric prediction. Projects and transfer records carry no Elo or mastery credit.

The [audit](INVENTORY.md#phase-12-audit-by-discipline-and-unit) covers all 527 mapped units. Four meet comprehensive content criteria for specific objectives, 121 have partial support and 402 remain map entries. Regression means fitting a line, sorting means reasoning about adjacent swaps, RC circuits means a first-order response and Fourier series means working with harmonics. None has qualified human sign-off. Of 139 generated structures, 103 have lesson links. A seed is a variant of the same structure. No evidence of learning gain or psychometric calibration is claimed.

## Phase 13

Continued from `1f25001`. [Guest preview](https://king-drewskiii.github.io/Step-Up/phase-13/) · [Course gaps](INVENTORY.md#foundational-courses) · [Instructor review](REVIEW.md).

The map still contains 125 courses and 527 units. The existing content gate now identifies 30 comprehensive objectives, 104 partial units and 393 mapped-only units, compared with 4, 121 and 402. A row covers specific techniques. For example all five Calculus I rows now qualify, yet the sequence does not teach implicit differentiation, the full range of limits or global optimization. No course has been approved as complete. All teaching reviews remain pending.

### Suggested independent journeys

The eight existing paths keep their selection indices. Software development now includes conditional updates, stack reversal and a loop proof. Six new ordered paths can be entered from [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-13/#/goals). Familiar steps may be skipped. Review an unfamiliar term from Start, predict in Explore where available, check both forms, and try an independent variant from Apply. A guided project remains separate from that independent attempt.

| Path | Lessons | Supported journey | Project |
| --- | ---: | --- | --- |
| Calculus foundations | 12 | Ratios, powers and domain through limits, joins, slope and accumulation | [Flow meter](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/meter) |
| Integration and series | 17 | Technique selection, improper limits and geometric tails | [Tracer washout](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/washout) |
| Linear systems and dynamics | 14 | Coordinates, eigenvectors and decoupling | [Thermal modes](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/thermal) |
| Probability and inference | 11 | Conditional sampling, expected returns, intervals and tests | [Inspection](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/inspect) and [drift](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/audit) |
| Circuit analysis | 18 | Resistive networks, mesh and node balances, equivalent sources, RL and RLC behavior | [Loaded source](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/loadline) and [ringing](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/ring) |
| Signals and systems | 19 | Support, convolution, harmonics, transform nulls, poles and strict stability | [Echo train](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/echo) |
| Software development | 26 | From stored values to data structure changes, complexity and execution | [Rollback](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/queuecheck) and [dispatch](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/dispatch) |

### What changed

- 29 new lessons bring the total to 110, with two different checks for each new lesson. The learner explicitly chooses the alternate question. Other lessons retain their original single check. Short explanation prompts in six computing lessons support self-review. They do not automatically grade proofs.
- 15 new structures add 375 problems. Mathematics and statistics add bounds, geometric tails, basis coordinates, coupled rates, expected net return and interval estimation. Computing adds conditional accumulation, stack transfers and loop invariants. Engineering adds meshes, superposition, RLC damping, complex current, pulse support and pulse spectra. Each new structure currently has one authored solution route. Earlier alternatives remain available.
- 37 shared models support 76 lesson links. 22 model families have optional structured experiments. Prediction and explanation notes are ephemeral. Returning to an older deck that gained Explore advances its saved index once so the same slide remains selected.
- Ten new guided projects add 50 checkpoints, for 14 projects and 66 checkpoints overall. The original five transfer challenges remain distinct from lesson checks. Neither projects nor experiments award mastery. The course priority report identifies remaining components by unit, including uncovered structures.
- No new authentication, paid services, runtime AI or third-party scripts. The new prefix copies earlier guest progress once, including the active Phase 12 backup slot. The learner can return to the previous version without the preview writing to its records. Later changes do not synchronize between previews.

The next review should sample real explanations and delayed independent work. Ask a reviewer to challenge one model assumption and supply an alternative method on each path. Address disputed keys first, then missing prerequisites and misleading measurements. Further project breadth depends on those findings.

## Phase 14

Starting from `0d11325`, this preview adds an optional 19-lesson Mathematical foundations path and extends existing sequences. The 43 new lessons each have a three-step example, prerequisites and two short checks. Across 153 lessons, 72 have two check forms and 81 have one. The [unit audit](INVENTORY.md#foundational-courses) lists progress and missing work for fourteen priority courses. Of 527 units, 37 meet the automated criteria, 108 have partial coverage and 382 lack a bank. These classifications do not establish course completion or learning outcomes.

- Open Rule in chain, elimination, forcing, binomial, loss, harmonics or flux. The inspector explains 25 authored fragments and links to prerequisite study. Guided practice can show these same examples. Independent work, exams and assignments omit the control.
- On Check, build an argument in logic, notation, sets, inverse, optimum, search or breadth. Compare strategies in the first two. A reload resumes the selected route. Testing identified that switching strategies originally restarted an unfinished proof. Each now has its own saved position. Incorrect choices keep the current step and explain the missing justification. These tasks do not award ratings or independent mastery.
- Seventeen new practice families and five additional solution routes cover design, series, counting, orthogonality, differential equations, data, algorithms and engineering. Delayed independent practice uses the existing distinct-seed scheduler. Twenty-one new lessons still lead to related practice only. Those links are labeled and excluded from direct objective counts.
- Fourteen new experiments bring the library to 51 distinct model functions across 91 lesson links. Six new investigations bring the total to 20 projects with 91 checkpoints. In garden, the continuous maximum is infeasible under the purchasing rule. In survey, the learner must distinguish independent items from paired readings. In servo, a proportional pole test cannot establish sampled PID stability.

Static candidate [132fadd](https://github.com/KiNG-DREWSKiii/Step-Up/tree/132fadd) is for [guest evaluation](https://king-drewskiii.github.io/Step-Up/phase-14/). Instructor review, real-device accessibility trials and evidence of unaided transfer remain open. See [verification](VERIFY.md#phase-14), [review tasks](REVIEW.md) and [next teaching decisions](ROADMAP.md#next-teaching-decisions).

## Phase 15 · independent reasoning

Continued from `902d51f`. The public [Phase 15 preview](https://king-drewskiii.github.io/Step-Up/phase-15/) uses the static files from `84b0b15`. The [philosophy](PHILOSOPHY.md) and [decision backlog](ROADMAP.md#phase-15-priorities) define future priorities.

- Guided practice can move from choosing to entering expressions, with choices available again for an individual move. Independent practice remains directly available. In Practice, **Build a strategy** starts with an optional written plan, followed by three ordered actions. Nine existing structures offer 16 plans across the existing graph routes. A different sequence can be discussed or skipped without an automatic verdict on its mathematics.
- Nine comparisons span 17 lesson Rule slides and 20 skill reviews. Each explains the fixed quantity, change of representation, example and limitations. Proof choices can be hidden in advance. First decisions, retries, written reflections, assistance and delayed or transfer checks are distinct. Recognition alone cannot produce a high practice estimate. New independent evidence excludes previously attempted variants in the available history.
- Twelve lessons extend existing paths. They cover sign charts, mixed series tests, consistency, Jordan chains, switched forcing, conditional density, sampling design, descent, BFS, convolution support, two-sided inversion and controllability. Each has two immediate questions and a separate reserved form. All 165 lessons have an example and check, 84 have alternates. The original 51 model functions, 20 projects and seven proof tasks remain.
- [Eight new contexts](INVENTORY.md#independent-reasoning-opportunities) supplement five original transfer tasks. Three near and five cross-disciplinary prompts collect typed results, familiarity and optional reasoning. [The supervised protocol](PILOT.md) now includes parallel independent forms and a reviewer record.

The 171 generated structures are unchanged. The 12 new lessons have related practice only. Among 527 mapped units, 37 meet the automated gates, 108 are partial and 382 have no bank. None of these counts certifies proficiency. No student outcomes or instructor approvals have been recorded.
