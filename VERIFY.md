# Mathematical audit

The baseline is 2136bca. The automated key in tests/math.test.mjs checks each accepted move in order for all 150 original problems. It uses independent formulas, procedural simulations and manually derived symbolic results. It compares text, so equivalent notation changes require review. It does not prove uniqueness among all possible alternative solutions or parse arbitrary math.

## Repeated families

IDs 1–13 and 15–79 cycle through the same 13 techniques with coefficients 2 through 7.

- For the first two integrals, write the primitive as exp(kx)P(x). Match coefficients in P′ + kP = x or x². Descending from the leading term gives (1/k, −1/k²) or (1/k, −2/k², 2/k³). For partial fractions, the cleared numerator has constant kA and slope A+B, requiring A=1/k and B=−A. Integrate on each interval avoiding both poles. For substitution the outer fourth power divided by four differentiates to the cube times 2kx.
- Growth has constant logarithmic derivative k and initial value 2. For relaxation, y−1 has logarithmic derivative −k and starts at 2. RC charging has the same decay in the voltage deficit with τ in milliseconds.
- Work divided by half the mass gives 36 m²/s². The triangular determinant factors along the first column and Ae₁=ke₁. At cutoff, rationalizing H gives (1−j)/2, so the output lags by 45°.
- Inclusive binary search with floor midpoints visits 4,6,7. In 1000 screenings at p percent prevalence there are 9p true and 100−p false positives. The collector voltage is 10−0.5k volts, safely above saturation for every variant.

IDs 95–150 run four cycles of 14. Differentiate each factor of the product, complete the square to get 1+k²−(x−k)², and evaluate the gradient (2kxy,kx²+z²,2yz). The voltage divider gives two thirds of 12 V. Three-phase real power is three times phase voltage times current times power factor with phase voltage 400/√3 for an equivalent wye. Inductor volt-second balance gives D(Vin−Vo)−(1−D)Vo=0. Discount each future receipt three times. Divide axial force in newtons by area in mm² for MPa, then by E for strain, assuming linear elasticity.

DFT bins off the tone cancel as a full sum of roots of unity. At the tone all eight terms equal one. The tests also perform base conversion, simulate the stack, weight the two possible payouts, apply the wall conductance kA/L, and use v²r=GM for orbital scaling.

## Individual derivations

| ID | Independent check |
| --- | --- |
| 14 | If A is zero all terms vanish. If A is one the OR is one. |
| 80 | (x+1)(x−1)+2=x²+1. The remainder contributes a logarithm. |
| 81 | Differentiating the primitive gives sin x cos²x (1−cos²x). |
| 82 | Product differentiation cancels the sine terms and doubles the cosine before division by two. |
| 83 | For nonzero x the absolute ratio is abs(x)n/(n+1). Zero converges directly. The alternating harmonic endpoint converges and the positive harmonic endpoint diverges. |
| 84 | Substitute y=e^(2x)u to get u″=0 with u(0)=1 and u′(0)=−2. |
| 85 | Intersection length is max(0,min(2,t)−max(0,t−2)). |
| 86 | Taking moments about the right support gives 6A=48. The reactions sum to 12 kN. |
| 87–89 | One quarter of the flow area requires four times the speed. Heat in less work out leaves 320 J. Three moles of hydrogen consume 1.5 moles of oxygen, leaving 0.5 mol. |
| 90 | Root sum −3 and product K give negative real parts exactly when K is positive, including the complex conjugate case. |
| 91 | Replace sin² by (1−cos(2πx/L))/2. The oscillating part integrates to zero. |
| 92 | Radial symmetry makes the flux 4πr² times the outward field. Divide enclosed charge by vacuum permittivity and area. |
| 93–94 | Unwind from f(1)=1 through 2,6,24. Doubling reaches n in ceil(log₂ n) steps for each of n iterations. |

Clarifications specify steady flow, beam supports, energy assumptions, time units, midpoint convention and the general duty law. At D=0.5 the complementary duty formula coincides numerically with D Vin. No accepted answer changed.

## Independent symbolic pass

The SymPy suite reads the displayed formulas for 61 problems, including 59 originals. It differentiates antiderivatives, checks ODE residuals and initial conditions, verifies RC dynamics in milliseconds, integrates the quantum probability density, and checks derivatives, maxima and gradients. It also substitutes the new Euler reference solution and the rod solution into their respective equations. The parser handles the particular notation in these trusted fixtures only. Logarithmic derivatives apply on each interval excluding poles.

## Phase 4 validation

