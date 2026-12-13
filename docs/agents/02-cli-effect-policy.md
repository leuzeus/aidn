# 02 CLI Effect Policy

## Purpose

CLI behavior is classified by effect class in `src/core/cli/effect-policy.mjs`.

The classification keeps automation from confusing output format with write permission.

## Effect Classes

- `read-only`
- `preview`
- `projector`
- `mutating`
- `executor`

## Rules

- `convert-to-spike` creates a cycle from an active EXPLORING session. Its
  generic pre-write admission uses the cycle-creation Git, continuity and
  canonical initial-cycle freshness checks; it cannot require that new cycle
  already exists. The separate specialized continuity admission remains required.
- `--json` controls output format only and must never imply mutation.
- `--help` and `-h` are always read-only, even when another selector is present.
- `--dry-run` is always preview-only; parsers must reject contradictory write
  combinations instead of silently choosing an effect.
- Read-only and preview commands must not modify the checkout.
- Local writes require explicit intent such as `--write`.
- `install --standard-authorization FILE` uses the existing installation
  transaction to enroll the administrator-approved public keys in the protected
  project host home. Its dry run verifies the input and previews the digest.
- `--standard-codex-configuration FILE` previews the Windows connector
  registration in the installation plan. Applying the installation writes
  its scoped registration and protected binding. Project attachment requires
  `--write --expect-plan`. Enrollment supplies installation authority only.
- `install --standard-windows-operator-enrollment FILE` previews with
  `--dry-run` and requires `--expect-windows-operator-plan SHA256` to apply.
  Windows elevation and the local authenticator authorize the isolated registry
  write. This action leaves the checkout and canonical project state untouched.
- Global management previews require `--write --expect-plan` for application.
  `setup` is an interactive executor whose confirmation dispatches the same
  exact-plan write operation; JSON output alone never authorizes it.
- `bootstrap --authorize` and `bootstrap --revoke` are preview-only until `--write --expect-plan PLAN_ID`; they never grant native Codex trust.
- Activation refusal preserves the invocation's declared effect class and reports `written: false`; unavailable activation does not reclassify a mutating command as read-only.
- `runtime db-migrate` and `runtime persistence-migrate` are preview-only by
  default; schema application requires `--write`, while `--json` remains
  formatting-only.
- Shared runtime synchronization requires explicit intent such as `--sync-relay`.
- The `agent-run*` lifecycle is preview-only except read-only status. Launch,
  resume and cancellation require `--execute --expect-plan --sync-relay`;
  cleanup requires `--write --expect-plan --sync-relay`. The expected digest is
  the complete observed action, including material preconditions. Preview never
  creates preparation resources, reserves a run or observes native Codex state.
- Every public stable command must have an effect class.
- `workflow-inspect` is read-only; `workflow-action` requires the exact console
  preview and explicit write/execute flags. Sequential compatibility run actions
  also require shared sync. `workflow-run` defaults to the structured agentic
  engine, previews without model allocation and requires exact `--expect-plan`,
  `--execute` and the owned runner's authorization/budgets before native effects.
  `workflow-dashboard` is preview-only until `--serve` explicitly opens
  its foreground loopback listener. Both clients use the same admissions.
  A STANDARD execution configuration selects the published mixed composition.
  Its optional `parameters.entry_point` object with `kind: owned_cycle` and
  `checkpoint_operation_id` requests an unchanged OPEN cycle's accepted
  checkpoint and current canonical admission before joining planning. This is a routing request,
  not permission to create a session/cycle, replace planning or start Native.
  The default `session` route keeps session setup. A changed entry parameter
  cannot reuse a retained instance. Both routes use the same exact actions.
  Its saved action-file plus execute/expect-plan admits one exact action;
  preparing a durable host key and initializing an instance are separate actions.
  A pinned call entry or return uses that same exact-action consent boundary.
  Its preview writes nothing. Apply records only the canonical process
  transition through the existing CAS. Decision/control selectors never imply
  writes. Replay/SIM remain preview-only.
  For STANDARD console actions, the returned `action.request` retains the closed
  prepared action. Resubmitting that request and its outer digest preserves the
  original plan; the host still rechecks freshness, authority and CAS. This JSON
  object supplies no permission, actor, controller or new execution authority.
- A command whose effect depends on an option carries a machine-readable
  invocation rule. Options do not inherit a command-level class as a shortcut.
- Effect resolution uses an immutable copy of the original argument vector and
  is independent of runtime availability. For example, local-daemon status
  remains read-only whether the daemon is available or unavailable.
- Dispatchable command identity, visibility, implementation, owner, contracts,
  and effect authority come from `src/core/cli/command-registry.mjs`.
- Any mismatch between CLI behavior, docs, and effect-policy is architectural drift.

## Examples

- `aidn runtime project-runtime-state --json` must be read-only by default.
- `aidn codex hydrate-context --context-selection-file <request.json> --json`
  is read-only and refuses output/projection flags; ordinary hydration retains
  its existing hidden-projector effect. Consultation never grants admission.
- `aidn codex workflow-step --view agent --json` retains the existing hidden
  projector effect. An additional complete local diagnostic receipt requires
  `--write`, whose invocation rule is `mutating`; view selection alone does not
  add persistence or write authority.
- `aidn codex workflow-step --view agent --grouped --json` is a read-only
  invocation: no hydration cache or visible projection is written. Adding
  `--write` selects the mutating diagnostic-receipt variant.
