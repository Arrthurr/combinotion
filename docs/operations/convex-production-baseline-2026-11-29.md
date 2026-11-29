# Production Convex source baseline — 2026-11-29

Production `fine-shark-360` now runs the backend built from commit
[`f2dfb24a2e141547b709f65ceb0265b18ec8c0ea`](https://github.com/Arrthurr/combinotion/commit/f2dfb24a2e141547b709f65ceb0265b18ec8c0ea).
All 49 submitted module hashes match the provider's post-deployment hashes and
independently retrieved deployed JavaScript/source maps. This establishes a new
baseline under Arthur's explicit production-release approval. It does not prove
the previous deployment's Git revision.

The original ASLLC-35 comparison target remains
[`38147118500e8d0102eb81661340ec5612b1d129`](https://github.com/Arrthurr/combinotion/commit/38147118500e8d0102eb81661340ec5612b1d129).
Read-only inspection found a concrete mismatch against that target: the older
production school-request implementation lacked the expected durable limiter and
returned the older internal replay result. The historical revision remains unknown;
Convex's deployment History was unavailable on the Starter plan. ASLLC-35 is resolved
by the separately approved remediation, not by relabeling the old deployment as verified.

## Authoritative evidence

The adjacent [machine-readable receipt](convex-production-baseline-2026-11-29.json)
contains the pre-deployment baseline, submitted and observed module manifests,
provider completion receipts, backup metadata, verification results and limitations.
It contains no credentials, environment values or private application records.

| Evidence | Result |
| --- | --- |
| Production identity | Team 255456; project 2111706; deployment 3644309; `fine-shark-360`; type `prod` |
| Clean source | All 289 tracked files matched the pinned Git blobs; local HEAD and remote main matched the candidate before release |
| Source archive SHA-256 | `1be45cd98020642e004558099d357b72be5bb3abbd71942f5b651ea5ab92c4b5` |
| Lockfile SHA-256 | `3e14d9fa755a9f3d20ba15b7150b0a409a0939be8c4b7279852ec839692cc2bc` |
| Toolchain | Node 22.23.5; npm 10.9.10; Convex 1.44.0; fresh `npm ci`; installed versions/integrities checked against the lockfile |
| Final preflight | 2026-11-29T19:01:29.514Z; all 46 active pre-release hashes unchanged |
| Successful release command window | 2026-11-29T19:01:29.536Z–19:01:39.232Z; CLI exit 0 |
| Provider activation | `/api/deploy2/finish_push` HTTP 200 at 19:01:39.204Z |
| Schema/index readiness | `/api/deploy2/wait_for_schema` returned `complete` at 19:01:38.933Z; CLI reported no indexes deleted |
| Exact artifact parity | At 19:02:14.998Z, all 49 path/environment/SHA-256 entries matched the captured outgoing request and retrieved provider code |

Module SHA-256 is computed over the UTF-8 JavaScript source followed by its source
map, matching the installed Convex CLI. The outgoing request contains 47 function
modules plus the separately packaged schema and component definition, for 49
provider modules. Unchanged functions referenced by their existing hash are included.
The manifest was captured from the actual outgoing request, not inferred from a
function list, timestamp, deployment message or a successful query.

The executed command was the pinned checkout's installed Convex CLI equivalent of:

```sh
npx convex deploy --typecheck enable --codegen disable --message "ASLLC-35 source=f2dfb24a2e141547b709f65ceb0265b18ec8c0ea target=fine-shark-360"
```

No `--cmd`, preview, migration, frontend build or frontend deployment was used.
The deploy key's production target was checked against independent authenticated
provider metadata and the public frontend's compiled Convex target. Credentials
were never included in the receipt or command arguments.

## Two stopped commands preceded the successful activation

At 18:55:20Z, an evidence-capture guard incorrectly expected all 49 modules inside
the function-module array. It stopped locally before sending the upload; production's
46 active hashes were independently unchanged. A read-only bundle inspection
established the 47-plus-2 packaging distinction and corrected the guard.

At 18:59:12Z, the upload was staged, but strict CLI type checking stopped because
the pinned repository has no `convex/tsconfig.json`. No finish/activation request
was sent; all 46 active hashes were independently unchanged afterward. The repository's
`npm run typecheck` passed. A temporary local-only `convex/tsconfig.json` extending
`../tsconfig.json` allowed the same strict check to run. `tsc --project convex --noEmit`
passed, and all 49 compiled hashes were identical before and after that local build
metadata was added. No tracked application source or production setting was changed.

The final command retained strict type checking and succeeded. There were two actual
upload attempts and one successful finish/activation request, not a single flawless
command. No rollback, restore or repeated activation was attempted.

## Safety evidence and live checks

Before release, the approved isolated provider rehearsal passed submission/replay,
durable limiting and time-window boundaries, authorization, closed/invalid requests,
intake payload/replay/selection/purge, visit reversal and import replay scenarios.
The captured old-code recovery artifact, retaining the expanded schema, preserved
33 synthetic records across all 22 application tables. A real provider synthetic
backup/restore recovered the same snapshot. Test resources were removed. The earlier
clean local checks passed 267 tests, type checking, lint with two existing warnings,
16 mock E2E tests and the production build.

Production backup **1942823** completed before release, includes file storage and has
snapshot time **2026-11-29T18:33:40.195Z**. It expires
**2026-12-06T18:33:40.144Z**. It remains provider-managed, with no download or production
restore. No additional backup or recurring backup schedule was created. A data backup
does not include code, environment variables or pending scheduled functions, and is
not by itself a complete rollback.

Read-only production checks after activation confirmed:

- `/request-books` returned HTTP 200.
- `/api/requestable-titles` returned HTTP 200 with the expected `titles` response field.
- Anonymous `/books` returned HTTP 307 to sign-in.
- The public frontend still targets `fine-shark-360`.
- The public request gate remained **open**, exactly as observed before release.
- Deployed cron definitions exactly matched the pre-release definitions: intake
  polling every 15 minutes and raw-intake purge daily at 06:00 UTC. Only exported
  definitions were evaluated locally; their production handlers were not triggered.

## Limits and delivery boundary

No production submissions, authenticated staff writes, imports, stock changes,
test fixtures, feed changes, secret changes, gate changes, restores or rollbacks
were performed. Normal application activity and existing scheduled jobs were not
paused; this report does not claim that production data stayed unchanged. A normal
post-deployment intake interval and the next daily purge were not observed for this
closeout. Real Clerk/JWT verification and complete staff business workflows were not
certified by the synthetic-identity rehearsal or the anonymous checks.

The frontend had already been independently identified at the candidate revision in
authenticated Vercel evidence. No frontend release was necessary. Evidence is delivered
on `cursor/asllc-35-production-baseline`, covered by the existing
`vercel.json` rule disabling deployments for `cursor/*`. This leaves main unchanged
and does not change Vercel configuration. The evidence commit is not the backend's
source revision. The repository's GitHub Actions workflow runs on main pushes and PRs,
not a standalone push to this evidence branch.

Further production changes, data-writing smoke tests, backup renewal, restore,
rollback, frontend release or scheduled monitoring require separate authorization.
ASLLC-69 was not changed.

Investigation, approvals and supporting artifacts:
[ASLLC-35](https://linear.app/arturosolo/issue/ASLLC-35/verify-the-production-convex-source-revision-for-architecture-closeout),
[execution thread](https://ampcode.com/threads/T-01a22663-8eb7-722e-b6b8-a1cb30132e62),
[deployment plan](https://ampcode.com/artifacts/convex-deployment-plan-c90cacba-0bf4-4de1-b05b-fee1a6b813ab).
