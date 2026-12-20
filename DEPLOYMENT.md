# Deployment and preview

## Review without publishing

The branch is `development/reasoning`. In GitHub Actions open the successful **Test and publish Step Up** push for the desired commit. Download **step-up-static-preview** within 14 days and unpack it into an empty directory. Run the following from that directory, or use the same steps with a fresh copy of just index.html and src.

```sh
python -m http.server 3000 --bind 127.0.0.1
```

Visit http://127.0.0.1:3000/ and follow [the walkthrough](MVP.md). A personal Cloud preview can serve this same isolated directory through its authenticated port 3000. It is a snapshot. Restage files after changes. Never serve the repository root or a database directory with a generic file server.

## GitHub Pages

The workflow runs the Node, Python and browser suites first. The development branch creates a downloadable guest artifact only. After explicit review and approval, select **Settings → Pages → Source → GitHub Actions** and merge to main. A main push or manual main run uploads index.html and src and deploys using the github-pages environment. Relative assets support the project subpath. Inspect the deployment job URL and test search, a generated lesson, reload, a slider and mobile navigation. Verify the optional server is absent. On regression, revert the reviewed change and redeploy the last good static version. Preserve student storage keys.

## Optional account server on a development machine

From the repository root with Node 24.22 or a compatible Node 24 release, use a separate directory on a private disk. No npm packages, API keys or hosted tenant are needed.

```sh
mkdir -p "$HOME/.step-up"
chmod 700 "$HOME/.step-up"
export DATABASE="$HOME/.step-up/pilot.sqlite"
export PORT=3100
export ORIGIN=http://127.0.0.1:3100
node server/start.mjs
```

Open http://127.0.0.1:3100/ using that exact hostname. The server binds IPv4 loopback. The default database without DATABASE is stepup.sqlite in the working directory. Tables are created on first start. Stop with Ctrl+C. Restart with the same variables to retain accounts. File protection depends on host permissions and disk encryption.

1. Register a synthetic instructor account through Profile using the lowercase username `instructor_demo`. Use a unique password. Verify ownership before granting privileges.
2. In a second shell from the same project directory run `DATABASE="$HOME/.step-up/pilot.sqlite" node server/start.mjs promote instructor_demo`. Refresh the instructor session, create a class and select an assignment skill.
3. In a separate browser profile register a student. Enter the private invitation code in Profile, solve the variant and submit once. In the instructor browser refresh the class records, expand the skill and compare the seed with Practice.
4. To test concurrent saves, sign in as the student in two separate browser profiles. Change a theme in one, then save a semester preference in the stale profile. Expect a conflict notice. Export unsaved work through Profile and reload. Never share the export publicly.
5. Test password-confirmed deletion on disposable accounts. Stop the service and retire the test database under your data retention procedure.

## Production gates for accounts

GitHub Pages cannot run this server. A separate HTTPS origin serving both the app and API is required. Use the exact public origin with no trailing slash in ORIGIN. Run a single process as an unprivileged user on loopback behind a TLS reverse proxy that preserves Host, Origin and cookies. Forward requests to the configured PORT at the root path. Disable response caching and request-body logging. Set a 4 MiB request limit and per-client throttles. Keep DATABASE on persistent encrypted storage outside public assets. Configure encrypted backups, restore testing, expiry and deletion propagation. Rehearse upgrades against a copy before changing schema or generator semantics.

The localhost implementation has no password recovery, MFA, institutional identity verification, invitation rotation, audit trail or horizontally distributed lockout service. The in-process authentication throttle is shared behind a proxy. Require managed identity or a reviewed equivalent, access review, abuse controls and an approved privacy agreement before external enrollment. Run the same-origin, cookie, conflict, membership and deletion tests against staging over HTTPS. No production backend or cloud synchronization endpoint has been provisioned or certified.

## Phase 7 synthetic staging

The personal review preview on authenticated port 3000 uses a separate snapshot of index.html, src and server. The launcher restarts it when this workspace wakes. Only the environment owner can use that personal URL. The external proxy, session cookies on the founder's device and uninterrupted uptime are not certified. Use the following equivalent local staging service to rehearse without the hosted preview.

