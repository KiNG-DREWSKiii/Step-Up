# Phase 10 guest evaluation

Use the [founder walkthrough](NAVIGATION.md#founder-walkthrough) and [coverage list](INVENTORY.md#phase-10-instructional-coverage). Ask students to return to an unfinished problem without prompting. Record whether they can justify the technique on a fresh variant. Previous milestones follow.

# Step Up · Phase 7 release candidate

See the [Phase 7 checklist](RELEASE.md), [audit](AUDIT.md) and [student session sheet](pilot/session.html). Milestones now require two distinct independent completions without help or retries plus a practice score of 70.

**Decision** — Ready for review with synthetic data. University deployment and any use of identifiable education records remain on hold. The review branch is `development/reasoning`. Production Pages stays on main.

## A ten-minute walkthrough

1. Change the slice count on Home. A midpoint estimate of the integral of sine on [0, π] approaches 2. Try the keyboard, change theme and reload.
2. Open Profile. Choose Electrical Engineering, a career interest, year, Circuits I and a goal. Optional placement opens the existing three-item assessment in the first supported selection. Switching goals or courses leaves every lesson accessible.
3. Open a course row to jump to the current unit. Start a generated lesson, ask for a hint, reload and resume. Home also remembers the last unfinished fixed lesson. Search for an identity such as “sin² x + cos² x”.
4. Pick **Practice → Rush**. Try the same deck with and without a timer. Compare a missed move to the suggested reasoning and open the full exercise. Rush never changes proficiency ratings.
5. Open Progress to find missed library moves and practice milestones. Under Profile, inspect the optional pilot check and export. Use the [local server](DEPLOYMENT.md) with separate browser profiles to test class assignments.

## Scope

- The existing curriculum, lesson trails, visual models, alternate routes, independent practice, local classroom sandbox and provisional ratings remain available. The [inventory](INVENTORY.md) distinguishes mapped content from playable skills.
- Recommendations use enrollment, the last visited unit and prior decisions. Independent and exam goals favor typed work. The career and year fields provide context. They do not predict academic ability. If no selected course has generated skills, recommendations draw from the full bank.
- Daily challenges use the local calendar date and current catalog order. Goals combine successful library moves and correct first decisions in generated sessions. Streaks are optional. No daily threshold locks any material. Milestones use the existing decaying practice estimate, so they describe current practice evidence.
- Rush has ten items per session, ordered by available difficulty. A missed item can be worked through from the results. Best scores are stored per deck and time limit. Leaving a Rush abandons it. Regular lessons save one checkpoint per bank, superseded by starting another lesson in that bank. Replay drills are transient.
- Guest storage is origin-specific. Signed-in saves require connectivity. There is no automatic guest import, offline account queue, full analytics service or live roster feed.

## Release gates

- [x] Preserve the static guest path and restrict the Pages artifact to public assets.
- [x] Exercise prior progress, generated answers, private classroom boundaries and cross-session revision conflicts in automation.
- [ ] Complete instructor review of the paired forms, technique wording, units and alternative solutions. No validation study has established learning gains.
- [ ] Review real-device touch behavior, screen readers, keyboard order, zoom, contrast in every model and non-English input. Headless tests alone cannot establish accessibility conformance.
- [ ] Approve the privacy and retention plan, production identity service, backups, rate limits, incident response and independent security review before collecting student records.
- [ ] Review the final CI artifact and approve a merge separately. Confirm the published Pages URL and roll back if post-deploy smoke checks fail.

## Phase 8 · Founder review guide

[Review as a guest](https://king-drewskiii.github.io/Step-Up/phase-8/) · [Stable Phase 7](https://king-drewskiii.github.io/Step-Up/)

1. In Profile, select Year 4. Mark Linear Algebra completed, Calculus II current and Algorithms planned. Report familiarity with integration by parts and save. Home should offer an independent problem without requiring a check.
2. Open Challenge ladder. Start directly at any unit, or check a course, unit or skill. Follow partial fractions on the skill map into a signals application. Verify the new context retains its own evidence.
3. Attempt the infusion challenge. Compare both worked routes after finishing. Ask the student which mathematical decision carried over to a new setting and whether the starting level felt appropriate.

**Interpretation and limits**

- Two distinct successful variants from independent unassisted practice, rated wins or independent final-answer checks support a demonstrated label. Self-report alone never qualifies. A correct result cannot establish which technique was used. These labels are local learning indicators and do not confer academic credit.
- Checks sample up to five fresh items from the 119 original generated structures. Correct responses target a higher level and misses target a lower level, with setup prompts where appropriate. One-template scopes offer less variety. At least two responses, 75% correct and a correct final permit optional bypass. Uncertainty is high below four responses or three structures, moderate otherwise. These thresholds are provisional. Checks consume seen variants without changing Elo. A finite pool can run out. Browser state can be edited or cleared.
- The interactive graph covers generated practice and capstones. Fixed lessons and mapped-only units remain in Courses. Transfer links describe mathematical connections, not complete degree requirements. Some disciplines have few generated structures. Human pilot evidence, assistive technology trials and placement calibration remain outstanding.
- Use the review path on a personal browser. Its one-time copy of guest progress diverges from the stable site. Keep the existing pilot privacy restrictions. This public review includes no account service or classroom data.

## Phase 9 · Evaluation plan

Try the first Home example and request each hint separately. Ask the learner to explain which feature suggested the technique before continuing. Then use the ladder to try a previously unseen application without hints. In Signals and Systems, explore harmonic addition and compare individual heights with their sum. Test recovery with a disposable guest export.

For a supervised evaluation, counterbalance comparable tasks and randomly assign the earlier or revised scaffolding across groups. Record prior familiarity and baseline performance. Predefine first-attempt independent transfer to an unfamiliar structure and unassisted recall on a different seed after at least 24 hours as separate outcomes. Collect technique recognition, aid use and incomplete attempts. Report denominators and attrition. Account for prior coursework, unequal item difficulty and self-selection into hints. Keep student comments on navigation, willingness to return and perceived confidence separate from correctness. Neither elapsed times, streaks, XP nor Rush records establish academic proficiency. The app's descriptive comparisons cannot establish causal learning gains.

## Phase 11 · Five-minute evaluation

1. Open [Learning paths](https://king-drewskiii.github.io/Step-Up/phase-11/#/goals). Choose Software development, mark a familiar topic and open Recursion. Predict the stack before stepping through the trace.
2. In [Partial fractions](https://king-drewskiii.github.io/Step-Up/phase-11/#/study/fractions), change the second shift. Explain why the two terms add to the green curve. Try the check before reading the example.
3. Open independent practice, enter a method and begin the next line. Ask for a hint, open the interactive lesson, visit an algebra foundation and return directly to the unfinished answer.
4. Solve a different variant and inspect Progress → My repertoire. Ask the learner what evidence separates a correct lesson check from an independent solution.
5. Record any uncertainty about notation, help, back navigation or transfer on the existing pilot sheet. Use synthetic data and keep student identities out of shared screenshots.
