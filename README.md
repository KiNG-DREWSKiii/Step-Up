# Step Up

[Phase 15 guest preview](https://king-drewskiii.github.io/Step-Up/phase-15/) · [Teaching principles](PHILOSOPHY.md) · [Inventory](INVENTORY.md#independent-reasoning-opportunities) · [Pilot forms](pilot/reasoning.md)

Open [Practice](https://king-drewskiii.github.io/Step-Up/phase-15/#/practice) and choose **Build a strategy**. For two approaches to one design, try **Rule → Another perspective** and **Apply → Plan before solving** in [optimization](https://king-drewskiii.github.io/Step-Up/phase-15/#/study/optimum). For a fresh context, open [Transfer challenges](https://king-drewskiii.github.io/Step-Up/phase-15/#/transfer). Progress and optional text stay in this guest browser and can be included in local exports.

[Phase 14 guest preview](https://king-drewskiii.github.io/Step-Up/phase-14/) · [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-14/#/goals) · [Course gaps](INVENTORY.md#foundational-courses) · [Review guide](REVIEW.md)

Choose **Mathematical foundations** in Learning paths. On the [derivative lesson](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/chain), open **Rule → Read this equation**. Try **Check** in [logic](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/logic) to compare two parity proofs. Apply the ideas in [a constrained design](https://king-drewskiii.github.io/Step-Up/phase-14/#/project/garden). Guest work stays in this browser. Visit online once before working offline.

[Phase 13 guest preview](https://king-drewskiii.github.io/Step-Up/phase-13/) · [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-13/#/goals) · [Course gaps](INVENTORY.md#foundational-courses) · [Review packet](REVIEW.md)

Try [a limit experiment](https://king-drewskiii.github.io/Step-Up/phase-13/#/study/limit), [a loop proof](https://king-drewskiii.github.io/Step-Up/phase-13/#/study/invariant) or [an RLC diagnosis](https://king-drewskiii.github.io/Step-Up/phase-13/#/project/ring). Choose another question on the Check slide for a different prompt. Guided work and independent evidence stay separate.

[Phase 12 guest preview](https://king-drewskiii.github.io/Step-Up/phase-12/) · [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-12/#/goals) · [Encyclopedia](https://king-drewskiii.github.io/Step-Up/phase-12/#/reference) · [Applied projects](https://king-drewskiii.github.io/Step-Up/phase-12/#/projects)

Start with the [regression lesson](https://king-drewskiii.github.io/Step-Up/phase-12/#/study/fit). Try the experiment in Explore, then choose Apply for independent practice or calibrate a probe. Use [transfer challenges](https://king-drewskiii.github.io/Step-Up/phase-12/#/transfer) for a separate check in unfamiliar contexts. See [verification scope](VERIFY.md#phase-12).

[Phase 11 guest preview](https://king-drewskiii.github.io/Step-Up/phase-11/) · [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-11/#/goals) · [Unit coverage](INVENTORY.md#phase-15-audit-by-discipline-and-unit) · [Roadmap](ROADMAP.md)

Try [a recursive call stack](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/recursive) or [a gradient descent experiment](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/gradient). Choose Explore to adjust the model, then try a check or skip to Apply. Bookmark a deck and find it again in Progress → My repertoire.

[Phase 10 guest preview](https://king-drewskiii.github.io/Step-Up/phase-10/) · [Navigation audit](NAVIGATION.md) · [Instructional coverage](INVENTORY.md#phase-15-instructional-coverage)

[Phase 9 guest preview](https://king-drewskiii.github.io/Step-Up/phase-9/) · [Verification ledger](verification.json) · [Optional sync setup](supabase/README.md)

[Phase 7 release decision](RELEASE.md) · [Product and mathematical audit](AUDIT.md) · [Student guide](pilot/session.html) · [Synthetic staging](DEPLOYMENT.md#phase-7-synthetic-staging)

Practice undergraduate STEM by choosing and justifying one move at a time. Each accepted move joins a solution trail. Missed moves go into a review queue with the earlier reasoning intact.

## Try it

Open `index.html` with the adjacent `src/` directory intact or follow the [preview and server instructions](DEPLOYMENT.md). Guest progress stays in the current browser and origin. Changing origins starts a separate history.

On **Home**, explore the midpoint sum or set up a semester. **Profile** includes course preferences, optional placement and data export. **Practice → Rush** trains recognition separately from course ratings. See [release scope](MVP.md), [architecture](ARCHITECTURE.md) and [pilot protocol](PILOT.md).

Choose **How does error shrink?** on Courses for a six-lesson sequence. Start with three sensor readings, fit a constant predictor, and explore how a step size changes the error. Use **Think first** to attempt each move before revealing choices. Try a step of 0.75 in the Euler lesson and compare the first two numerical temperatures with the blue reference curve.

## Phase 5 · Practice

Choose **Practice → Paths** for a course sequence or **Practice → Tactics** for examples across courses. Try **Calculus II → A logarithm inside a substitution**. After picking a method, expand **Other valid next moves** at the shared opening calculation. Complete the problem to compare routes, replay your decisions or retry one move.

**Rated** is an optional, independent final-answer assessment. Read the rules before placement. **Classroom** is a local assignment prototype. Use anonymous codes. The optional account server provides separate shared classes under Profile.

There are 119 generated structures with 2,975 seeds plus 156 preserved exercises. Across both libraries, 43 courses and 119 course-unit pairs have exercises. See [Phase 5 results and pilot procedure](PROGRESS.md#phase-5), [verification and limits](VERIFY.md#phase-5) and [the full inventory](INVENTORY.md).

### Unrated practice

Choose **Practice** in the header. Try **Calculus II → Substitution with bounds** to compare two solution routes, or **Visual Challenges → Control Systems → Inverse response from a right-half-plane zero** to place a zero relative to a double pole. Choose a specific skill and seed from 0 through 24 to reproduce a prompt. Practice uses skill evidence separately from library XP.

## Preserved library coverage

| Measure | V3 | Current |
| --- | ---: | ---: |
| Disciplines | 16 | 16 |
| Mapped courses | 125 | 125 |
| Mapped units | 527 | 527 |
| Courses with exercises | 29 | 35 |
| Problems | 150 | 156 |
| Problem types | 43 | 49 |
| Solution moves | 501 | 531 |
| Visual models | 7 | 10 |

The course map includes planned units. A playable course may have exercises in only one unit. See [progress](PROGRESS.md) and [mathematical verification](VERIFY.md).

## Source guide

Classic scripts load in dependency order from `index.html` so local file use needs no module server. They share one namespace, `StepUp`.

| Location | Responsibility |
| --- | --- |
| src/curriculum.js | Course units, discipline paths and bank registry |
| src/problems/ | Original bank and guided sequence |
| src/math/validation.js | Library choice grading and shuffle |
| src/practice/engine.js | Seed mapping, routes and choice construction |
| src/practice/math.js, engineering.js, computing.js, pilot.js | Authored problem structures and reasoning steps |
| src/practice/graph.js, alternatives.js | State transitions and additional solution methods |
| src/practice/tactics.js, ratings.js, classroom.js | Tactics, independent assessment and local assignments |
| src/ui/training.js, analysis.js | Training sections and move replay |
| src/practice/answers.js, mastery.js | Restricted expression parser, evidence and recommendations |
| src/ui/practice.js, src/visualizations/challenges.js | Practice modes and interactive targets |
| src/visualizations/ | SVG rendering, slider interaction and convergence plots |
| src/ui/ | Shared controls, library, progress, review and lesson views |
| src/app.js | Navigation, lesson state and event handling |
| src/progress.js | V3 storage compatibility, daily activity and review data |
| src/styles.css | Responsive layout, color and typography |

To add a fixed library exercise, append it to a bank or register a new script in index.html before app.js. Use a unique positive integer ID and an existing course and unit. Each step has a question, one accepted answer, two plausible distractors and an explanation. Keep IDs and step order stable because progress uses problem ID and zero-based move index. Use a new ID if changing the skill assessed at a saved position. Include an independent derivation and test the answer sequence.

For a generated exercise, register the structure in a practice module with a stable skill key, descriptive topic, mapped course and unit, difficulty 1–5, prerequisite, builder and optional model. The builder returns the prompt, valid strategy, invalid strategy, toolkit rule, moves and optional second route. Each move supplies its question, answer, misconception, explanation and optional unit. Add a separate reference in tests/practice/checks.mjs, extend independent checks and rebuild INVENTORY.md. Keep fixture keys stable because pending reviews point to route and move indices.

## Tests

Use Node 24 and Python 3.12. The first command needs only Node. The Python dependencies below are for testing.

```sh
node --test --test-isolation=none tests/*.test.mjs
python -m pip install sympy==1.14.0 playwright==1.62.0
python tests/symbolic.py
python tests/practice/independent.py
python tests/practice/branches.py
python -m playwright install chromium
python tests/browser.py
python tests/product.py
python tests/teaching.py
python tests/applied.py
python tests/core.py
python -m playwright install --with-deps firefox webkit
ENGINE=firefox python tests/product.py
ENGINE=webkit python tests/product.py
```

For an installed browser, skip the download and set CHROMIUM to the Chrome or Chromium executable path. Run from the repository root. Browser tests use a temporary loopback server and an isolated profile.

## GitHub Pages

[The workflow](.github/workflows/pages.yml) tests pushes, pull requests and manual runs. The live gallery uses the gh-pages branch with isolated directories. Keep the root and previous previews intact. See [deployment](DEPLOYMENT.md) before publishing. The development workflow runs regression checks and packages static assets. Its main-only deployment job is separate from this preview process.