Run the commands in [README.md](README.md). [INVENTORY.md](INVENTORY.md) gives the stable template keys used in the tests. The generator creates only the requested seed. Its parameter domain is the Cartesian product of integers a from 2 through 6 and b from 7 through 11. Thus 0 < a < b, all supplied scales are positive, the two simple poles remain distinct and the contour excludes the outer pole. The Newton example uses b+0.5 to avoid an exact integer starting root. Seed indices must be integers from 0 through 24.

### Automated reference checks

- The full Node run has 11 tests across library and generated content. The generated sweep reconstructs each prompt twice, checks statement uniqueness and compares every move on every path against tests/practice/checks.mjs. It checks for three distinct choices before and after display rounding and verifies agreement of branch endpoints. There are 103 structures, 2,575 seeds, 2,750 paths and 5,900 worked answers. Unknown or out-of-range seeds are rejected.
- References use formulas, numerical sums and procedural simulations. Examples include sampled Fourier mean square, boundary circulation, recurrence iteration, queue simulation, signed bit-pattern conversion, series voltage drops and comparing feasible routes. Some simple references reproduce the same mathematical identity used by the template. They serve as regression checks. They do not independently prove that the English statement matches that identity.
- tests/practice/independent.py uses SymPy to cross-check 24 generated families over all 25 seeds, or 600 exercises. The 24 keys are primitive, chain, tangent, removable, substitution, parts, repeated, cyclic, half-angle, trig-sub, fractions, division, nested, tail, taylor, triangle, polar, residue, forcing, oscillator, laplace, zero, wavefunction and backprop. Checks include differentiation of primitives, endpoint limits, inverse transformation, ODE residuals and initial values, quantum normalization and zero endpoints, and an active ReLU derivative. For the double pole a+0.5 lies strictly between the pole radii. The slope of the inverse response changes sign at the sole positive zero.
- Additional checks evaluate SI conversions, capacitor energy and time constants, complex impedance, gain, Faraday induction, diffraction geometry, dielectric speed, momentum and energy, pressure, per-unit bases, three-phase power and Carnot work. Checks compare expected unit strings as well as values for selected outputs. The interface supplies units beside the answer input. A learner cannot substitute another unit system.
- All 15 interactive models are evaluated at every permitted slider position for every seed. Targets must be reachable and agree with the test keys. Generated SVG and readouts must be finite. These tests check numerical geometry and target selection, not perceptual effectiveness.
- The Chromium suite runs all 531 preserved accepted moves, exercises the ten original models, tests all 103 templates at seed 4 along every guided route, manipulates all 15 new models, and samples the other modes. It tests an omitted integration constant, reordered polynomial terms, retry after a miss, a three-round exam, reload persistence, keyboard adjustment, hints, the toolkit, course navigation and narrow layout. The exhaustive seed sweep is in Node, not the browser.

### Equivalence and domains

The runtime grammar evaluates arithmetic, fractions, implicit multiplication, pi, e, square roots, selected logarithms, sine, cosine, arctangent, exponentials and univariate polynomials. Function inputs must be constants. Powers use bounded integer exponents and expressions have a length limit. Polynomial coefficients are compared with absolute tolerance 1e−13 plus relative tolerance 1e−6. Discrete count tasks require exact equality. Use seven significant digits for approximate results. Denominators containing x are rejected even if a simplification might cancel them. This prevents accepting x/x as 1 at zero. General polynomial primitives require a trailing +C. Fixed endpoint evaluations reject +C.

No learner input reaches SymPy or a JavaScript evaluator. Tests use trusted authored fixtures. The checker is intentionally conservative and can reject equivalent expressions outside its grammar. It cannot infer arbitrary domains, unit conversions, or prove method descriptions. Mastery tests simulate elapsed time, hints, repeat errors, route changes, review queues and prerequisite recommendations. They check implementation behavior, not educational efficacy.

## Phase 5

The following results supersede the Phase 4 totals. Run the commands in README.md from the repository root. CI uses the same test commands on Ubuntu with Chrome. Publication remains restricted to main.

### Coverage and mathematical checks

