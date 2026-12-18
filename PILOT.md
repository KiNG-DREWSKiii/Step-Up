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
