# Architecture

## Static application

`index.html` loads classic scripts into the StepUp namespace, retaining relative paths for project Pages and offline guest use. The existing curriculum and original banks supply stable problem IDs. The practice engine builds a deterministic prompt and graph from a skill ID and seed. Validation, generated models, analytics and views stay separate. A branch choice follows a graph edge without changing the solution target.

- `src/app.js` routes delegated navigation and fixed lessons. The semester shell renders Home and Profile, searches techniques, and opens existing lessons. `src/product.css` layers theme tokens, touch layouts and reduced motion over the original components.
- `src/semester.js` stores preferences, goals, daily activity, resumable state and a rolling window of 1,000 generated session summaries. Reopening a checkpoint reconstructs the exercise from ID and seed. Exam rounds share a log and start time. Library checkpoints keep the current move and shuffled options.
- `src/practice/study.js` supplies recognition decks, parallel assessment forms and descriptive measures. `src/ui/study.js` handles timers, review, self-report and assessment flow. A Rush item samples one valid method and one authored trap. A class submission uses the final graph answer. Neither writes a rating.
- `src/storage.js` chooses the backing store. The static page has no account bootstrap and makes no account requests. The optional server injects an escaped JSON bootstrap into the document and uses the same assets and validators.

## Storage and migration

| Key | Contents |
| --- | --- |
| stepup-rebuild-v3 | Completed moves, library review queue, per-day activity |
| stepup-practice-v1 | Skill counts, unassisted attempts, retention and pending decisions |
| stepup-assessment-v1 | Provisional rating history, exposed variants, pending challenge |
| stepup-assignments-v1 | Private classroom simulations |
| stepup-semester-v1 | Preferences, enrollments, checkpoints, Rush records, practice summaries and optional pilot responses |

Existing keys remain readable in place. Missing counters receive zero defaults. A single legacy review becomes a pending decision keyed by kind, route and index. The upgrade is persisted on the next write. The new semester record is additive. No previous daily counts or assessment events are synthesized. Deleting browser data removes guest progress. Avoid concurrent guest writes to the same key.

Account pages keep progress in memory and serialize saves to the server. Each request carries the bootstrapped user ID and revision. SQL conditionally increments the revision for that owner. A stale revision returns 409 and stops writes. Export the local copy before reloading the winning revision. Compare copies manually. There is no last-writer overwrite, automatic merge or import. Reload another device to see new changes. Requests over 4 MiB are refused. Guest data remains separate when signing in or out.

## Service choice

Node 24 and built-in SQLite give a reproducible, single-process development service with no dependencies or secrets. A local server can be run and tested without provisioning hosted accounts. SQLite's single-writer model and synchronous queries limit concurrency. The revisioned snapshot keeps existing stores intact at the cost of whole-record writes and limited reporting.

For a university rollout, evaluate institutional OIDC with a managed PostgreSQL service. Supabase Auth and Postgres would offer managed sessions, recovery and row-level policies but require a tenant, identity approval, tested policies and residency and deletion agreements. A migration would split attempts and skill history into append-only rows, keep the same skill and seed identifiers and test owner, membership and instructor rules against direct database access. Never ship a service-role credential to the client. No managed provider is configured.

## Authorization and trust

`server/app.mjs` serves the HTML and an allowlist of source JS and CSS, with no-store and a same-origin CSP. JSON writes require an exact origin and Host. Passwords use asynchronous scrypt with a random 256-bit salt, N=32768, r=8, p=1. A random session token is returned only in an HttpOnly, SameSite=Strict cookie with a 24-hour lifetime and Secure on HTTPS. SQLite stores its SHA-256 digest. Authentication requests are limited per socket address per minute. A reverse proxy needs its own client-aware limits.

Users own their progress. Registration creates students only. An operator promotes instructors. Instructors own rooms and jobs. An 80-bit invitation enrolls a student into a room, including its existing assignments. The server checks membership and derives a seed from the assignment ID and internal student ID. Collisions are possible among the 25 variants. The trusted catalog reloads the generator and grades a single verified submission. The job and user form a unique key. Only the instructor receives class submissions, and each student sees their own. Instructors never receive personal progress snapshots. Any client can inspect public exercise code, so the service cannot enforce exam integrity.

Exports include the current stores and authorized class records. Password-confirmed deletion cascades to sessions, memberships and results. Deleting an instructor also removes their classes, tasks and associated submissions. Backups and copies already exported require separate retention controls.

## Phase 7 boundaries

The coaching module selects existing skills for mixed exams and supplies hint stages without changing answer keys. The last attempted seed is an optional field in the current skill store. Existing records fall back to the prior selection rule until the next attempt. Independent milestones derive from the existing session history and preserve the underlying scores.

The demonstration entry point supplies an optional sandbox factory to the HTTP service. The service refuses that factory with a disk database. The normal entry point supplies no factory. Demo requests can choose one of two roles within a browser-specific classroom. No demonstration session creates production users or reads the operator's DATABASE. See [the security self-audit](AUDIT.md) for remaining risks.

## Phase 9

