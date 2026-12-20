# Independent reasoning · parallel forms

Supervised supplement to the [pilot protocol](../PILOT.md). Use an unused profile. The facilitator sets the order before instruction. Alternate A→B and B→A across participants where possible. Hand out one form at a time without the key. Keep the same scratch materials, time allowance and accessibility supports. Do not require a particular technique. No item is a course grade.

On each question, record your first proposed approach before calculating. Give a result with its conditions. Optionally explain why the approach works and how another person could check it. Indicate if you have seen the structure before.

## Form A

1. A positive-width poster has perimeter 36 cm. Its margins consume a total of 4 cm horizontally and 2 cm vertically. Find the outer width that maximizes positive printed area.
2. A one-way network has outgoing lists S → B,A in that order, B → C,D and A → D,E. Other lists are empty. A FIFO search marks vertices on enqueue. Give the removal order from S and the parent of D. Explain why D enters only once.
3. A signal is 1 from time 0 up to 2 and 4 from 2 to 6. Elsewhere it is zero. A unit-height kernel runs from delay 1 to 4 and vanishes elsewhere. Find the convolution at time 5. Show the overlap.

## Form B

1. A rectangular frame uses a total of 44 cm around its outer edges. Mounting strips consume 2 cm of the total width and 6 cm of the total height. Find the outer width maximizing positive visible area.
2. Starting from S, process a FIFO of jobs marked on insertion. S schedules Y then X. Y schedules W then V. X schedules V then U. Other jobs schedule nothing. Give the processing order and first parent of V. Explain why V enters only once.
3. A pump delivers 2 L/s from time 0 up to 3 s and 5 L/s from 3 to 8 s. It is off otherwise. A meter reports the volume delivered between one and four seconds ago. Find its reading at 6 s. Show the overlap.

## Facilitator key · withhold during administration

| Pair | A | B | Reasoning to inspect |
| --- | --- | --- | --- |
| Design | (w−4)(16−w) peaks at 10 cm | (w−2)(16−w) peaks at 9 cm | Both factors positive. Check the vertex or equal visible dimensions and restore margins. |
| Traversal | S B A C D E, parent B | S Y X W V U, parent Y | Mark on first discovery. A later edge cannot replace a queued parent. |
| Window | [1,4] gives 1×1+4×2=9 | [2,5] gives 2×1+5×2=12 L | Reverse the delay bounds and split the integral at the jump. |

Accept equivalent derivations. Compare each pair separately. Both forms involve the same number of constraints, queue operations and positive overlap pieces. Different contexts, notation and reading demands can still affect performance. The pump item tests a representation change. Record prior exposure to the poster or layout challenge. Do not train on these exact prompts.

## Instructor record

Copy one row per attempt to approved storage. Use a study code only. Keep the identity link separately. Omit explanations unless explicitly permitted.

| Study code | Build | Order and stage | Item | Prior exposure | First technique | First result and units | Hints before result | Final result | Justification | Optional explanation or accommodation | Reviewer and disposition |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | |

Score the first strategy as viable, incomplete or inapplicable. For justification use 0 for a false inference, 1 for an applicable rule missing a condition, and 2 for a valid implication with conditions and a check. Missing or declined explanations are unobserved. Record valid alternatives explicitly. Reconcile disagreements with a second reviewer before summarizing. Withhold disputed items.
