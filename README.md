# Step Up

Practice undergraduate STEM by choosing and justifying one move at a time. Each accepted move joins a solution trail. Missed moves go into a review queue with the earlier reasoning intact.

## Try it

Open `index.html` with the adjacent `src/` directory intact, or run `python -m http.server 8000` from the repository root and visit http://localhost:8000/. The app needs no build, account, third-party scripts or backend. Progress stays in local storage for the current browser and origin. Switching from a file to a hosted URL starts a separate history.

Choose **How does error shrink?** on Learn for a six-lesson sequence. Start with three sensor readings, fit a constant predictor, and explore how a step size changes the error. Use **Think first** to attempt each move before revealing choices. Try a step of 0.75 in the Euler lesson and compare the first two numerical temperatures with the blue reference curve.

## Coverage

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
| src/math/validation.js | Choice grading and shuffle |
| src/visualizations/ | SVG rendering, slider interaction and convergence plots |
| src/ui/ | Shared controls, library, progress, review and lesson views |
| src/app.js | Navigation, lesson state and event handling |
| src/progress.js | V3 storage compatibility, daily activity and review data |
| src/styles.css | Responsive layout, color and typography |

To add an exercise, append it to a bank or register a new script in index.html before app.js. Use a unique positive integer ID and an existing course and unit. Each step has a question, one accepted answer, two plausible distractors and an explanation. Keep IDs and step order stable because progress uses problem ID and zero-based move index. Use a new ID if changing the skill assessed at a saved position. Include an independent derivation and test the answer sequence.

## Tests

Use Node 24 and Python 3.12. The first command needs only Node. The Python dependencies below are for testing.

```sh
node --test --test-isolation=none tests/*.test.mjs
python -m pip install sympy==1.14.0 playwright==1.56.0
python tests/symbolic.py
python -m playwright install chromium
python tests/browser.py
```

For an installed browser, skip the download and set CHROMIUM to the Chrome or Chromium executable path. Run from the repository root. Browser tests use a temporary loopback server and an isolated profile.

## GitHub Pages

[The workflow](.github/workflows/pages.yml) tests pushes, pull requests and manual runs. For first publication, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. A passing main run uploads only index.html and src/ and deploys through the github-pages environment. Branch pushes and pull requests cannot deploy. If Pages is enabled after merging, run the workflow manually on main. Use the deployment job's URL to check the published site.
