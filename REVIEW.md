# Phase 14 instructor and peer review

**Status** · Awaiting review. No entries below constitute approval. Review one objective in about 15 minutes. Start with the [guest preview](https://king-drewskiii.github.io/Step-Up/phase-14/). The static source is [132fadd](https://github.com/KiNG-DREWSKiii/Step-Up/tree/132faddd68173da06b4564d8747ebe9058f214dd). Use a fresh guest profile without student work.

## Inspect a proof or equation

Run `node tests/practice/reviewer.mjs logic implication 3` for a blind problem. After solving, repeat with `--key` for the lesson, two checks, prerequisites, proof routes and practice steps. Use `chain chain 3 --key` to inspect annotation text. The release field identifies the local checkout. Use the pinned static revision above when reproducing a report.

For a proof, first write a solution without choices. On **Check**, inspect every route, label each implication with its hypotheses, try the rejected branch and record any defensible reading. Include lesson digest, strategy name, step number and the missing justification. The structured task evaluates choices only. For an equation, on **Rule** expand the symbol and compare its units, example and prerequisite links against the context. Verify that independent practice omits the inspector. A related-only link cannot establish the lesson objective.

## Choose a sample

| Lesson ID | Problem ID | Seed | What to inspect |
| --- | --- | ---: | --- |
| [logic](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/logic) | implication | 3 | Both directions, contradiction, and a universal statement with more than one counterexample |
| [chain](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/chain) | chain | 3 | Read the limit aloud, explain h ≠ 0 and follow the tangent link back |
| [optimum](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/optimum) | optimize | 3 | Compare AM–GM and differentiation, then impose purchase constraints in garden |
| [endpoints](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/endpoints) | endpoints | 3 | Separate convergence from the numerical error certificate in boundary |
| [seriesode](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/seriesode) | seriesode | 3 | Compare recurrence and separation, checking the initial value |
| [student](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/student) | student | 3 | Identify the independent observation and degrees of freedom in survey |
| [deleted](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/deleted) | deleted | 3 | Explain why the first tombstone does not establish absence |
| [watts](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/watts) | watts | 3 | Verify RMS units and conjugation before combining branches |
| [locus](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/locus) | locus | 3 | Distinguish proportional poles from PID stability in servo |
| [limit](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/limit) | removable | 8 | Is a hole distinguished from the limiting value? |
| [primitive](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/primitive) | primitive | 3 | Arbitrary constant versus definite change |
| [decouple](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/decouple) | decouple | 17 | Units, mode signs and reconstruction |
| [interval](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/interval) | interval | 14 | Known variance and interpretation of repeated coverage |
| [invariant](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/invariant) | invariant | 2 | Can a student justify preservation and termination? |
| [mesh](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/mesh) | mesh | 8 | Direction of branch current and an alternative nodal method |
| [damping](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/damping) | damping | 12 | Repeated pole at 10 Ω and appropriate initial conditions |
| [spectrum](https://king-drewskiii.github.io/Step-Up/phase-14/#/study/spectrum) | spectrum | 24 | DC limit, phase convention and first zero |

Choose any other linked pair from the [inventory](INVENTORY.md#phase-14-instructional-coverage). Record the release commit above plus the full **sha256** for the lesson in [lesson-verification.json](lesson-verification.json) and **version** for the structure in [verification.json](verification.json). A seed identifies the printed variant. For a project record the release, project ID, checkpoint and [package digest](tests/practice/applications.sha256). The release commit also pins executable lab behavior.

## Review independently

1. Open the problem first using the link pattern [mesh, seed 8](https://king-drewskiii.github.io/Step-Up/phase-14/#/problem/mesh/8/Independent%20Practice). Solve from the printed wording before viewing hints. Write assumptions, intermediate values, possible alternative methods and expected difficulty.
2. Compare with the available routes. Try a defensible alternative, an incorrect sign and a unit error. Record whether the system accepts or rejects each. Flag any question that gives away the method.
3. Read the lesson as a beginner. Identify the first unexplained term. Follow its prerequisite, return, inspect the worked example and attempt both check forms where available. Describe what a correct answer could still fail to demonstrate.
4. Predict an experiment before moving the controls. Inspect both endpoints, an interior setting and any boundary between regimes. Compare readouts, plots and units to your calculation. Suggest one application in a second discipline.
5. Return one copy of the record below per finding to the pilot coordinator. Do not include private student responses, email addresses or device identifiers.

For a local printable record, use a clean checkout at the reviewed version containing this utility and the verified ledgers. Run `node tests/practice/reviewer.mjs mesh mesh 8` first. Append `--key` only after solving. This prints the lesson, check keys, routes and lab readouts for comparison. Record any differences between the checked out revision and the preview.

## Finding record

| Field | Reviewer entry |
| --- | --- |
| Date, reviewer role and relevant expertise | |
| Release, lesson ID, full digest, slide or check form | |
| Problem ID, full digest, seed, route and move | |
| Lab parameter, position, or project ID and checkpoint | |
| Category | mathematical error / ambiguity / missing prerequisite / difficulty / visualization / weak explanation / alternative method / transfer opportunity |
| Expected result, derivation and source | |
| Actual result and reproduction steps | |
| Consequence and proposed correction | |
| Mathematics disposition | pending / verified within scope / disputed |
| Teaching disposition | pending / revise / suitable for stated audience |
| Maintainer follow-up, corrected version and retest | |

A disputed key, invalid domain, accepted wrong answer or false graph blocks use of the affected item in a supervised cohort. Isolate it from the session, reproduce the discrepancy, reconcile independent work and rerun checks before restoring it. Retain the original report with the exact version. A new version needs a fresh decision. A clean calculation alone cannot sign off pedagogy.
