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
