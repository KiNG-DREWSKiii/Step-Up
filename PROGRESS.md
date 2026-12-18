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
