# Supervised pilot protocol

## Question

Can students choose and justify a next step, then solve a structurally related problem without cues? Treat this as a feasibility study. The three pairs have authored similarities and have yet to be calibrated. Participation, practice speed and provisional ratings have no bearing on grades.

## Before recruitment

Obtain institutional review, accessibility accommodations, consent language, a retention deadline and an approved storage location. Document who may handle the data, how withdrawal works and how to report an incident. Use synthetic responses for rehearsal. Use a fresh, isolated browser profile or an approved pseudonymous account per participant. Never reuse a shared guest browser. Keep any identity linkage separately. Explain that practice summaries are part of normal progress. No third-party analytics are sent. Only export with informed permission.

## Session plan

1. Record the build, device, course background and allowed aids. Agree on the same conditions for both forms. Use scratch paper and no outside solutions. Ask the learner to open **Profile → Pilot assessments**. They may decline or stop. Do not reveal answers before the second form.
2. Complete the three baseline items. Ask about prior familiarity with each structure. Collect a 1–5 self-rating of ability to explain the methods. Note unsupported input, accessibility issues and any human assistance separately.
3. Use the training links for substitution, node voltage and momentum. Ask the student to predict the next transformation, explain why a tempting alternative fails and try an independent variant. Keep hints available. Record the skill and seed used. Exclude Rush scores, XP and streaks from learning outcomes.
4. Return for the post-training form under the same conditions. The interface allows immediate progression for rehearsal. A supervisor controls the actual interval. Ask for the explanation rating again and discuss both worked rationales after submission.
5. At least 24 hours after a completed independent exercise, open **Profile → Pilot assessments → Delayed recall** and select the skill. The exercise uses the next seed, wrapping from 24 to 0. Record interim practice and elapsed time. Ask which diagram or explanation helped and where reasoning broke down. Record incomplete visits as missing follow-up.
6. Review results with the participant. Profile export contains broader progress and potentially private class records. With permission, extract only the study and relevant session rows from the JSON string at `snapshot["stepup-semester-v1"]`. Remove personal fields and precise timestamps after deriving intervals. Restrict access, erase unnecessary copies, honor withdrawal and apply the agreed deletion deadline. Never collect instructor exports as individual study records.

## Interpretation

The practice window contains up to 1,000 recent generated sessions. The report excludes exams and transient retry drills. Fixed lessons, graded class responses and Rush are separate. Count one first verified answer per decision. Unsupported expressions are neutral and should be reviewed as usability issues.

| Measure | Calculation and caveat |
| --- | --- |
| First-attempt accuracy | Correct first decisions divided by attempted decisions. Stratify by practice mode. |
| Hint use | First decisions with hints divided by first decisions. Help also includes toolkit use for the independent and recognition measures. |
| Technique recognition | Correct first strategy decisions without assistance divided by strategy decisions. |
| Independent success | Finished independent sessions with every first decision correct and unaided divided by independent starts. |
| Delayed success | Same criterion among independent starts at least 24 hours after the latest independent completion for that skill, using a different seed. Older records lacking a finish timestamp cannot establish a delay. Check for intervening practice and device clock changes. |
| Completion | Finished generated sessions divided by starts. A checkpoint resume retains its start. |
| Transfer | Post-training successes among items the learner reports as unfamiliar. Check familiarity and prior practice separately. |
| Comprehension | Paired 1–5 self-reports, distinct from demonstrated performance. |

Report raw denominators, missingness, item-level paired outcomes and supervisor notes. Review method differences within each pair. Fixed order, task difficulty, self-selection, repeat exposure and a small item set limit interpretation. Do not infer causal impact, general proficiency or long-term retention from these observations.

## Phase 7 facilitator run sheet

Print [the two-page session sheet](pilot/session.html) locally. Page one is the student guide. Page two is optional feedback. Use an isolated guest profile for the learning study. Use the synthetic classroom separately to rehearse roles. Do not use a shared demonstration account for a participant's return visit.