```sh
node server/stage.mjs
```

Open http://127.0.0.1:3101/ on the same machine. The launcher supplies CODEX_PREVIEW_HOST only for Cloud. Leave it unset for local use. This command always uses a fresh in-memory SQLite database, irrespective of DATABASE. Do not publish the demo service to the internet. It permits role switching by design.

1. Choose the demo banner or open Profile and select **Open student demo**. The page reloads with a synthetic semester. Open the banner again for **Signals lab · Demonstration**.
2. Check a completed Ohm's law task and solve the pending node-voltage task. If the source is V through R ohms with 1 Ω to ground, enter V/(R+1) with numerical values. One verified response counts.
3. Choose **Open instructor demo**. Reopen the banner and inspect the skill summary. Assign another variant and switch back to the student. Another isolated browser should show a fresh class.
4. Return to guest mode for the independent learning check. To obtain a fresh demonstration class use a new browser profile. Do not clear ordinary guest progress.

Demo identities use no passwords. Their random sandbox cookie groups roles in one browser. Data disappears on process restart. Sandbox access is limited to 24 hours, with expired groups removed on subsequent demo entry. At most 100 active groups are admitted. Sign-out revokes the current account session. The demonstration cookie permits reopening one's synthetic roles. Never type actual student details. Normal account mode has no demo endpoint. The private preview and the GitHub static artifact intentionally differ in account capability.

For a rollback, stop only the staging instance and restage the previously reviewed snapshot. Restart the demo to reseed it. Do not change main or use a real database for this procedure.

## Phase 12 static release

Stage only index.html, offline.js and src under a new phase-12 directory on the current gh-pages branch. Compare against the previous Pages tree and reject any diff outside that directory. Main remains unchanged. The worker is scoped to that directory and caches only static learning assets. Earlier releases stay available. Local storage prefixes avoid accidental overwrites, but paths on the same origin are not separate security principals. No private records belong in this build. Test `python tests/applied.py https://king-drewskiii.github.io/Step-Up/` after Pages completes. Roll back by reverting only the preview addition on gh-pages.

## Phase 13

Publish only `phase-13/index.html`, `phase-13/offline.js` and `phase-13/src` from the tested development build. Diff every other path against Pages commit `30a0a96`. Keep the parent directory and earlier releases unchanged. The worker fetches only the scoped guest assets. Guest progress is copied once under `preview13:`. Do not publish review scripts, keys, server data or classroom fixtures. Verify with `python tests/core.py https://king-drewskiii.github.io/Step-Up/` and the incognito practice smoke test.

## Phase 14

The preview lives at https://king-drewskiii.github.io/Step-Up/phase-14/. Use only `index.html`, `offline.js` and `src/` from `132fadd` under that directory on gh-pages. Compare the tree outside it against `7e78e7e`. Publish after regression testing. Leave main, the root release and every prior preview unchanged. Roll back only the Phase 14 additions.

The worker caches this preview's learning assets after a successful online load. Browser storage under `preview14:` can import the active Phase 13 generation once, falling back to prior guest storage. Paths share an origin. Use synthetic examples and exclude classroom data, private deployments, server code and credentials. For live verification run `python tests/reasoning.py https://king-drewskiii.github.io/Step-Up/` in a fresh browser and check offline reload, project navigation and local export.

## Phase 15

Serve only `index.html`, `offline.js` and `src/` from candidate `84b0b15` under [phase-15/](https://king-drewskiii.github.io/Step-Up/phase-15/). The Pages tree `763e289` changes 72 files confined to that directory relative to `d414329`. The worker caches only the scoped static guest assets. The new `preview15:` store reads the active Phase 14 generation on first use with older guest fallbacks. Free text may be present in progress exports. Treat all previews sharing this origin as one security boundary. Keep server records and pilot sheets out of the public artifact.

After the Pages job, run `python tests/independence.py https://king-drewskiii.github.io/Step-Up/` in a fresh browser. Verify anonymous restart, export, previous releases and all public asset paths. Roll back only the Phase 15 addition if needed.
