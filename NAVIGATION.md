# Phase 10 navigation audit

[Open the guest preview](https://king-drewskiii.github.io/Step-Up/phase-10/). Each path below follows `#/`. Names are URL encoded. The five main tabs are roots. Other pages show the previous title and a back chevron above the content. A course link opened from search returns to the search context. The same course opened from a specialization returns to that specialization.

## Route inventory

| Destination | What changes on screen | Direct entry or recovery |
| --- | --- | --- |
| Empty path or `home` | Welcome, onboarding, daily suggestion, unfinished work | Home |
| `profile` | Academic Passport, settings, backup, optional account and classroom demo controls | Profile. Account controls depend on host |
| `pilot` | Supervised learning check | Profile fallback |
| `learn` | Courses, disciplines and the guided sequence | Courses |
| `major/<name>` → `path/<name>/<specialization>` | Discipline and specialization | Courses fallback |
| `course/<name>` → `unit/<name>/<unit>` | Unit list, Learn, Practice, Challenge and direct exercise links | Courses fallback |
| `search` | Results and difficulty filter | Query stays in the tab. A shared link has no private search terms |
| `exercise/<number>` | Fixed exercise, Think first, explanation, visual model, completion or review | Fresh exercise, Courses fallback |
| `lesson/<id>` | Instruction, example, recommended practice | Courses fallback. From an exercise use Return to Problem |
| `practice` or `setup/<id>` | Practice chooser, topic, level, mode and variant | Setup returns to Practice |
| `practice/Paths`, `practice/Tactics` | Practice subpages and selections | Practice fallback |
| `practice/Rated` and `/item` suffix | Placement, rated attempt, result and history | Opens the hub without a valid local attempt. No rated challenge is created by sharing a URL |
| `practice/Classroom` | Assignment entry and local demonstration | Practice fallback. No class records in the link |
| `problem/<id>/<seed>/<mode>` | Generated problem, hints, trail, routes, exam, capstone or solution analysis | Practice fallback. Fresh links support guided, independent, technique selection and find-the-error modes. Other modes use guided practice without a snapshot |
| `rush` → `rush/round` | Configuration, active deck and results | Practice fallback. A fresh round link returns to setup |
| `pathway/<course>/<unit>` | Challenge ladder, selection, check and capstone entry | Practice fallback |
| `map/<skill>` | Prerequisite, application and cross-course nodes | Ladder fallback |
| `check` | Independent check or result | Current local check or ladder |
| `progress` → `review` | Skill history, review queue and fixed moves | Review falls back to Progress |

Actions within a screen, such as expanding a rating history, changing a hint level or submitting one move, do not need repeated Back presses. A return restores the display context. It never undoes an attempt, rating, submission or elapsed time. A tab snapshot is different from the durable Home resume slot. Closing the tab may discard drafts and earlier exercises.

## Evidence and gaps

- `tests/navigation.py` covers Practice → Rush → Practice → Forward, deck choice, answering, reload and early finish. It also covers a seeded typed exercise → hint → lesson → reload → return → Forward → recommended practice → two returns. It checks the draft, trail, seed, hint and assistance flags.
- The same suite checks search filter and scroll restoration, a five-level discipline trail, unit → lesson, direct lesson fallback, Profile draft → learning check, Progress → review, Classroom → Rush, nested maps, capstone entry, check draft recovery and leaving rated play without an Elo change. Chromium also visits every lesson at 320 px and reloads a lesson offline.
- `tests/product.py` covers onboarding, passport, placement, check completion, bypass reversal, keyboard map navigation, capstone completion, review and private class journeys. `tests/browser.py` exercises the fixed bank and alternate solution routes. `tests/staging.py` covers synthetic roles. `tests/phase9.py` checks earlier offline and backup behavior.
- `tests/accessibility.py` scans 19 views in both themes at 375 px with axe and checks horizontal overflow at seven widths from 320 to 1440 px. Device gestures delegate to browser history. Native swipe ergonomics, screen-reader announcements, comprehension and long sessions near browser storage limits need human testing.
- Signed-in snapshots live only in memory. Reloading a privileged screen can require reopening the task. Passwords and classroom submission forms are excluded from draft recovery. Stale assessments can reopen the current valid state. Tests sample meaningful transitions and do not exhaust every possible history permutation.

## Founder walkthrough

Open Practice, choose a course, enter Tactic Rush and use the upper-left button. Confirm the chosen course remains. Open [integration by parts](https://king-drewskiii.github.io/Step-Up/phase-10/#/unit/Calculus%20II/Integration%20by%20parts), choose an independent problem, submit a method and type part of an answer. Open Review concept and refresh. Use Return to Problem, then browser Forward. Ask a student to explain why the transformation in the example works and when it would fail. Record navigation confusion separately from mathematical errors.

## Phase 11 additions

| Entry | Behavior | Recovery |
| --- | --- | --- |
| `#/goals` | Home or Courses → Learning paths. Choose a goal, mark familiar topics and jump to any lesson | Remembered goal and familiarity. Direct entry returns to Courses |
| `#/study/<lesson>` | Practice or quick review → interactive lesson → prerequisite. Use Return to Problem for a direct return across nested lesson pages | Resume the last slide in this browser. Direct entry returns to Courses |
| `#/skills` | Progress → My repertoire → bookmarked deck, practice or skill map | Direct entry returns to Progress |

Previous and Next move within one deck. Browser Back leaves that deck. Jumping to Guided example starts at the first worked step. A bookmark saves a deck, which reopens at the last slide viewed. Fresh links never include answers or progress. The player and quick review share an active-rating guard. Returning to an older tab or using another device cannot guarantee assessment isolation.

`tests/teaching.py` covers migration from an active preview slot, a partially typed independent exercise, a hint, a quick review, lab controls, a prerequisite, a direct return across several entries, a wrong then correct check, a complete independent solve, a path change, an execution trace and a pending rating. Chromium also opens all slides offline at 320 pixels. Native device gestures and speech output require manual review.

## Phase 12

Courses opens `#/reference` and `#/projects`. A lesson's Apply slide links relevant projects. `#/project/calibrate`, `#/project/timer`, `#/project/filter` and `#/project/sort` open specific projects. My repertoire and Projects open `#/transfer`. Searching from practice marks assistance. Return to Problem preserves the typed draft through nested concept study. Query text stays out of the public fragment. Exam mode excludes study controls. Pending rated attempts require retirement before study.