- All 16 Node tests passed locally. The sweep checks 119 templates × 25 seeds, 9,100 worked answers counting both routes, display rounding, choice uniqueness, invalid seeds, domain restrictions, graph continuity, tactic membership, assignment validity and rating behavior. Tests compare all intermediate answers to reference keys. Some keys use a rearrangement of the same formula, so those checks are regression evidence rather than independent derivations.
- The existing SymPy suites passed for 61 library problems and 24 generated families across 600 seeds. These overlap some of the additional branch checks. Do not add the totals to infer distinct coverage.
- tests/practice/branches.py independently checks the endpoints of both routes for every one of 30 branching templates across 750 prompts, giving 1,500 endpoint comparisons. It reconstructs parameters from the seed and uses quadrature, inverse Laplace transforms, numerical ODE integration, linear systems, singular values, explicit counting and physical balance equations. It also checks all 100 seeds of the four new single-route families by matrix powers, direct boundary integration, dynamic programming and stack simulation. These comparisons validate numerical results, not every sentence of a proof.
- The initial shifted-pulse formula failed at a=6, b=7. The overlap ends at min(b,a+2). Its integral is ((b−a)²−max(0,b−a−2)²)/2. The corrected result is 0.5 instead of zero. The test splits numerical integration at the cutoff. Other guards include positive logistic initial data strictly below one, distinct stable cascade poles, positive logarithm arguments and a positive convergence margin for the power tail.
- The two-route graph checks exercise all edges and require a reachable goal with a justification on each step. Twelve new families reuse the actual shared step objects so a numerical coincidence cannot create a spurious transition. Other methods remain separate until the goal. Support for alternative transformations is limited to authored edges.
- All 22 generated visual controls are checked at every permitted position across all seeds. The original ten library models retain the browser regression. The browser runs every generated route at a representative seed and all 531 original moves. It also tests a route change, unsupported input, recovery, analysis and retry, a resumed placement, an assignment, rating persistence and a prior-progress profile. Width checks cover 360, 375, 768, 1200 and 1280 pixels, with a separate 390-pixel touch-emulated profile. Desktop, tablet and phone screenshots were inspected. Real devices, assistive technologies and other browser engines remain unverified.

### Equivalence and assessment rules

The parser now accepts abs, asin, acos, min and max for constant arguments, including piecewise numerical overlaps. It accepts additive C at either end of a general polynomial primitive and ignores fixed additive offsets in that family. A missing constant is incorrect. Unsupported grammar, singular expressions and unprovable equivalence return unverified without a score. Polynomial division by expressions containing variables remains unsupported, even when factors cancel formally. This is not general piecewise or rational-function equivalence. The numeric tolerances and exact count rules above remain in effect.

The provisional item estimate is 750 + 165 times the zero-based difficulty index + 20 per linked prerequisite level up to three + 20 per tactic beyond the first + 25 per extra route + 15 per calculation after the first in the longer path. The authored difficulty index captures abstraction and hidden transformations. Coefficients and thresholds are design assumptions. Item values do not depend on seed magnitude.

For rating R against item D, expected score is 1/(1+10^((D−R)/400)). The next rating is rounded from R+K(actual−expected), with K=64 for the first six observations in that rating stream and 32 thereafter. Actual score is one for correct and zero for incorrect or pass. The uncertainty index is max(70,round(350/√(1+n/3))). It is a sample-size heuristic, not a confidence interval. Placement prioritizes untested skills. Later challenges target course rating with a small usage penalty and a 200-point higher target for stretch. The nearest available item can be easier than the target.

The new storage keys are stepup-assessment-v1 and stepup-assignments-v1. The library and practice keys are unchanged. No retrospective ratings are inferred from old activity. Seed exclusion begins when the assessment feature is installed. Tests cover resuming, repeated submissions, prior practice, per-skill limits, rating direction, division thresholds and first-submission assignment summaries. The local clock and storage are user-controlled. This prototype cannot guarantee independent work, prevent tampering, enforce identity, or supply cross-device or simultaneous-tab consistency.

## Phase 6

The curriculum counts and solution keys remain unchanged. The signal-power question now specifies averaging the squared signal. The collision-to-spring problem now states that the horizontal spring is initially relaxed. The common caution is that energy lost in an inelastic impact cannot drive the spring.

The new independent checks in `tests/study.test.mjs` use 16 equally spaced samples over a period to integrate the squared two-harmonic signal. The highest resulting harmonic is four, so all nonconstant terms cancel on this grid. For impact, momentum before sticking is ab. The moving mass becomes a+1. Equating its kinetic energy to the spring energy gives (a+1)x² = (ab)²/(a+1). Both checks cover all 25 seeds. Each Rush question presents one authored valid method alongside its trap. A test checks progression, uniqueness within the round and option membership. Semantic review of distractors remains an instructor task.

For the paired forms, polynomial expansion gives 19/3 and 37/3, independently of the substitution explanations. The circuit currents are 9/6 and 12/8 A, yielding 6 V and 3 V across the indicated resistors. Momentum divided by total mass gives 2 and 3 m/s. Comparable structure does not guarantee equal empirical difficulty. The Home graph uses width π/n and samples sin((i+½)π/n) for i from 0 through n−1. Its reference area follows from the endpoint difference of −cos x.

### Reproduction

