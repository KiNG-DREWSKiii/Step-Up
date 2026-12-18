# Phase 7 product audit

Review baseline 5e86e9e on development/reasoning. This is a code review, mathematical cross-check and scripted walkthrough with synthetic data. No student interviews, measured learning gains, external penetration test or professional accessibility certification took place.

## Student experience

**Verdict.** Home and the lesson trail have a distinctive identity and a clear next action. In the baseline, Courses repeated promotional material, Practice foregrounded configuration, and Progress led with rules and empty counters. Those pages felt closer to an administration tool. The revisions give the student a way to attempt mathematics before choosing settings. Profile and Rated remain information dense. Observe whether new users can explain the difference between a practice score and a rating without prompting.

| Journey | Finding and action | Remaining observation for the facilitator |
| --- | --- | --- |
| First visit and onboarding | Added a direct guided example on Home. Semester preferences and placement remain optional. | Can students locate personalization after trying a problem? The course picker still includes mapped courses without exercises. |
| Search and enrollment | Removed the second welcome pitch. Added direct unit links, a discipline jump and keyboard focus on navigation. Kept alias, identity and unit search. | Search matches literal text and aliases. Equivalent algebra and ASCII spellings may differ. |
| Guided and independent work | Moved the suggested lesson above the filters and scoped it to the chosen pool. Kept typed inputs and a visible explanation for unverified expressions. | Strategy selection still offers choices. Ask students to commit to a method on paper first. |
| Hints, mistakes and replay | First hints now prompt an observation. Second hints supply a stronger cue. Fixed lessons delay the authored tip until the second hint. | Toolkits and feedback can reveal the method. Some fallback cues remain generic. Ask whether each hint arrived at the right time. |
| Leave, resume and review | Reload journeys cover fixed and generated lessons, hints, shuffled options, feedback and exports. Progress now starts with up to three recent attempts. | A new problem in the same bank replaces its checkpoint. Review drills are transient. Recent practice links reopen setup. |
| Exam and transfer | Mixed exams in five courses pair guided setup with unassisted steps and a final result. Explicit skill selection keeps the repeated-variant drill. | A single final number cannot verify proof, units or physical reasoning. Collect scratch work only with consent. |
| Visual learning | Existing slider and finite-geometry tests retained. The midpoint graph labels its estimate and exact reference. Both themes and narrow layouts were checked. | Small SVG labels, text-only formula reading and real touch targets need assistive-technology and device trials. Animations respect reduced motion. |
| Daily, Rush and ratings | Daily selection is reproducible within a build. Rush uses recognition with an optional timer. Ratings now lead with an explicit low-stakes caution. | Repeating familiar pairs can improve speed without transfer. Do not interpret XP, streaks or records as effectiveness. |
| Classroom and pilot | Disposable student and instructor views share a seeded class within one browser. The classroom sandbox in Practice is separate. Opt-in forms and delayed recall remain accessible through Profile. | Demo resets are unsuitable for longitudinal data. Use an approved persistent profile for follow-up. |
| Failure and recovery | Tests cover unsupported input, stale revisions, duplicate submissions, role restrictions, deletion, prior counters and reload. | Signed-in conflicts require export and reload. There is no automatic offline merge. Browser storage can be cleared. |

## Mathematical and educational review

The following are independent checks at seed 0, with a = 2 and b = 7 where used. Cross-seed tests also evaluate the generated intermediate values. Difficulty judgements are qualitative and provisional.

| Exercise | Independent check | Educational judgement |
| --- | --- | --- |
| Calculus II · logparts | Integrating 14x ln x from 1 to 2 gives 28 ln 2 − 21/2. The substitution route has upper bound 4 and scale 7/2. | Good two-route problem. Now requests a boundary or substitution argument and a sign check. |
| Calculus II · odd-sine | The integral reduces to 7(1/3 − 1/5) = 14/15. | Good technique selection. Defined the exponent and clarified bound reversal. |
| Calculus II · improper | Substituting u = ln x gives 7 times the first moment of exp(−u), hence 7. | Require the convergence argument. At a = 2, b/(a−1) happens to equal the correct value. The engine removes duplicate choices, but a lucky answer cannot prove convergence. |
| Differential Equations · double-root | (1+9t)exp(−2t) satisfies both initial data and the repeated-root equation. | Defined the rate and initial velocity notation. Repeating one root twice is an instructive wrong strategy. |
| Differential Equations · modes | y(t) = (exp(−2t)−exp(−7t))/5 has y(0)=0 and y′(0)=1. | Added an initial and long-time check. Matching a particular solution alone misses the transient. |
| Signals · cascade | The two residues sum to zero. Their weighted derivative sum is one. The same function as modes solves a different physical problem. | Ask why an impulse changes the derivative while the output stays continuous. Their identical endpoints would exaggerate transfer if presented together as independent tests. |
| Signals · phase | 2/(2+7j) = (4−14j)/53. Its argument is −atan(7/2). | Clarified which complex quantity to resolve. Require a quadrant check. |
| Mechanics · impact | Momentum 14 kg·m/s gives speed 14/3 m/s. With ω = 1 rad/s, maximum compression is 14/3 m. | Two distinct conservation stages matter. Mass and stiffness share their numerical value in all variants. Ask for a dimensional check to expose the shortcut. |
| Circuits · ohm | 7 V / 2 kΩ = 3.5 mA. | Appropriate onboarding. Too shallow to infer circuit proficiency. Follow with a node problem and ask for current balance. |
| Algorithms · routing and knapsack | S→B→T costs 3 versus 8 direct and 9 via A. The two items weigh 8 against capacity 7, so the best feasible value is 8. | Tiny instances are easy to enumerate. Ask for a counterexample or invariant before crediting algorithmic understanding. |