- `aidn runtime project-runtime-state --json --write` may project or write only when the command documents that behavior.
- `aidn runtime project-handoff-packet --json` must be read-only by default.
- `aidn runtime mode-migrate --json` must only preview config, schema, and projection changes; `--write` is required to apply them.
- `aidn project config --adapter-file <file> --json` previews; adding `--write`
  makes the exact invocation mutating.
- `aidn runtime shared-coordination-restore --json` previews; adding `--write`
  makes the exact invocation mutating even when the shared backend is
  unavailable and the operation fails before writing.
- `aidn install --dry-run` is preview-only.
- `aidn runtime local-daemon --status --json` is read-only; `--start`,
  `--serve`, and `--stop` are executors.
- Shared sync must stay explicit; it must never happen just because `--json` is present.

## Practical Reading

If you are changing a command flag, read the effect policy, the CLI surface inventory, and the command implementation together.

If those three disagree, treat the mismatch as a bug, not as a documentation style choice.

Host skill migration and restoration are separate preview/mutating variants of
bootstrap. Both require an explicit absolute `--codex-home`; applying requires
`--write --expect-plan`. Neither native trust nor workflow authorization is an
implicit effect of disabling global skills.

Start-session and PR diagnostic hooks do not automatically import projections
after admission. Their wrappers still write diagnostic context and therefore
remain mutating. Explicit `--db-sync` is a separate requested effect. A checkpoint
must preserve an existing canonical SQLite database in dual/db-only and the
configured PostgreSQL scope; writing new session artifacts is a separate
DB-first operation, not a side effect of admitting the next action.


The ordinary STANDARD entry can prepare closed Native owner-retirement,
accounting-reconciliation and authorization-epoch actions. They use the same
explicit action-file/execute/expect-plan boundary and allocate no worker. A
read-only preview may return a signed preparation but creates no key, instance,
intent, source envelope or budget. A source reference is data within the exact
action, separately authenticated by the fixed protected source before writes.
CLI and console retain the original prepared payload across cold application;
Native recovery context comparison cannot authorize a business action.

The admitted_post_assignment action/result v2 uses that same boundary with closed
owner/accounting v2 preparations. It changes neither the command's effect class
nor its flags. Downgrading a v2 payload to the v1 action refuses. Accounting
confirmation does not supply the separate operation grant for a later business
step or the finite Native grant for a new allocation.

A `standard-native-owner-recovery.v1` configuration selects the separate
SQL-only historical owner recovery. In addition to rejected read-only R05
answers and initial scope failures, Windows may retire a dead owner at an
interrupted, still-reserved independent audit before any durable assignment.
A separate case covers a first retained audit assignment that timed out with
a closed checkpoint, no observed response, no result and an unchanged product.
Preview writes nothing and supplies a closed prepared action. Applying requires
that exact saved `--action-file`, `--execute` and `--expect-plan`; JSON output
alone never retires an owner. The entry exposes only the existing owner writer,
with no business execution, accounting reconciliation or Native allocation.

A refused or incomplete `handoff-close` checkpoint skips the wrapper's automatic
DB synchronization, including `--db-sync` requested in that same invocation.
The `handoff_not_completed` reason retains the checkpoint outcome. Synchronizing a visible
projection remains a separate explicit operation; the refused hook must preserve
the canonical evidence it just read.

The private ordinary analysis handoff preparation uses the existing synchronization
use case with a fixed `importIntent: false` capability and full fallback disabled.
That profile refuses any changed audit projection before import and runs repair
diagnostics without canonical repair application. It is not a CLI flag or an
authored JSON capability; the explicit public synchronization defaults remain.
A separately admitted checkpoint first commits only the four proved session
metadata paths. The subsequent CURRENT/runtime refresh uses metadata-aware CAS.
The summary and checkpoint ports recheck current authorization after awaited
preparation and before their first canonical or diagnostic effect. A refusal
there releases the owner without inventing an uncertain business write.


## Common workflow CLI observer process

The registered workflow-run and workflow-console CLI adapters execute in the
invoking CLI process. Their implementation paths, fixed arguments, help
precedence and effect admissions still come from the existing registry and
adapters. This avoids creating a separate target-marked launcher that remains
alive while the resource observer runs. Other target/control processes and
retained owners remain subject to the existing independent discovery.


The unreturned handoff candidate uses the existing operation_disposition and
operation_disposition_accept exact-action boundary. The fixed host selects its
closed v4 plan from authenticated unreturned history; action JSON supplies no
owner, lease, native authorization or new effect capability. Preview is read-only.
Apply and separate acceptance still require explicit intent and the exact
current prepared subject. Recognizing an unreturned capsule does not authorize
repeating the original packet CAS or allocating a model.


The separate before-effect v5 candidate uses the same operation_disposition and
operation_disposition_accept exact-action boundary. A dead unreturned publisher
can receive a distinct current blocked/no-effect confirmation only under the
authenticated fixed beforeimage profile and a fresh controller fence/grant.
Acceptance preserves the original capsule and opens the ordinary blocked-frame
repreparation path. A subsequent publication has a new operation identity and
requires its own current grant; the old packet writer is never replayed.

An ordinary dispatch action for an interrupted corrective Git checkpoint first
reobserves the original process through the host's signed owner observation.
Active or unresolved originals remain read-only waits. A new confirmation after
actual absence uses only the existing exact-commit observer under current
operation permission, followed by ordinary receipt acceptance. It never falls
back to another Git dispatch after an observation or permission refusal. A
staged checkpoint retains its normal first dispatch; a retained confirmation
needs no new observation result. Cancellation and exact-action checks precede
execution. No action kind, JSON capability, Native grant or age ceiling is added.