Run the [README test commands](README.md#tests). The existing suites check all 531 fixed moves, 61 symbolic library cases, generated reference answers, 24 symbolic families across 25 seeds, physical residuals and both endpoints of all 750 branching cases. The new Node tests also cover reporting denominators, origin checks, unauthorized roles, classroom privacy, duplicate submissions, stale saves and account deletion. Browser journeys cover a phone viewport, keyboard control, theme persistence, semester placement, a hinted resume, technique search, both Rush time policies, both assessment forms, teacher setup, student submission and another signed-in session. Tests use synthetic data and headless engines. They cannot certify production security, accessibility or learning outcomes.

### Delayed recall follow-up

The pilot compares the new start with the latest recorded independent finish for the same skill. Tests include a long first session, one millisecond below the cutoff, exactly 24 hours, a repeated seed, a changed skill, another mode, an intervening completion and missing finish times. The browser scenario completes an independent Ohm's law exercise, reloads, advances the simulated student clock and launches seed 0 after seed 24. This tests scheduling logic only. A seed change cannot establish unfamiliarity or demonstrate retention.

## Phase 7 audit

The [audit](AUDIT.md) records the representative derivations and difficulty review. Run the existing README commands plus the following from the project root with Chrome installed. Use a disposable working directory for the axe package.

```sh
export CHROMIUM="$(command -v chromium || command -v google-chrome)"
python tests/staging.py
audit_dir="$(mktemp -d)"
npm install --prefix "$audit_dir" --ignore-scripts --no-audit --no-fund axe-core@4.10.3
AXE="$audit_dir/node_modules/axe-core/axe.min.js" python tests/accessibility.py
```

The axe dependency is test-only. The new Node checks compare integration limits and scale factors, the initial response and slope, impulse jump conditions and the phase obtained by Cartesian reconstruction. The staged classroom test checks role switching within one browser and separation across isolated profiles. These checks supplement the original regression suites.

## Phase 8 · Independent checks

Run `python tests/practice/capstones.py` with the same Python environment as the symbolic suite. For each of 25 seeds, compare four checkpoints on each of two routes across eight applications (1,600 comparisons). The reference calculations are separate from the JS solution builders. They include improper quadrature, a forced-response integral, repeated matrix multiplication, time-sampled mean square, a Runge–Kutta circuit simulation, spherical shell integration, a mechanical energy balance and enumeration of all path and coupon placements. This is computational verification by the development team. Instructor review of wording and educational validity remains open.

`node --test --test-isolation=none tests/*.test.mjs` includes migration, context separation, graph resolution, adaptive movement, sequence skipping, fresh reassessment, duplicate rejection and typed grading. `tests/product.py` exercises an experienced guest, persistence, check resumption, a cross-course keyboard link and an alternate capstone solution. `tests/accessibility.py` checks 13 views, both themes and seven widths from 320 to 1440. See the workflow for dependencies and browser matrix.

For public verification, run `python tests/public_pages.py https://king-drewskiii.github.io/Step-Up/phase-8/` with CHROMIUM set. Verify the root separately. Confirm the preview reads an existing guest semester and saves passport edits without changing the original key. Publication contains only index.html and src under the versioned path. Keep test fixtures, databases, credentials and private server files outside Pages.

## Phase 9

**Review protocol.** Keep prompt authorship and reference calculations separate. The frozen library is covered by the existing fixed-bank audits. The generated bank uses `tests/practice/checks.mjs` for the original 119 structures and `tests/practice/capstones.py` for all eight capstones. These reference implementations use the known parameter grid. Additional checks use symbolic calculus, physical constraints, initial conditions, SI units, method branches, numerical integration, discrete sampling, simulation and enumeration. Coverage varies by problem. Agreement alone does not prove the wording, units or completeness of an answer.

**Printed problems.** For 16 structures `tests/practice/review.mjs` sends only question strings to `tests/practice/blind.py`. That process has no access through its inputs to IDs, seeds, author answers, multiple-choice options or hints. It extracts the givens and solves every route using independently implemented calculations before the harness compares numeric checkpoints, alternatives, final units and choices. All 400 questions passed. These are targeted parsers with a known question format. They cannot interpret arbitrary prose. The remaining 111 generated structures have reference checks but lack this extra question-only check. No external reviewer or second model is claimed.

**Disagreement resolved.** For `summit-mix` seed 4, the normalized matrix has eigenvalues 1 and 5/7. The equal-channel component survives. The old question and feedback incorrectly asserted strict decay of both modes. Phase 9 asks which modes decay. The test now checks this boundary and feedback. The numerical three-step answer is unchanged. The archived Phase 8 demo still contains the original wording. No unresolved mathematical disagreement is known in the checks run.

**Release gate.** Run the workflow in order, including `node tests/practice/review.mjs`. A failed comparison or unrecognized version blocks staging of the entire changed build. Keep the previously verified release live. Triage by ID, seed, route and move. Recompute from the question, review the reference separately, fix the source of disagreement, then run `node tests/practice/review.mjs --record` and inspect the ledger diff before submitting. Never refresh hashes to suppress a failure. A hash covers printed content, method and trap text, both routes, choices and coaching text for all seeds. The ledger is version evidence and must be read together with the CI result for the commit. Manual branch publication requires the same passing tests.

**Pedagogy.** The audit checks four distinct layers, missing text and early method disclosure. Numeric choices are tested for a unique accepted value. Full semantic equivalence, all possible methods, quality of every distractor, and whether a hint gives too much away still require human review. Report a problem in a fixed lesson or generated practice to download a small reference file. Send it manually to the instructor. There is no automatic reporting service. Instructors should record the build, reproduce the move, review hint timing independently of arithmetic, and hold affected releases while a discrepancy is unresolved.

## Phase 10

Run `python tests/lessons.py` with SymPy and `node tests/practice/review.mjs` from the repository root. The former checks all 39 lesson IDs against separate computations, required fields, practice targets, coverage of the pilot banks and exact prompt duplication across linked seeds. For example, it integrates the partial fraction example directly and checks the cyclic integral independently. A content fingerprint binds each reviewed version to its expected reference in [lesson-verification.json](lesson-verification.json). Exact string comparison cannot rule out every equivalent exercise. Formula conditions, derivation prose and pedagogical quality still require instructor review. The calculations cover selected identities and results. They do not formally prove the prose.

Hold changed lessons until the explanation, domain restrictions and worked steps agree with the reference. After reconciling changes, increment the released lesson version, run `python tests/lessons.py --record` and inspect the diff. A fingerprint alone only detects change. Rebuild [the inventory](INVENTORY.md) with `node tests/practice/inventory.mjs > INVENTORY.md`.

The question-only solver now checks 40 of 127 structures across all 25 seeds, up from 16. The other 87 retain reference checks. [Coverage by ID](INVENTORY.md#phase-10-question-only-verification) distinguishes the two levels. No problems were added. A coefficient interpretation in the new Taylor reference was corrected before recording the results.

Run `python tests/navigation.py` and repeat with `ENGINE=firefox` and `ENGINE=webkit` using the workflow's Playwright version. An optional first argument selects the deployed Phase 10 URL including its trailing slash. See [navigation evidence](NAVIGATION.md) for the scope and manual checks.

Firefox 142 with Playwright 1.56 reproduced a blank history state and an extra entry when using the automation reload method on a fragment URL. Native `location.reload()` retained the original history depth. The navigation journey checks that depth explicitly, including after clearing the browser entry state. The existing product suite still uses the automation method. Guest recovery accepts a missing entry only when the saved tab scope and route match.

The WebKit 2215 build bundled with Playwright 1.56 crashed during repeated history and refresh journeys. Local browser stderr reported a C++ optional-value assertion. Both journeys passed locally under WebKit 2336. CI now pins Playwright 1.62.0 for the unchanged product suite and the new navigation suite. Older WebKit builds and physical iOS devices remain a compatibility risk.

## Phase 11

The full workflow runs the original regression suites and the following extensions. No instructor, second model or external certifier is implied by independent calculations. The independent algorithms use different inputs or methods from the production generators.

| Evidence | Scope | Limits |
| --- | --- | --- |
| `python tests/lessons.py` | 62 separate example calculations, skill links and version fingerprints. New fingerprints cover the check, authored prerequisites, model metadata and pseudocode | A reference result does not certify every sentence or exclude every equivalent active prompt |
| `node --test tests/teaching.test.mjs` | 62 check keys, graph and path links, every legal lab parameter at 101 positions, independent model invariants, execution results and selected intermediate states | Geometry and arithmetic checks do not establish intuitive visual understanding |
| `node tests/practice/review.mjs` | 68 structures × 25 seeds = 1,700 prompts independently solved from text. All 3,175 generated prompts still have reference checks | 59 families remain reference-only. See the [ledger](verification.json) |
| `python tests/teaching.py` | Preservation of reasoning and independent practice after assistance, guest migration, offline decks, rating guard, reduced motion and resumption | Repeated with ENGINE=firefox and ENGINE=webkit. Offline checks use Chromium |
| `python tests/accessibility.py` | 23 views in light and dark themes, axe at 375 px and horizontal overflow checks at seven widths | Automated checks do not replace screen-reader and device testing |

The new question-only solvers cover all existing generated Programming I, Data Structures, Algorithms, Computer Architecture and Machine Learning structures. The knapsack reference enumerates feasible subsets. The teaching trace is separately compared with dynamic programming. Circuit checks use the voltage sum across an ideal series RC pair, binomial tests use normalization and the first moment, and phasor tests use length and the dot product. The tangent sweep initially exceeded its plotting window. Expanding both axes resolved the failed bounds test. Transient comparisons now use expm1 to avoid cancellation near equilibrium. A parser initially mistook the n−1 offset for the recursive increment. It now separates the two quantities.

Use `python tests/teaching.py https://king-drewskiii.github.io/Step-Up/` to repeat the isolated public journey. Run `node tests/practice/inventory.mjs > INVENTORY.md` after curriculum changes. Keep a failed build out of Pages until disagreements are reconciled. Inspect ledger diffs before recording them. The Phase 11 lesson fingerprint includes more fields than Phase 10, so even unchanged worked examples have new hashes. Unchecked pedagogical claims remain pending.

## Phase 12

The question-only pipeline now covers the remaining 59 legacy families and 12 additions. The bank has 131 ordinary structures and eight capstones. The 3,475 distinct printed prompts have 4,425 authored solution paths with 11,625 moves. The original fixed library remains under its own checks. The counts exclude lesson probes, project steps and transfer items.

- Run `node tests/practice/review.mjs` with Python on PATH. The Python process receives printed prompts alone. It derives a sequence for each authored route and the expected final unit. The runner checks path lengths, the unique matching option at each step, final units, hint structure and the version digest. The supplementary parser in `tests/practice/remaining.py` includes scheduling simulation, heap insertion, queue traversal and least squares. The binary search parser initially counted a divisor as a bound. It now checks that the divisor equals two. This checks known wording and authored routes. Equivalent unlisted proofs, general theorem applicability and the meaning of hint prose still need review.
- Run `python tests/lessons.py` for 81 example references, links, assumptions encoded in calculations and fingerprints. Run `node --test --test-isolation=none tests/*.test.mjs` for integer probes, prerequisite cycles, practice, simulation bounds, trace invariants and project checks. The new line lab is checked at every slope and 101 marker positions against SSE = 1.5 + 2(m−1.5)². Integers and numerical keys are checked separately from explanation quality.
- `tests/applied.test.mjs` independently checks 16 project responses and five transfer keys by numerical fitting, threshold evaluation, sampled projections, sorted-prefix execution, iteration, recombination, minimization, network reachability and quadrature. `tests/practice/applications.sha256` locks the wording and choices for review. A transfer response requires both a method and a number. It is a single self-check with retries. No secure testing or durable proficiency is inferred.
- `python tests/applied.py` exercises the Phase 12 storage copy, nested search, practice assistance, prerequisite links, all projects and first-attempt tracking. Run with ENGINE=firefox or ENGINE=webkit to repeat in those engines. Chromium also reloads offline. For Pages, supply `https://king-drewskiii.github.io/Step-Up/` as the argument. The existing teaching test still uses its Phase 11 fixture. The accessibility scan covers 27 views in both themes with axe and seven horizontal overflow widths. A failing 320 px selector was corrected.
- Rebuild the ledger of unit coverage with `node tests/practice/inventory.mjs > INVENTORY.md`. Related readings alone cannot qualify a unit. A missing check or conflicting key blocks publication. Diagnose the disagreement, correct the content or reference, inspect changed hashes and re-run the complete suite before release. Human assessment of explanation quality, fairness, accessibility on physical devices and transfer validity remains pending.

## Phase 13

[Instructor packet](REVIEW.md) · [Coverage by course](INVENTORY.md#foundational-courses). The static release candidate is `c2b1353`. Human mathematics, pedagogy and device reviews are separate and pending.

| Evidence | Scope and limitations |
| --- | --- |
| `node tests/practice/review.mjs` | All 154 structures, 3,850 distinct printed prompts, 4,800 authored paths and 12,775 moves. Includes 15 additions at 25 seeds each. Only prompt text enters the Python solver. It checks intermediate numbers against the unique choice at each step and the final unit string. The digest also covers wording, methods, intermediate units and hints. A digest detects changes but cannot prove semantics. |
| `python tests/lessons.py` | All 110 worked examples have references. The new 29 include 58 independently computed integer keys, and both form texts contribute to lesson fingerprints. Examples include symbolic limits, integration, a matrix exponential and a pulse integral. Checks exercise specific derivations and values. They do not establish the clarity of every sentence. |
| `node --test --test-isolation=none tests/*.test.mjs` | 45 tests including independent seed formulas, check forms, links, prerequisite cycles, alternate paths, application keys, rating and recall rules, 37 models at every integer setting and 101 positions. New trace checks include heap swaps, hash occupancy, list reachability, FIFO discovery and LIFO reversal. The transient reference integrates the second-order state by a Taylor recurrence independently of the closed-form display. |
| `tests/applied.test.mjs` | All project keys. The new checks use Simpson integration on each polynomial branch, enumeration of draw pairs, a numerical exponential tail integral, nodal conductances, prefix replay and modal solutions. Project responses remain exact numeric checkpoints. The tracer lab illustrates accumulation and uses a different integrand as labeled. |
| `python tests/core.py` | Fresh guest, Phase 12 active backup slot, saved slide migration, prerequisite navigation, both check forms, prediction, self-explanation and all ten new projects. Repeat with ENGINE=firefox and ENGINE=webkit. Chromium runs offline after worker activation. For live verification pass `https://king-drewskiii.github.io/Step-Up/`. |
| `python tests/accessibility.py` | 29 views in both themes, axe at phone width, overflow at 320, 375, 600, 768, 820, 1024 and 1440 pixels. This cannot replace testing physical devices and screen readers. |

The first parser for source superposition also matched the older two-route node prompt. The path-count assertion rejected that build. Distinct printed prefixes restored both node routes, and the entire grid was checked again before recording the ledger. No unresolved numerical mismatch remains in the tested specimens. Numeric answers cannot establish whether a learner can justify a proof, choose an unlisted method or transfer after a delay.

The inventory generator uses `tests/practice/coverage.mjs`. The project mapping requires an actual checked application, a listed lesson and a multistep project. For a partial row the gap table lists missing direct instruction, relevant models, generated work and application coverage. Instructor approval is never inferred from these flags. Use `node tests/practice/inventory.mjs > INVENTORY.md` after verifying the ledgers.

### Public release checks

Pages commit `7e78e7e` contains the static candidate only under `phase-13/`. A fresh Chromium guest session verified the public build, migration, offline startup, all 58 new form submissions, a typed independent solve at seed 13 in all 15 new families, 162 quick-reader practice links and 220 deck practice links. Separate journeys covered all 14 projects, transfer tasks, eight legacy capstones, guest restart, local export and stable-root resume.

The candidate's GitHub regression job passed. A later documentation and tooling run on the same static files timed out in Firefox after the placement test requested Forward immediately following asynchronous Back. The regression now first requires the ladder's course selector to reappear and still requires the exact draft `3/7` after Forward. The revised navigation check passed locally in Chromium, Firefox and WebKit. This change affects the test only.

## Phase 14

Static source `132fadd`. The [problem ledger](verification.json) covers 171 generated structures, including eight capstones. Each has 25 seeds. The 4,275 distinct printed prompts generate 5,350 routes and 14,500 answer steps when counting every alternative. These are deterministic variants. They do not represent 4,275 different learning objectives.

### Reproduction and boundaries

- `node tests/practice/review.mjs` passes the printed text into the separate Python solver. Compare all intermediate answers, units, path counts and versions. The parser is specific to these authored templates. `python tests/practice/branches.py` separately checks endpoints from seed inputs. Among 43 two-route structures the five additions compare mesh subtraction with parallel reduction, components with orthogonality, tail summation with subtraction, differentiation with AM–GM on positive lengths and coefficient matching with an exponential solution. Unlisted methods require reviewer judgment.
- `python tests/lessons.py` checks 153 lesson references and fingerprints, including annotations and proof data where present. Changing wording or choices requires a fresh review before recording. `tests/teaching.test.mjs` checks paired answers and model invariants. All slider positions are sampled on the defined grids. Neither a finite grid nor an unchanged digest proves the explanation or graphics correct.
- `tests/reasoning.test.mjs` checks exact equation fragments, targets, decision structure and six project keys. The [application digest](tests/practice/applications.sha256) also pins question wording. Independent checks use feasible widths, geometric and alternating bounds, empirical cell counts, array probes, loaded-port balance and repeated poles. For supply, RMS phasors give 10 V and 2−3i A, hence 20 W and +30 var. In survey, twenty independent differences give 19 degrees of freedom under the stated normal model.
- `tests/reasoning.py` exercises import from a Phase 13 backup slot, keyboard controls, prerequisite return, guided versus independent display, wrong choices, reload, strategy switching and unchanged practice history across all nine proof routes. Chromium also disconnects after worker activation. Firefox and WebKit repeat the navigation flow. `tests/accessibility.py` checks 31 views in two themes with axe at phone width and horizontal overflow at seven widths. Screen readers and physical touch devices still need human evaluation.

### Argument review notes

| Task | Why the implication holds | Limitation or failure case |
| --- | --- | --- |
| logic | An odd input squares to twice an integer plus one. Even inputs square to even numbers, giving the converse by contraposition. Alternatively, opposite parity makes n²−n odd, contradicting the even product of consecutive integers. | Parity assumes integers. A forward implication alone cannot establish equivalence. |
| notation | The first term is one. Adding 2k+1 to k² gives (k+1)². Alternatively, partition the square by the larger cell index. Row k and the first k−1 cells of column k give disjoint layers. | Counting the corner twice breaks the argument. |
| sets | The union of {1,2} with {1} is the larger set, while 2 witnesses inequality. | One example refutes a universal statement. It cannot establish a universal converse. |
| inverse | Substitution verifies (y+2)/3 for every real y. Subtracting two proposed equations gives 3(u−v)=0. | Uniqueness uses a nonzero coefficient. |
| optimum | For 0<x<s the area differs from s²/4 by minus a square. Equality at s/2 is feasible for s positive. | A discrete purchase rule can exclude equality. |
| search | Sortedness excludes indices through mid on a low miss and indices from mid upward on a high miss. Both updates strictly shrink the nonnegative interval length. An empty interval excludes a target. | Requires the stated ordered input and half-open endpoints. |
| breadth | FIFO exhausts earlier layers first. Each discovery at layer k+1 supplies a path of that length. A shorter path would have had an earlier processed predecessor and already marked the vertex. | Shortest refers to hop count. Edge weights can reverse the preferred route. |

Symbolic identities, search boundary cases through length 32 and comparisons with repeated edge relaxation on all 4,096 loop-free directed graphs on four labeled vertices from one fixed source supplement these arguments. The UI checks choices against authored statements. It cannot verify arbitrary proofs or measure independent proof construction. No unresolved numerical disagreements were found in the checked versions. Quarantine any disputed item pending reconciliation and a new version check. No external certification or faculty approval is implied.

## Phase 15

The static candidate is `84b0b15`. Reproduce checks with the [workflow](.github/workflows/pages.yml). No generator, capstone, mathematical route, hint key or original proof statement was replaced. The independent printed-question run `node tests/practice/review.mjs` rechecked 171 pinned versions and 4,275 prompts. The 16 planning sequences are entry points to existing routes. Their order and educational value require human review.

| Evidence | Scope |
| --- | --- |
| `tests/independence.test.mjs` | 400 plan and seed combinations traverse the existing graph. Incomplete and reversed sequences cannot match. Tests separate recognition, assisted decisions, corrections, fresh execution and reuse. Independent context calculations, pilot forms and paired representations have separate checks. |
| `tests/lessons.py` | 165 versioned examples with conditions and skill links. The twelve additions include checks of both immediate forms and the reserved key. Partitions, symbolic limits, ranks, matrix exponentials, half-life changes, slice normalization, sample counts, termination, FIFO traversal, overlap, transform support and state feedback are checked within stated assumptions. |
| `tests/independence.py` | Active Phase 14 slot import, 320 px layout, planning resume, alternate route execution, scaffold return, proof drafts, simulated 24-hour follow-up, eight contexts, retries, self-report and isolated guest storage. Chromium disconnects after worker activation. Firefox and WebKit repeat the interactive journey. |
| `tests/accessibility.py` | 34 views, two themes and seven overflow widths. The axe scan runs at phone width. Physical devices, screen readers and comprehension require separate trials. |

The [lesson ledger](lesson-verification.json) pins the wording of reserved questions and linked comparisons. The [reasoning digest](tests/practice/independence.sha256) covers ordered plans, comparisons, new contexts and reserved forms. Reconcile changed content before updating either. `tests/practice/reviewer.mjs` exposes these references in keyed mode. A discrepancy blocks the item until independently reconciled. No unresolved solver disagreements were identified.

### Independent checks and assumptions

For the rinse task the substitution bounds are 1 and 4. The filter residues 2 and −2 give 7/8 at ln 2. Three mixing steps leave 8+6/8 in the higher chamber. A screen with 14 cm of combined visible dimensions has a square optimum with outer width 11 cm. The solute sample holds 34×2/8 mg. Reflection cancels both odd terms, leaving 24. Transfers leave 76 credits across accounts and 41 in the last. A radial sensitivity proportional to r² gives a response proportional to r⁴ after area weighting. These fixed items are outside generated counts.

A matched plan is an ordered selection, not evidence that a learner wrote a correct argument. The UI grades only structured choices and supported numerical or expression answers. The first plan summary includes assisted attempts and repeats. The provisional practice estimate is capped at 49% with no correct unaided typed move. This ceiling is a guard against high recognition-only displays and has no empirical calibration. Prior versions retain their historical evidence. The local window of 1,000 sessions cannot establish lifetime novelty. Interval labels use the local clock. The fresh form counts elapsed time from the last successful immediate check to first opening. Early opening remains practice. Neither switching seeds nor a new context alone establishes transfer. See [the pilot protocol](PILOT.md).