1. **Prepare, 5 minutes.** Confirm approvals, consent and withdrawal procedure. Assign a random session code. Record build, device, access needs and whether the student needs an alternate format. Keep identity linkage out of the response sheet. Explain that software and reasoning prompts are being evaluated. Offer breaks and extra time.
2. **Baseline, about 8 minutes.** Use the pre-training sequence before practice. Preserve comparable aid conditions at follow-up. Do not coach until the form is complete.
3. **Observe, about 15 minutes.** Ask the student to find an enrolled unit, justify the next transformation, request a hint, leave, resume and finish. Use the training links above for the paired concepts. Observe one independent variant. Mark each task unaided, prompted, blocked or skipped. Note any answer formatting problem and the exact exercise variant. Avoid leading questions.
4. **Check transfer, about 8 minutes.** Complete the post-training check. For one worked problem ask what assumption permitted the method and what would make it fail. Separately record whether they gave no rationale, a plausible rationale with a gap, or a correct rationale including a check. Keep these qualitative observations separate from automated correctness.
5. **Debrief, 5 minutes.** Provide the optional sheet. Ask what the student would do next without the facilitator. Collect paper privately or offer an approved accessible alternative. Record only consented information. Do not use public issues, chat screenshots or unapproved survey services.
6. **Follow-up.** Use the same approved profile and the delayed check after the interval specified above. Do not count incomplete visits as successes. Return or securely destroy paper at the approved deadline.

After each session the facilitator reviews feedback, removes identifying details and transfers only minimal observations into restricted institutional storage. Classify each finding as a blocker, a significant learning obstacle or polish. Record frequency, anonymous task, impact, owner, proposed correction and regression check. Review blockers before continuing. Report sample sizes and nonresponses. Do not claim an effect from this usability exercise.

## Phase 15 · learning beyond recognition

Retain the in-app baseline and post-training forms for continuity. They now accept optional written reasoning and show it beside reference solutions after both forms. Add the [matched independent reasoning forms and instructor record](pilot/reasoning.md) when studying planning, search or convolution. Select the same subset before and after training. Keep answer keys, hints and comparisons out of the baseline. During training invite the learner to make a prediction, choose an approach, solve and then compare a second representation. Record any scaffold used. Do not teach the held-out items.

In **Profile → Pilot assessments → Reasoning and fresh checks**, inspect first plan matches, structured proof decisions, self-reported unfamiliar contexts by distance and delayed questions. A match can follow a hint. A drafted note indicates participation only. Score written arguments with the instructor rubric. In a consenting export inspect `p.sessions` for planning, method recognition, typed first attempts, retries, help and previously encountered variants. `p.study.answers` contains the original paired responses and optional reasons. `p.argumentsV1` contains per-route decisions and notes. `p.contextChecks` stores opening times, drafts, first submissions and retries. `p.instruction` holds first checks and last successful check times. Here `p` is the decoded semester record. Treat all free text as potentially identifying and never put actual records in the repository.

| Outcome | Numerator and denominator |
| --- | --- |
| Independent execution | Clean completed first encounters with typed moves / started independent first encounters. Report incomplete work separately. |
| Technique selection | Viable first plans / observed plans. Report method recognition separately. |
| First-attempt accuracy | Correct first submissions / gradable first submissions, split by response type. Record unsupported inputs separately. |
| Help | Sessions with a hint, toolkit or study aid / started sessions, split by mode. Record facilitator help independently. |
| Justification | Show the full instructor rubric distribution and missing count. Keep proof choice accuracy separate. |
| Transfer | Correct first results / attempted self-reported unfamiliar contexts in each distance category. Report familiar and unsure counts too. |
| Retention | Correct first answers / attempted reserved checks first opened ≥24 hours after a successful immediate check. Report early exposure, interim practice and loss to follow-up. |

Compare matched participants and matched objectives with observed denominators. Report improvement, unchanged and decline counts, order, elapsed time, device barriers and missing data. Separate next-seed practice from reserved questions. An early opening is practice even if submitted later. The local clock and self-reports are unverified. Forms are uncalibrated, and this supervised comparison cannot establish causal effectiveness.
