# Optional personal progress sync

The published review site is guest-only. There is no production Supabase project configured. The optional integration uses Supabase Auth, PostgREST and PostgreSQL. It is independent of the existing classroom server.

## Local exercise

1. Install the Supabase CLI and Docker. From a disposable checkout run `supabase init` to create local settings, then `supabase start` and `supabase db reset --local`. The reset rebuilds the disposable local database and applies `supabase/migrations/202612180001_progress.sql`. Never run a reset against a project containing student data.
2. Run `supabase status`. Set the local site URL in `supabase/config.toml` to `http://127.0.0.1:3000` if testing email confirmations. Enable email/password authentication and restart the local stack after configuration changes.
3. In a local copy of `index.html`, add this element in the head. Replace the placeholder only with the publishable or legacy anonymous client key for the test project. Keep private keys, database passwords, JWT secrets and service-role credentials out of browser files, logs and source control.

   `<meta name="stepup-cloud" content="http://127.0.0.1:54321" data-key="LOCAL_PUBLISHABLE_KEY">`

4. Serve the static client on loopback with `python -m http.server 3000 --bind 127.0.0.1`. Do not use the separate classroom backend. Its same-origin policy intentionally excludes this integration.
5. Make synthetic guest progress. Open Profile → Optional cloud backup. Create a test account, complete confirmation if enabled, sign in, check the cloud copy and upload. On a second clean browser profile sign in, check and restore. Verify course status and ratings, compare exports, and verify conflicting writes are rejected. Test a second user, unauthenticated requests, expired tokens, logout and account deletion before any real use. Sign-out and account deletion leave local guest data and downloaded files intact.

## Operational limits

Only deliberately requested transfers are supported. The client keeps the access token in memory until logout, expiration or reload. Sign in again after a restore. The revision comparison prevents stale client saves, with no automatic merge. Check the remote copy before overwriting. Back up first. Each project has one private row per authenticated account, with no public curriculum, classroom or instructor tables. Account deletion runs a restricted function scoped to `auth.uid()`. Provider backups, logs and retention require separate review.

For hosted testing, deploy the migration to an isolated test project using the provider migration process. Set the meta content to the HTTPS project origin and configure email redirects, password policy, rate limits and abuse protection. Use a dedicated trusted origin before collecting real records. GitHub Pages paths on one origin share browser storage and are not security boundaries. Do not enable cloud on the unreviewed public preview.

`tests/cloud-policy.mjs` runs the migration against embedded PostgreSQL using simulated Supabase roles and identity claims. Install the pinned test engine as in the workflow. `tests/phase9.test.mjs` checks mocked HTTP behavior. These checks do not validate real email flows, token issuance, hosted REST privileges or provider configuration. Live integration testing and independent security and privacy review remain required.