- `src/practice/coaching.js` separates observation, recognition, reasoning and execution. Pilot prompts, recurring fixed families and capstones have targeted scaffolds. Other items reuse tactic cues and bank tips. Retry feedback avoids quoting worked arithmetic. A completed exercise offers a recognition rule. Exams retain their assistance restrictions.
- `src/visualizations/playback.js` samples continuous mathematical states, with a shared time slider, explicit playback, pause and reset. Reduced motion advances in manual steps. Home shades the sine integral separately from the midpoint sum. Practice includes harmonic synthesis, eigenvector scaling and relative phasor motion. These controls stay outside rated and placement items. Opening the practice aid during a decision counts as help.
- `src/backup.js` preserves synchronous local storage and mirrors four learning keys to IndexedDB. On first visit the Phase 9 path copies Phase 8 guest data when initialized, otherwise stable guest data. Later edits use a separate local prefix. An import checks the export shape and stages a replacement in another slot before switching one pointer. The previous slot may remain until reused. Recovery is manual. Backups share the device and origin, and can be evicted or cleared. Close other tabs and export before restoring. Only import trusted files. Validation does not authenticate the source or prevent local tampering.
- `offline.js` registers only at the static Phase 9 directory. After a successful online installation and activation, reopen the exact directory URL for offline use. The worker preloads the public shell and its local JS and CSS. It ignores API traffic, other release paths and private records. Bump the cache name whenever publishing changed assets. Account pages must never share that scope.
- `src/cloud.js` is disabled without explicit static metadata. See [local setup and privacy limits](supabase/README.md). The optional personal Supabase integration uses explicit snapshot transfers with revision checks, separate from the existing classroom server. No external JS, telemetry or runtime AI was added.

## Phase 10

`src/ui/history.js` describes each view and connects native history to `capture`, `enter` and `restore` in `src/app.js`. It takes a snapshot before input changes the view and updates the current entry when the destination stays the same. Restoration renders the snapshot without simulating clicks. The browser holds route metadata and an opaque identifier. The last 75 snapshots are cached in memory. Guest snapshots also use tab storage scoped by path and progress prefix. Without storage, recovery across reload is limited to public route information and available persistent progress. See the [route inventory](NAVIGATION.md).

`src/lessons/library.js` initializes a versioned module list. Applications and foundations register further lessons before the catalog and UI consume it. Each record carries ordered skill IDs, recognition cues, formula, reasoning, conditions, a distinct worked example with explicit steps, misconception and connections. `src/ui/concepts.js` resolves the preferred lesson and related material, links fixed types and mounts interactive examples using the existing playback controls. To add a module, register its ID, verify its practice links, add independent calculations, inspect the rendered example, then update both ledgers as applicable and regenerate the inventory.

The Phase 10 worker caches public files under its own scope. Fragment routes reuse the cached entry document. On first use the guest store copies available learning keys from the active Phase 9 slot, otherwise Phase 8 or the original store. Further writes use `preview10:`. These prefixes separate progress on a shared origin and provide no security boundary. The preview has no required network model or login.

## Phase 11 teaching engine

A lesson is a versioned record in `src/lessons/`. Its title and worked task set the objective. Recognition cues motivate the technique. The formula, justification, conditions, ordered reasoning, warning and applications supply the teaching material. `teaching.js` adds an integer check with a diagnostic cue, optional prerequisite lesson IDs, unit placements and eight ordered goal paths. All refer to the same library IDs. A skill link means the concept is relevant. For example, the scheduling lesson transfers to queue practice. It does not grant OS course credit.

`src/ui/teaching.js` builds the deck from a shared sequence. Explore appears when a model is registered. Previously revealed steps stay visible. The quick reader is still available. The lesson player uses the same session history as practice. A nested chain of reviews tracks the number of entries back to the originating problem. Opening a lesson during rated play offers an explicit choice before retiring that variant. No grade is issued for retirement. Local assessments are self-study evidence and cannot prevent external help.

`src/visualizations/explore.js` exposes bounded parameter ranges and pure functions of parameter and playback position. Ten return geometry and values, eight return trace rows plus inert pseudocode. `src/ui/explorer.js` renders SVG or text and owns the playback timer. Reduced motion advances manually. The renderer escapes all text and never evaluates learner code. No external runtime dependencies were added.

Guest data uses the `preview11:` namespace on the public Phase 11 path. First use reads the initialized Phase 10 slot or falls back through earlier releases. Guest backups include `semester.instruction` keyed by lesson, `lastStudy` and `studyPath`. The existing `study` pilot form remains separate. Progress stores the slide, bookmark, self-reported familiarity, check result, misses and control values. The repertoire reads generated practice sessions and mastery counts separately. It does not infer credit for related subjects. Public builds include only index.html, offline.js and src. The worker caches the scoped shell after a successful load. Avoid private records on the public origin.

### Extending a sequence

1. Register a versioned module and choose its primary practice skill. Add a related placement only when useful.
2. Add a question, a separately calculated key and a cue. Verify its prerequisite graph is acyclic. Include it in suitable paths.
3. For a lab, specify units, bounds, caption, state function and numeric or trace invariants. Check the accessible readout and inspect the smallest supported layout.
4. Reconcile the example and regenerate the lesson ledger and curriculum audit. Run the workflow before publishing. Obtain instructor review before marking any pedagogical status complete.

## Applied study

`src/practice/applied.js` appends stable generator IDs. `src/lessons/applied.js` adds examples through the original registry. `src/lessons/teaching.js` holds prerequisite edges, probes and ordered paths. `src/lessons/projects.js` indexes the same library for search and holds deterministic project and transfer data. `src/ui/applied.js` writes checkpoint indices, model parameters and first-attempt outcomes under `semester.applications`. It never awards mastery or executes student code. `src/visualizations/explore.js` owns geometry and guided observations. The UI reuses the existing slider, playback, trace and reduced-motion controls. The release-only inventory classifier lives in `tests/practice/coverage.mjs`.
