# Phase 7 release decision

**Proceed with a founder walkthrough and supervised rehearsal using synthetic data.** Hold recruitment involving real records, public account deployment and changes to main. This is a release candidate. No student outcomes have been measured.

## Completed functionality and evidence

- [x] Preserved the Phase 6 curriculum, storage keys, rating histories, visual models and practice modes. No new exercise families or AI dependencies.
- [x] Revised mixed exams, progressive prompts, course recommendations and independent milestones. Checked analytic identities across all 25 seeds in four representative families.
- [x] Reviewed first-use, navigation, search, practice, review, exam, ratings, classroom, pilot and account flows. See [AUDIT.md](AUDIT.md).
- [x] Local Node, symbolic, browser, accessibility, synthetic classroom isolation and responsive checks. CI repeats cross-engine tests and builds the static artifact.
- [x] Private staging snapshot, local reproduction command and [student guide and feedback sheet](pilot/session.html). No passwords required for the demo.

## Critical defects and stop conditions

No open reproducible blocker is known for a **synthetic** walkthrough. The touch-navigation regression and recognition-only milestone were fixed. This statement is limited to the tested paths.

- [ ] Founder verifies the actual preview on their device, including switching roles, before inviting a facilitator.
- [ ] Stop immediately for cross-user data visibility, lost progress on a supported flow, an incorrect authoritative key, a student unable to proceed with accommodations, or collection outside consent. Suspend the affected path, record build and minimal synthetic reproduction, correct it and rerun the relevant tests. Do not copy student answers into GitHub.
- [ ] Review final CI, the static artifact, the two assessment forms and the teaching rubric. Obtain explicit founder release approval before any merge.

## External configuration and approvals

- [ ] Approve consent, retention, withdrawal, incident response, accessibility support and secure feedback storage before recruiting students. Identify an accountable facilitator.
- [ ] Perform professional security and privacy review, real-device and screen-reader testing. Arrange a persistent approved environment if using longitudinal records.
- [ ] Before external account access, provide institutional authentication or an approved equivalent, recovery, TLS, persistent encrypted storage, backup restore drills, access revocation and monitored rate limits. No production service has been configured.
- [ ] After approval only, enable the Pages Actions source and run the production smoke checks in [DEPLOYMENT.md](DEPLOYMENT.md). Pages serves guests only.

## Deferred

Course expansion, item-response calibration, institutional integrations, offline multi-device merging and long-term engagement experiments remain outside this candidate. Revisit them only after observing the pilot. Keep ratings private and low stakes.