No audited key needed a numerical change. These examples sample the library. They do not certify every prompt or the uniqueness of every possible technique. Existing independent suites cover all generated reference paths and the branching and symbolic subsets described in VERIFY.md.

## Assessment and recommendations

- **Elo.** A 1000-rated learner facing a 1000-rated item moves by 32 points on one initial result and 16 after six observations. The uncertainty index depends only on count. Difficulty uses authored levels, prerequisite depth, tags, branches and length. More solution routes can actually make an item easier. Three submissions are an orientation point only. No population calibration or cross-course comparability exists. Unattempted skills no longer outrank observed difficulties by default.
- **Exposure.** Reopening a pending item retains it. Practice invalidates the exact rated item. First verified responses and limits deter simple retries. A learner can still avoid an unfavorable item by opening it in practice, see related Rush or classroom variants, inspect client-side keys or start a fresh guest profile. There is no anti-cheating guarantee. Preserve voluntary practice and exclude these ratings from admissions, grades and cohort rankings.
- **Mastery.** Five successful unassisted recognition choices could reach 70 without typed work. The historical score stays readable. A milestone now requires two distinct completed independent variants without assistance or retries in the rolling session window plus a score of 70. Previously displayed milestones may change. Repeated decisions and decay still influence the score. The practice score includes assisted first tries, so interpret the breakdown.
- **Recall.** The practice estimate counts the first decision after a day away. The pilot separately requires a different seed and 24 hours from the latest independent finish to a new start. Exact timing uses the device clock. Interim practice, previous exposures and skewed clocks can confound results. A changed seed may preserve a numerical shortcut.
- **Adaptive choice.** The baseline sometimes recommended an unrelated course or the same seed because the seed came from the number of decisions. Use the filtered practice pool, advance from the last recorded seed and prompt typed practice after repeated recognition. Prerequisite remediation may intentionally leave the selected topic. Empty pools explicitly identify outside suggestions. Home still uses the full bank if a selection contains no generated exercises.

## Performance and accessibility

On one local Chromium run with the test server on loopback, DOMContentLoaded ended around 278 ms. Synchronous search handling took about 30 ms on first use and 3–4 ms on four subsequent queries. The index is constructed once. These figures exclude network latency and do not characterize low-end phones or production load. The static source tree occupies about 536 KiB on disk. No runtime AI or new frontend packages are needed.

Keyboard navigation, reduced motion, nine initial or lesson states in two themes and seven widths from 320 through 1440 px were exercised. Automated axe checks use the WCAG 2 A/AA and 2.1 A/AA tags at 375 px. Width checks test document overflow. They do not establish reading order inside an equation, adequate visual descriptions, comprehension or real-device accessibility.

## Security and privacy self-audit

This review was performed as part of development. **It is not an independent professional security assessment.**

- Verified the server confines public files to HTML and source assets, requires exact origin on JSON writes, uses parameterized queries, salted scrypt and expiring HttpOnly sessions, and checks user identity and revision on saves. Sign-out now expires the cookie as well as revoking its database row.
- Checked the normal service rejects demo role switching. Demo setup requires a separate in-memory database. Registration, login with passwords, membership changes and account deletion are unavailable there. Session and sandbox identifiers are opaque. Staging participants who share a browser profile share one demonstration class. Use fresh profiles.
- Regression tests exercise student and instructor isolation, same-class peer privacy, unauthorized submission, repeated submission, stale save refusal and account deletion. This is targeted functional verification. It is not a penetration test.
- Remaining exposure includes guest storage on shared devices, sensitive exports, browser-visible answer keys, application-level snapshot validation, stale open tabs after a session change, difficulty of revoking an invitation and no managed account recovery. The rate limiter is per process and proxy address. No independent review of transport, backup security or institutional compliance has occurred. Never use real educational records in staging.
