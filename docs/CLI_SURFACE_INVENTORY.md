# CLI Surface Inventory

For an interrupted reopening that already has a confirmed second receipt
after an implementation change, `runtime workflow-run --configuration`
supports the optional `retained_reopen_acceptance` object. Supply
`original_execution` (path and sha256 of the original resolved execution),
`instance_sha256`, `operation_id` and `receipt_sha256`. Keep the other
request fields unchanged. Preview first and use only that new action with
`--action-file`, `--execute` and `--expect-plan`. Do not supply Native
authorization, decision sources, controls, replay or simulation. The action
accepts the existing confirmed receipt and does not run the reopening again.

The existing `runtime workflow-run` retained entry accepts
`retained_post_merge` v2 with `boundary: authorized_merge_aligned`, the protected
original configuration, its frozen instance digest, fetch ID and measurement
ID. This explicit entry resumes only fresh R09 measurement and completion after
an authorized merge; it supplies no new merge, fetch, synchronization or Human
authorization. The source verifies accepted history, the settled Native owner,
current provider binding and aligned Git tips before admission. An UNKNOWN
without accepted reconciliation refuses. The original instance and its failed
results remain unchanged. The v1 captured external merge entry stays supported.
Existing preview/`--execute`/`--expect-plan` behavior is unchanged.

`codex workflow-step --transaction --skills <known-skills> --json` prepares one
bounded, read-only workflow observation. It selects grouped consultation,
compact.v2, token-efficiency.v1 and transition history, with a 16 KiB target and
64 KiB maximum. Explicit conflicting view/profile/history selectors refuse.
Missing accepted task policy refuses without hydration or a full fallback.
Existing admissions, canonical scope/revision fences, complete required context,
blockers and coordinator next action are returned together. The additive
`transaction` descriptor in the existing compact.v2 contract states
`preparation-only`, no write authorization, and the fresh admission/CAS/fences
required at the actual writer. Refusal makes the invocation nonzero by default.
`--write` explicitly retains a full local diagnostic receipt; its reference is
included in the final budget. The legacy full default remains available.

`runtime artifact-query --profile active-state.v1 --params-file <relative.json>
--json` is an experimental read-only factual consultation. Parameters are a bounded
worktree-relative JSON object with `schema_version: 1`; optional `scope` pins all
four project/workspace/worktree/runtime identities, `expected_revision` pins a
previous observation, `target_bytes` is 256–65,536 (default 16,384), and
`include_optional` defaults to true. No SQL, arbitrary field expression, backend
override, write or migration flag is accepted. `--manifest --json` discovers the
catalog derived from critical Markdown contracts, field identities, extractors,
section dependencies and the registered profile without querying project state.

`active-state.v2` is an opt-in successor with twenty non-optional facts when an
active session and cycle are present. It retains all sixteen v1 facts and adds
`current_state.updated_at`, `session.state`, `session.attached_cycles` and
`session.carry_over_pending`. The timestamp is always required; the three session
facts are conditional on an active session. The complete work-mode section stays
required. Use the same bounded parameters without `field_ids`: neither factual
profile accepts task, skill, artifact-path or field selectors. The v1 default and
the three task profiles keep their existing requirements and response shape.

The active-state profile reads current/runtime state and the referenced session
and cycle from one canonical DB snapshot, or fenced file observations in files
mode. It keeps known empty lists distinct from absent or uninterpretable values,
detects duplicate fields and conflicting state, and includes full required
sections with source hashes. Canonical JSON is verified against complete source
content; incompatible extraction is rebuilt only in memory. An unsupported
artifact contract refuses. Scope/revision/integrity/backend failures do not fall
back to visible projections. Sources and canonical evidence are never written.
The `runtime-artifact-query.v1` output reports `ok`, `incomplete`, `blocked` or
`manifest`; incomplete/blocked exits 2. Optional fields are omitted first, and an
insufficient mandatory budget returns a refusal with expansion references.
Diagnostics may exceed a tiny requested budget and report their actual size.
The result never replaces required workflow authorities, fresh admission or
write CAS/fences. No installed procedure or native benchmark is changed by this
opt-in surface.

Newly installed state may be conformant while its facts remain `unknown`.
Bootstrap uses the complete canonical context-reload/start-session route and
ordinary admitted state updates before opting into task queries. A task query
does not initialize those facts. If invoked too early it remains incomplete or
blocked; callers stop dependent work rather than silently falling back. The
initial current-state scaffold includes the existing required Blocking Findings
section without converting unknown facts into known values.

Three additional experimental profiles require a bounded `skills` array of
registered skills and the client's effective `governanceAdoption` task policies:
`admission-diagnostic.v1`, `modification-preparation.v1`, and
`verification-closure.v1`. They execute the existing generic pre-write admission
and return its checks, exact refusals, warnings and repair actions. Authority
sections and their dependency closure come from the accepted client bindings;
missing, foreign, changed or unaccepted authorities refuse the consultation.
No package profile accepts or modifies client policy implicitly.

`task` optionally contains `operation` and worktree-relative `paths`. Preparation
requires `task.operation`, bounded audit-relative `artifact_paths`, and semantic
`field_ids`. Targets must resolve to the current/runtime/session/cycle sources
selected by the profile. The engine retains complete canonical content for
extraction; the response exposes preimage hashes, sizes and contract versions.
`ready` means preparation can continue; `write_authorization` remains false.
The actual writer still needs its complete fresh canonical preimage, specific
admission, CAS and execution fence.

Closure requires closure skills and includes the complete session close report,
cycle tracking section, accepted criteria/evidence units and checks actually
executed by pre-write admission. `evidence_status: consulted-not-certified` and
`completion_authorized: false` do not claim that closure-specific checks ran or
that a receipt is valid. Existing closure procedures execute and retain those
checks. Consultation never closes a cycle or session.

`codex workflow-step --view agent --grouped --artifact-query-profile <profile>
--json` opts into a common consultation. Optional
`--artifact-query-params-file <relative.json>` supplies its parameters; the
workflow supplies its own skills. Use that file's `task` rather than a second
`--context-task-file`. Admissions are reused only within the invocation, with
the existing fresh publication fence. Canonical reads are shared, one hydration
serves admitted skills, and identical mandatory authority bodies are referenced
once in the final agent representation. A global coordinator stop suppresses
the consultation and hydration. Failed consultation also prevents hydration.
The default complete-JSON target is 16,384 bytes and maximum 65,536; both include
the query, checks, history, selected units and transport metadata. A smaller
query `target_bytes` supplied in the parameters file remains binding during
selection and projection. Existing refusals retain their minimum and expansion
references. Optional units may be omitted explicitly; mandatory units are never
truncated. Historical
workflows and default projections remain available.
The scoped hydration path requires an explicitly prepared index; a missing
index refuses the workflow context without creating one. Runtime artifact
queries use the selected SQL authority and never fall back to visible Markdown.

`--projection-profile compact.v2` selects `codex-workflow-step-agent-compact.v2`.
It preserves the compact.v1 decisions and checks while storing identical context
decision sets once in `decision_sets` and repeated artifact source identities in
`context_sources`. Context `decisions_ref` and artifact/metadata `source_ref`
resolve by SHA-256 ID inside those same-response tables. Each row has exactly one
inline value or reference; differing revisions or values remain distinct. Bodies,
admissions, checks, refusal reasons and each skill's history remain complete.
Tables participate in the existing final JSON budget and are pruned with their
units. Delta readers expand and validate bindings before their ordinary integrity
and scope checks; invalid references trigger a fresh full selection. These
references grant no write authorization and cause no persistence. Default and
compact.v1 shapes remain available.

The internal `createOrderedClosureSequence` research composition adds no public
command. An explicitly bound host can execute its selected terminal segments
through the existing admission, CAS artifact, runtime projector and strict hook
commands below. Each command retains its existing effects and contracts. Pure
preview and explicit execution, supported modes and partial/refusal semantics
are documented in [the experiment](ORDERED_CLOSURE_EXPERIMENT.md).
The internal [artifact intent compiler](ARTIFACT_INTENT_PREPARATION_EXPERIMENT.md)
prepares batch drafts and exact mutations without a new CLI or effect. Its
terminal consumer invokes those existing commands through the same engine;
creation drafts require the existing create-only CAS port, never unchecked upsert.

`aidn runtime pre-write-admit --view agent --json` and
`aidn runtime coordinator-next-action --view agent --json` are read-only,
versioned compact projections. The canonical decision is evaluated first. They
retain scope identities, activation revision, observed sources, checks, policy,
blockers, warnings, repair findings, routing and stop decisions. A specific native
patch's complete `write_decision` is retained unchanged. Admission omits the static
concept-policy inventory and backend driver-distribution descriptions. Coordinator
projection omits the derived packet body; routing, transition, consistency and
repair diagnostics remain. Different packet observations remain distinct.

`aidn codex workflow-step --view agent --projection-profile compact.v1 --json`
selects `codex-workflow-step-agent-compact.v1`. It reuses the existing compact
admissions and exact selected context units, projecting only the bulky next action.
It composes with grouped selection, total JSON budgets, history and delta; the
original full default and `codex-workflow-step-agent.v1` remain unchanged.
Effects and explicit `--write` receipt intent remain those of the selected workflow
invocation. A complete diagnostic receipt still retains the full original observation.

The standalone projections use `runtime-pre-write-admit-agent.v1` and
`runtime-coordinator-next-action-agent.v1`. Their unavailable/invalid-input form
is a complete JSON refusal with `ok: false` and `stop_required: true`, without
invented scope, source revision or proof. `full_output` describes a fresh full
read and explicitly says `retained: false`; it is not a receipt or replay promise.
The view neither performs repairs nor adds persistence, fallback, approval or
reusable admission. Native token gains require a separate native comparison.

`codex workflow-step --view agent --json` is an opt-in, versioned projection of
the existing per-skill workflow. It retains admissions, blockers, scope, source
revisions and complete selected excerpts, sharing exact duplicate artifact bodies
without combining different revisions. Default full output remains unchanged.
It keeps the existing hidden-projector effect. Adding `--write` explicitly stores
a complete local diagnostic receipt with a `mutating` invocation rule;
selecting a view alone adds no writes.

Adding `--grouped` to the agent view selects invocation-local shared observation,
separate admissions, coordinator-stop handling and one common hydration for the
admitted skills. Blocked skills have no rich context. The result is fenced
against fresh local, activation, canonical and shared-state revisions before
publication. It currently requires initialized Git and canonical runtime paths.
It never grants reusable write authorization or changes the legacy default.

`--context-profile token-efficiency.v1` additionally selects client-accepted task
policies and a binding final JSON target (16,384 bytes, maximum 65,536). Its optional
`--context-task-file` contains additive operation/affected-path query data. It
requires the grouped agent path. Known configured skills use complete sections
and dependency closure; unknown skills or missing mandatory policies return a
blocked result with remediation and no hydration. There is no implicit full
fallback or budget expansion. Explicit full diagnostics remain available by
omitting the bounded profile and selecting `--view full`.
The final JSON includes refusals, history, provenance, transport and receipt
metadata. Optional closure is omitted first; an insufficient mandatory target
returns an explicit blocked result with expansion references. Refusal metadata
can exceed a tiny requested limit and reports that fact. No authority is silently
truncated, accepted or written by this selector.

`--context-baseline-file` adds optional-unit differential consultation to that
profile. It accepts a complete prior agent response or complete worktree-local
workflow receipt previously retained with explicit `--write`; the receipt remains
an untrusted hint and reading it adds no write. Invalid prior observations fall
back to fresh complete selection and
mandatory authority closure is always sent. `--history-view transitions` groups
only well-bound identical typed decisions while retaining distinct execution
references. Unknown canonical history revisions remain separate. Both remain
read-only without explicit diagnostic retention. Argument-validation or dispatch
exceptions after common CLI activation use
`codex-workflow-step-agent-error.v1`, with repair actions and no claimed source
revision or admission. Grouped reads reject stale checkout-rule copies and use
canonical dual-mode runtime state instead of stale visible digests.

The internal `codex run-json-hook` wrapper also accepts `--view agent --json`:
flat decisions, errors and refusal/sync/exit semantics remain intact, with the
existing raw evidence available by hash and reference. Optional `--write` retains
the complete diagnostic outcome. `--verbose` and `--include-raw` conflict with
this view. It remains a mutating hook wrapper; formatting never grants admission.
Neither projection changes installed procedures or proves native token savings.

`runtime artifact-store list --view agent --limit 10000 --json` is an opt-in
compact project inventory. It resolves configured canonical authority (files,
SQLite or PostgreSQL), exposes references/revisions without bodies or canonical
duplicates, and explicitly reports `inventory.complete`, total count and limit.
Only a complete observation supports conditional absence. Alternate audit roots,
SQLite overrides and template-selector combinations are rejected for this view.
Default full list output is unchanged. Inventory is consultative, not admission.

Canonical `db-first-artifact --replace ... --expect-sha256 ...` performs the
preimage read, exact replacement, metadata preservation, canonical reconstruction
and write inside one existing adapter transaction. PostgreSQL uses one worker
exchange rather than a detached get plus CAS. The public command/output and
ordinary full-content CAS capability remain unchanged. Scope reservation fences,
revision conflicts and explicit projection policy remain enforced.

Date: 2026-05-23
Status: current codebase inventory

Purpose:

- make the user-facing CLI surface explicit
- distinguish stable public entrypoints from experimental and internal surfaces
- keep the inventory aligned with `bin/aidn.mjs`, `package.json`, `README.md`, and `src/core/cli/effect-policy.mjs`

## Stable public entrypoints

These are the durable surfaces exposed through `aidn` today:

- `aidn install` with optional `--standard-authorization FILE` for an approved
  STANDARD decision issuer policy. `--standard-windows-operator-enrollment FILE`
  previews a Windows authority plan with `--dry-run`. Applying that action
  requires `--expect-windows-operator-plan SHA256` and Windows consent.
- `aidn bootstrap`
- `aidn build-release`
- `aidn setup`
- `aidn update`
- Windows STANDARD installation via `aidn install --standard-codex-configuration FILE`
  or `aidn project add --standard-codex-configuration FILE`. An installed issuer
  policy can be reused. `--standard-authorization FILE` enrolls an approved policy
  in the same installation. The global launcher follows the active engine.
- `aidn rollback`
- `aidn doctor`
- `aidn help` / `aidn --help` / `aidn -h`
- `aidn version` / `aidn --version` / `aidn -v`
- `aidn codex`
- `aidn runtime`
- `aidn project`

The single dispatch registry is `src/core/cli/command-registry.mjs`.
`bin/aidn.mjs` and the machine-readable catalog import that same structured
registry. Options are derived only from each command's effective `parseArgs`
function. `tools/verify/verify-surface-catalog.mjs` enforces the closure in both
directions, rejects incomplete or duplicate descriptors and unknown options
through the real entrypoints, and excludes arguments passed to child processes.

## Stable public command families

These command families are intended for users and are covered by public effect policies and/or JSON contracts:

- `aidn project config --list --json`
- `aidn project add --target PATH --json`
- `aidn project migrate --target PATH --json`
- `aidn project list --json`
- `aidn project remove --id ID --json`
- `aidn update --check --json`
- `aidn update --release latest --json`
- `aidn rollback --json`
- `aidn doctor --target PATH --json`

Global management applies only with `--write --expect-plan ID`; a wizard
confirmation invokes that same exact plan. `--json` is formatting only and never
authorizes writes. Global commands use `global-management.v1`. See
[global setup](GLOBAL_SETUP.md) for installation and qualification boundaries.
`aidn setup` is an interactive executor; its confirmation can apply changes.
`aidn setup --json` instead previews noninteractively. Source development and
legacy bootstrap remain explicit entry points, never launcher fallbacks.
`project add --postgres-mode install --postgres-version VERSION --connection-ref
env:NAME --admin-connection-ref env:ADMIN` additionally plans local PostgreSQL
provisioning and explicit empty-database initialization. Existing PostgreSQL
resources use `--connection-ref` alone with `verify-only`; global updates always
retain that policy. `--resume` resumes the frozen provisioning transaction.

- `aidn bootstrap --json`
- `aidn bootstrap --dry-run --json`
- `aidn bootstrap --diagnose --json`
- `aidn bootstrap --authorize --json`
- `aidn bootstrap --authorize --write --json`
- `aidn bootstrap --revoke --json`
- `aidn bootstrap --revoke --write --json`
- `aidn bootstrap --repair --json`
- `aidn bootstrap --repair --write --json`
- `aidn bootstrap --resume --json`
- `aidn bootstrap --resume --write --json`
- `aidn bootstrap --rollback --json`
- `aidn bootstrap --rollback --write --json`
- `aidn bootstrap --uninstall --json`
- `aidn bootstrap --uninstall --write --json`

Bootstrap diagnostic and lifecycle commands accept `--scope installation` to
select all recorded local installer assets. The default `codex-integration`
scope remains limited to Codex assets. The scope changes the selected ownership
set, never write intent: lifecycle applies still require both `--write` and
`--expect-plan PLAN_ID`. Diagnostic stays read-only in either scope. The common
`installation_plan` in ordinary bootstrap previews covers local assets,
generated documents, configuration and separately declared persistence effects.
`aidn install --verify-after-install` includes verification in successful-install
finalization; `--verify` retains its read-only verification behavior.

- `aidn project config --wizard --write`
- `aidn project config --adapter-file <file> --json` (preview)
- `aidn project config --adapter-file <file> --write --json` (apply)
- `aidn project config --init-defaults --project-name <name> --json` (preview)
- `aidn project config --init-defaults --project-name <name> --write --json`
- `aidn project config --migrate-adapter --json` (preview)
- `aidn project config --migrate-adapter --write --json`
- `aidn runtime db-status --json`
- `aidn runtime db-only-readiness --json`
- `aidn runtime persistence-status --json`
- `aidn runtime persistence-adopt --json`
- `aidn runtime db-migrate --json` (preview) and `--write --json` (apply)
- `aidn runtime persistence-migrate --json` (preview alias) and `--write --json` (apply)
- `aidn runtime db-backup --json`
- `aidn runtime persistence-backup --json`
- `aidn runtime persistence-source-diagnose --json`
- `aidn runtime persistence-source-normalize --json`
- `aidn runtime artifact-fetch --json`
- `aidn runtime visible-artifacts-cleanup --json`
- `aidn runtime visible-artifacts-restore --json`
- `aidn runtime state-reanchor --json`
- `aidn runtime shared-coordination-status --json`
- `aidn runtime shared-coordination-projects --json`
- `aidn runtime agent-run --configuration <file> --plan <file> --json`
- `aidn runtime workflow-inspect --target <root> --json`
- `aidn runtime workflow-run --target <root> --configuration <file> --json`
  - Defaults to the structured agentic engine for every new workflow. Execution
    requires `--execute --authorization <file> --expect-plan <sha256>` for
    Native execution; STANDARD resource and deterministic actions use the exact
    action boundary below. JSON and preview start no native client. `--engine legacy` explicitly selects the
    sequential compatibility lifecycle and retains its plan/shared-sync admission.
    An explicit `standard-workflow-execution.v1` configuration selects the
    published STANDARD catalog/model and the common mixed host. Its `execution`
    supplies project/native pins and roots; the host supplies the model, skills,
    typed activity outputs and implementation pins. If `validation_profile` is
    supplied, its pinned profile and boundary configuration are read before host
    creation. Windows
    validation snapshot/scratch and sandboxed executable paths must not be
    below Native denied roots; a conflicting layout returns
    `STANDARD_VALIDATION_NATIVE_READ_CONFLICT` without starting a workflow or
    repairing permissions. This check does not qualify the validator.
    Its `evidence_root` must also be covered by an explicit
    `execution.native.protected_roots` entry; otherwise
    `STANDARD_VALIDATION_EVIDENCE_UNPROTECTED` refuses before host/provider
    construction or Native allocation. This declaration check does not attest
    ACLs, repair Windows setup or reconcile an existing UNKNOWN. Historical
    recovery still requires its original protected witnesses and exact subject.
    A `standard-native-owner-recovery.v1` configuration selects historical
    retirement of a closed read-only R05 actor whose answer was rejected, or
    the initial scope-lookup failure before any Native assignment. The latter
    requires one signed failed allocation, an unchanged initial instance and
    product, a pending read-only R05, returned dispatch, signed tree closure
    and a terminated original parent.
    It names the SQL target, instance/hash, dispatch/generation and pinned
    resolved `original_configuration`. Preview authenticates the original
    source, unchanged product, checkpoint delta or initial-failure witness,
    closure and terminated creator
    and returns `standard-native-owner-recovery-action.v1` without writes.
    Apply requires the saved `--action-file`, `--execute` and exact
    `--expect-plan`. Its existing owner receipt preserves the failed Native history
    and grants no accounting reconciliation, business completion, resumption
    or Native renewal. FILES, other actors/failures and changed evidence refuse.
    A `standard-session-close-recovery.v1` configuration names `target_root`,
    `instance_id`, `operation_id` and the pinned resolved `original_configuration`.
    It previews only the bounded returned final-hook failure with unchanged
    canonical preimages, original start run and exactly three checkpoint events.
    `--execute --expect-plan` archives the authenticated abandoned owner and
    records a separate `reconciled_checkpoint_only` disposition. Old UNKNOWN
    receipts and instance remain immutable; session closure and workflow
    continuation remain false. Authorization/action/decision/control inputs
    cannot substitute evidence. Completed replay is inert. Ambiguous business
    postimages, additional close events and active/unavailable processes refuse.
    A separate `standard-validation-launch-recovery.v1` configuration selects
    the bounded historical Windows launch recovery. It names `target_root`,
    `instance_id`, `operation_id`, and pinned `original_configuration` (the
    resolved execution) and `validation_profile` references. Preview authenticates
    the retained occurrence and current context without writing. Explicit
    `--execute --expect-plan <sha256>` records a separate disposition and retires
    the exact abandoned local owner. No authorization/action/decision/control
    file can substitute evidence in this route. It recognizes only the reviewed
    client failure before sandbox command startup, with the outer Job closed
    and fresh complete child-runner observations. Supported failures are the
    exact reviewed logon error 267 and setup-helper cancellation 1223. The latter
    also requires complete, untruncated v2 stderr evidence. Only the first check
    of a plan with at most 64 checks and a ten-minute maximum can be reconstructed;
    its exact request and complete launcher hashes must match the only launch
    for that plan. A shared journal may also contain up to 64 earlier successful
    Native plans. Each protected result manifest must account for every check
    with matching requests and closed processes before the interrupted launch.
    Missing, duplicate, overlapping or unexplained operations refuse recovery.
    The original UNKNOWN receipt and instance remain unchanged. The result
    reports `reconciled_not_started`, never a passing validation or resumed
    workflow. A completed replay returns its retained result without writing;
    continuation requires a separate compatible entry and current validation.
    Save the returned `preview`
    object for each action. The optional `parameters.entry_point` is `session`
    by default. `{ "kind": "owned_cycle", "checkpoint_operation_id": "op_<40 hex>" }`
    requires an existing unambiguous OPEN COMMITTING cycle owned by
    `parameters.session.session_id` in the configured canonical store. Its
    accepted checkpoint, physical completion, current business/product pins
    and current R05 gate must still agree; retained alignment is authenticated.
    A new technical instance then rejoins the cycle context refresh, current
    entry admission and planning/work chain, preserving the session, cycle and
    branch. It does not rerun session setup, ask for the mode again or migrate
    old instance receipts. Missing ownership or unresolved effects refuse.
    Apply the returned `preview`
    object with `--action-file <file> --execute --expect-plan <sha256>`.
    Each invocation admits one exact action. A Native allocation that returns a
    failed result with a matching authenticated journal and confirmed process
    tree closure keeps the first failure in `result.details.first_failure`.
    `result.process_status` reflects the authenticated cursor,
    `result.workflow_completed` is false, and recovery remains a separate action.
    Native resource actions use
    `standard-workflow-native-action.v1`: `native_owner_retire`,
    `native_allocation_reconcile`, and `native_authorization_epoch`. A failed
    no-assignment allocation first offers physical-owner retirement, then
    independently sourced accounting reconciliation. A closed read-only storage
    stop with a missing checkpoint may retire only its abandoned physical owner
    through the same v1 action after signed-prefix/product and termination checks.
    Its missing checkpoint and unknown accounting stay in the original journal.
    For admitted accepted work,
    action/result v2 adds the explicit `admitted_post_assignment` profile and
    closed owner/accounting v2 preparations through the same flags and source
    boundary. Unknown or unadmitted work remains refused. Before a later allocation,
    a distinct finite epoch remains mandatory. These actions start no worker
    and return their versioned Native result, with no completed-workflow
    claim. A missing `source_ref` leaves application unavailable. Supply the
    exact prepared request to the independent issuer, fill only its logical
    source reference in the saved action, then preview with `--action-file`
    again and use the resulting digest for explicit execution. The host still
    authenticates the source and the original/current private subject; a JSON
    reference grants no permission. CLI and console resubmit the same prepared
    action, including after an owned Native postimage lost acknowledgement.
    A pinned call entry or return
    previews as `standard-workflow-call-action.v1`. The saved action binds the
    instance, model, authority context, occurrence, event and predicted hash.
    Explicit application records one canonical call transition and reports
    `standard-workflow-call-result.v1`. It uses no native authorization or
    business operation. A missing durable key first offers
    a separate `prepare_host` action; initialization follows with the real key
    identity. `AIDN_STANDARD_HOST_HOME` is an existing external protected host
    directory, never a request-selected authority. Decisions use
    `--decision-source <ref>`. Control delivery uses `--control-source <ref>`.
    At a published initial or corrective review wait, `aidn:external-merge`
    selects a protected, read-only merge observation. Exact action-file
    execution with the same selector reserves and delivers the external
    observation. The incident disposition and R09 effects have separate
    authorization. The published L2 external-merge continuation also selects
    incident record before R09 and resolve/trace/cleanup after its accepted
    completion; each write uses its own exact action-file authorization.
    Ordinary and L1 merges skip incident writes. An open PR waits, and a closure without merge is reported
    separately.
    An interrupted corrective Git checkpoint uses the existing `dispatch`
    action. Its preview freshly reads the signed original-process observation;
    active or unresolved producers remain read-only waits. After observed
    absence, exact action-file execution invokes the existing commit witness
    observer under current operation permission and accepts its confirmation.
    It preserves prior UNKNOWN results and never repeats the Git commit. A
    confirmation already retained before acceptance is accepted without another
    result append. A staged checkpoint still takes its ordinary first dispatch.
    With no source selector, a recoverable R09 question previews a
    `question_recovery` action. Apply the saved action with the same exact
    `--action-file --execute --expect-plan` boundary. The action records the
    disposition of the previous intent. The next preview either prepares a
    new question or continues through the verified alignment and completion
    operations.
    For an interrupted corrective reopening with an original UNKNOWN receipt
    and all three exact postimages,
    STANDARD can preview an `operation_disposition` action. Applying its exact
    action file records one confirmed receipt and preserves the original
    UNKNOWN. The next preview is a separate `operation_disposition_accept`
    action bound to that receipt and current journal. Apply that exact action
    to advance the reducer to the corrective checkpoint. Each action needs
    its own explicit execution and current protected authority.
    For a known partial cleanup of an L2 external-merge incident, the same
    `operation_disposition` action finishes only the remaining trace and temporary
    tracker writes from the original closure plan. It preserves the original
    UNKNOWN and every later captured result. Current permission and the exact
    expected business state are required; foreign changes or unresolved ownership
    keep reconciliation pending. A captured result can be adopted after an
    interruption without repeating business writes. The next explicit
    `operation_disposition_accept` action accepts that retained result separately.
    A returned UNKNOWN packet publication uses the separate closed v3
    one-packet disposition. Under current exact-action permission and a proved
    terminated producer, it finishes only a pending HANDOFF-PACKET projection;
    it never repeats the canonical packet CAS. DB-only creates no visible
    export. The original UNKNOWN and captured confirmation stay separate.
    A fresh authorized adoption can append the captured receipt after a crash
    without invoking the business port again. Acceptance remains a separate
    exact action. Preview retires no owner and starts no Native client.
    An unreturned publisher at its exact canonical postimage uses the closed v4
    disposition. The original running capsule stays unchanged; the current
    confirmation is the first returned result and repeats no packet CAS.
    A terminated unreturned publisher whose exact packet beforeimage and metadata
    remain unchanged uses the closed v5 disposition. Its current confirmation is
    blocked/no-effect. The separate acceptance leaves publication incomplete.
    Publishing then requires a fresh operation intention and current permission.
    Both profiles preserve the original absent return and Native accounting.
    If a process stopped after acceptance and left its exact authenticated
    acceptance control lease held, the same explicit acceptance action can retire
    that control with current permission, including after the operation completed.
    It preserves the accepted history and business data. Unknown business ownership
    or an unrelated lease does not authorize retirement.
    `--replay` and `--simulate` observe retained model/events without writes or
    Native allocation. The console run action forwards these same selectors.
    Custom native-only v1/v2 graphs keep their owned runner; raw v2 control facts
    remain refused. Historical instances are not converted. Source wiring is
    partial. An optional protected host manifest binds GitHub push, PR opening,
    review reads, inline replies and thread resolution as specified in ADR-0025. Exact initialization checks
    the configured identity. For either PR review wait, a reviewer pinned in
    the protected manifest enables `--control-source` with the opaque GitHub
    review node ID or the completed/no-findings Codex summary comment node ID.
    A summary retains its original content/time and supplies no approval.
    Delivery requires the authenticated provider result and signed
    context. Replay and simulation perform no GitHub or credential I/O.
- `aidn runtime workflow-action --target <root> --request <file> --json`
  - A STANDARD run preview returns `action.request` with its closed
    `input.preparedAction`. Save this returned request and resubmit it with
    `--execute --expect-plan <outer action_sha256>`. The browser retains the same
    request under its explicit approval. The original operation or call plan is preserved;
    current authority, freshness and CAS are still checked. A retained R08
    reply, resolution or merge dispatch uses the same explicit action to record the
    postimage through read-only provider recovery. An absent postimage keeps
    the occurrence waiting.
    For an R08 resolution exception, `--decision-source` selects an authenticated
    human source for the exact question and documented rationale. Applying the
    reviewed action records a typed no-effect receipt. The receipt covers only
    the unresolved thread gate and leaves checks and merge consent separate.
    A protected GitHub manifest can pin required checks to its target ref.
    STANDARD records a read-only check receipt on the exact HEAD. A separate
    `--decision-source` selects a signed merge decision for the current
    question. A receipted v2 approval remains valid for the exact repository,
    PR, HEAD and target ref. Later use authenticates the original captured
    source under current permission and rechecks the current merge conditions.
    The transport envelope must be fresh at capture; its expiry does not erase
    that accepted choice. Legacy v1 approvals and explicitly timed review
    exceptions retain their expiry checks. A protected host that opts in with
    `merge_method: "MERGE"` can prepare the separate exact merge action.
    Applying that action requires its reviewed digest and host grant. A
    confirmed or exactly recovered merge enables a distinct authorized
    `session_pr_post_merge_checkout` operation before the R09 fetch. It returns
    from the delivered session branch to the clean local source checkout while
    preserving both branch tips. An already prepared source checkout records
    no effect. Its exact HEAD reflog witness supports read-only recovery;
    an unowned checkout cannot confirm the operation. The following R09 fetch
    retains its source-checkout guard. The next read-only observation
    measures current divergence. Divergence stays pending. An aligned
    observation leaves the workflow waiting for final local reconciliation.
    A prepared action and
    `actionFile` cannot be combined. JSON alone grants no effect.
- `aidn runtime workflow-dashboard --target <root> --json`
- `aidn runtime agent-run-status --configuration <file> --run <id> --json`
- `aidn runtime agent-run-resume --configuration <file> --run <id> --json`
- `aidn runtime agent-run-cancel --configuration <file> --run <id> --json`
- `aidn runtime agent-run-cleanup --configuration <file> --run <id> --json`
- `aidn runtime governance-diagnostics --json`
  - Additive `governance_adoption` separates package/client declarations, dated
    applicability, declared control kinds, human responsibilities and omissions;
    conformance, execution and native qualification remain unevaluated.
- `aidn runtime list-agent-adapters --json`
- `aidn runtime verify-agent-roster --json`
- `aidn runtime handoff-admit --json`
  - configured PostgreSQL is the canonical admission source, including with
    visible bootstrap anchors; db-only SQLite also selects the canonical store.
    The packet, current/runtime heads, cycle consistency and required audit
    artifacts share that source priority. Unavailable or ambiguous canonical
    state stops admission without falling back to visible files or local SQLite.
    Files mode without PostgreSQL and dual SQLite retain visible-file precedence.
- `aidn runtime pre-write-admit --json`

  `cycle-create` resolves canonical DB-backed context. A verified session with an
  explicit `active_cycle: none` can report `cycle_create_initial_state_verified`
  when cycle timestamp comparison is not applicable. Freshness remains `unknown`;
  stale state, missing canonical facts, repair and Git gates still block. This
  generic admission never authorizes an arbitrary native write.
  - Optional `--native-request-stdin` reads native V4A request JSON and returns
    specific scope admission. It remains read-only; generic admission is not
    universal write permission. See [specific admission](CODEX_INTEGRATION.md#specific-native-write-admission).
- `aidn codex hydrate-context --json`
  - `--context-selection-file <request.json>` is an opt-in read-only consultation
    with complete scoped units; it refuses output/projection writes and returns
    exit 2 with a complete JSON response when required knowledge is unavailable
  - hidden bundle output defaults to `.aidn/runtime/context/hydrated-context.json`
  - strict `db-only` does not auto-project visible files
  - use `--materialize-visible-artifacts` to intentionally write managed visible exports
- `aidn codex workflow-step --json`
  - batches pre-write admission, hidden context hydration, and coordinator next-action computation in one process
  - does not execute skill hooks or materialize visible artifacts
  - shared runtime synchronization remains explicit and is not implied by `--json`

## Advanced public command families

The three experimental `workflow-*` console commands share one application
service with the loopback dashboard; see [the console guide](WORKFLOW_CONSOLE.md).
Inspection is read-only. Actions require the exact preview hash and explicit
`--write` or `--execute`, plus `--sync-relay` for run effects. Dashboard startup
requires `--serve`; JSON alone opens no listener. Their self-guarded adapters
preserve current instance/selection admission and the existing supervisor,
including historical status/cancellation after revocation. No SQL or alternate
execution route is exposed by the browser.

The five `agent-run*` commands are opt-in supervision candidates. They use
`tools/runtime/agent-run-cli.mjs` and one schema per command under `cli-output`.

The explicit plan v2 profile `codex-cooperative.v1` preserves the same commands
and mutation flags. Its preview adds the assurance profile, required guarantees,
read-isolation limitations and qualification status to
`action.preconditions.native`, all covered by `action_sha256`. `not_checked`
is a declaration only; `qualified` requires the exact native worker and
validation evidence. V1 plans retain their historical shape and semantics.
Cancellation and status do not run a native qualification probe.
Plan v3/profile `codex-cooperative.v2` additionally declares
`network_isolation: not_guaranteed`, removes network denial from its required
guarantees and binds only to boundary configuration/qualification v4. The
limitation participates in the action hash. Existing profiles and flags retain
their semantics; there is no implicit profile replacement or availability grant.
Each output is one JSON document; raw Codex events remain local evidence. Existing
workflow adapters and sequential commands retain their contracts.

| Command | Default effect | Explicit application |
| --- | --- | --- |
| `agent-run` | Preview a frozen plan and local configuration | `--execute --expect-plan <action_sha256> --sync-relay` |
| `agent-run-status` | Read execution, attempts, validation, integration and cleanup separately | No write selector |
| `agent-run-resume` | Preview reconciliation and remaining work | `--execute --expect-plan <action_sha256> --sync-relay` |
| `agent-run-cancel` | Preview a durable stop request for the current generation | `--execute --expect-plan <action_sha256> --sync-relay` |
| `agent-run-cleanup` | Preview eligible, retained resources of a completed run | `--write --expect-plan <action_sha256> --sync-relay` |

All accept `--target <root>`, `--configuration <file>` and `--json`.
Explicit `agent-run-configuration.v2` adds a frozen workflow segment binding.
Its contracted selection appears at `action.preconditions.workflow` and enters
the exact action hash. V1 configuration remains unchanged. Selection preserves
canonical admission, scope/DAG authority, reservation and native qualification;
it does not traverse the macro graph. See
[segment preparation and evidence](WORKFLOW_SEGMENT_EXECUTION.md).
`agent-run` requires `--plan <file>`; the other four require `--run <id>`.
`--help`/`-h` is read-only and returns before configuration or native discovery.
`--dry-run` is preview-only and cannot combine with effect selectors or
`--sync-relay`. Duplicate, unknown and contradictory options are refused.
`--expect-plan` names the preview's **action_sha256**, not merely the execution
plan digest: target, configuration, base, activation, generation and material
preconditions are re-observed before any apply. Heartbeat timestamps alone do
not invalidate the action.

OneDrive workspaces, task scopes and configuration/evidence paths are excluded
by the agent execution path policy. Excluded destinations are rejected before
target observation, including known local Git and installation pointers. No
OneDrive ACL is changed; this policy is not a Windows read-denial guarantee.

Preview creates no run, claim, lease, heartbeat, worktree, archive or schema, and
does not launch a native metadata observer. PostgreSQL read-only readiness and
canonical state must be available. The local configuration pins the prepared
catalogue, engine, client, helper, native profile/consent, Git executable and
verification authority. Its canonical digest is bound by
`plan.supervision.configuration_sha256`. Model and effort have no silent fallback.

Cancellation records a request; it does not report stopped descendants until the
supervisor observes their termination. Resume first reconciles uncertain work.
Cleanup is restricted to completed runs after every supervisor and child has
stopped. It archives exact owned worktree bytes before the durable cleanup
intention and removes only that intention's resources. It preserves source
commits and evidence; failed runs, conflicts and indeterminate processes remain
available for diagnosis. No general worktree administration command is added.

Sandbox installation and repair, native authentication and hook trust use Codex's
official controls outside `agent-run*`. No lifecycle command invokes Windows
setup, modifies sandbox accounts/ACLs/network policy or copies profile history
as a repair. AIDN retains admission, PostgreSQL ownership, task dependencies,
bounded execution, observed descendant termination, integration and exact-SHA
audit. An availability failure is a refusal, never an implicit setup request.

The native initial capacity is four prepared worker roots on Windows with an
explicit preexisting profile. Every root requires actual native trust observation,
and the exact candidate still needs separate execution and confinement evidence.
See [native qualification](AGENT_EXECUTION_NATIVE_QUALIFICATION.md).
The current validation backend refuses with `SANDBOX_EXISTING_ONLY_UNSUPPORTED`
before launching a native process: its existing-state path cannot satisfy the
required absence of provisioning. These public candidates remain previewable;
the final native run is UNAVAILABLE.

These surfaces are public and contract-backed, but they are more operational or coordination-sensitive than the stable core families above:

- `aidn runtime shared-runtime-reanchor --json`
- `aidn runtime shared-coordination-bootstrap --json`
- `aidn runtime shared-coordination-backup --json`
- `aidn runtime shared-coordination-restore --json` (preview) and
  `--write --json` (apply)
- `aidn runtime shared-coordination-doctor --json`
- `aidn runtime shared-coordination-migrate --json`
- `aidn runtime project-agent-health-summary --json`
- `aidn runtime project-agent-selection-summary --json`
- `aidn runtime project-integration-risk --json`
- `aidn runtime project-multi-agent-status --json`
- `aidn runtime project-coordination-summary --json`
- `aidn runtime sync-db-first --json`
- `aidn runtime sync-db-first-selective --json`
- `aidn runtime mode-migrate --to dual|db-only --json` previews a verified legacy migration or SQL profile change; add `--write` to copy legacy content and publish configuration last. `--backend sqlite|postgres` and `--connection-ref env:NAME` select a new SQL destination for legacy FILES. Existing SQL backend changes use persistence adoption. Repair and materialization remain separate explicit commands. See [migration instructions](INSTALL.md#retired-files-state-migration).
- `aidn runtime session-plan --json`
- `aidn runtime db-first-artifact --json`
- `aidn runtime artifact-store list --json`
- `aidn runtime artifact-store list --templates --json` discovers exact standard model references
- `aidn runtime artifact-store get --json`
- `aidn runtime artifact-store upsert --json`
- `aidn runtime artifact-store materialize --json`

Artifact commands select the configured runtime backend. PostgreSQL upserts
write only the named artifact, its blob/head and associated session/cycle row
inside one transaction, using an existing compatible schema and unambiguous
scope. They do not adopt a store or rebuild its index. `--path` is relative to
the audit root (for example `sessions/S001-example.md`); do not prefix it
with the audit root. The additive `backend` field identifies
the store; the legacy v1 `sqlite_file` field is empty for PostgreSQL.
When the resolved durable runtime scope and its legacy path scope coexist,
artifact commands select the durable scope, like canonical snapshot reads.
The legacy scope is eligible only when durable-scope metadata is absent. A
missing artifact within the selected scope never falls back to legacy content;
no implicit merge, deletion or migration of either scope occurs.
`list`, `get` and materialization previews remain read-only. JSON formatting
does not authorize an upsert or materialization; their existing effect rules
remain unchanged. PostgreSQL checkpoints read the canonical backend and skip
implicit index imports with reason `postgres_canonical_backend`.

For conditional project artifacts, `artifact-store list --limit 10000 --json`
returns the selected canonical scope up to the existing supported PostgreSQL
limit. Fewer than 10000 returned rows establishes completeness for that read;
a full limit is inconclusive, never evidence of absence. Use exact returned
paths and read every required or positively present conditional artifact. This
does not downgrade a later missing read, authorize a write or establish future
freshness. Standard models use the dedicated complete `--templates` selector.

`artifact-store list --templates` derives its complete standard asset membership
from the executing package's `scaffold/docs_audit` distribution (ADR-0013), without
a parallel name mapping. It returns exact audit-relative `path`, contextual title,
distribution and current source hashes, `read_method` and `projection_path`.
Project template contents remain governed artifacts:
canonical SQLite in dual/db-only, and configured PostgreSQL regardless of visible
anchors. This inventory reads one fresh database snapshot without list truncation;
it never imports, repairs, aliases or materializes. Missing distributed project
models, duplicate references, unavailable scope/backend and unsafe links fail.
The returned observation is consultative: obtain the required complete models via
batch `artifact-fetch` from the selected SQL authority.
Admission, freshness, revision and closure checks remain separate and mandatory.
Artifact consultation and writes support an explicit `--view agent`. This v1
view keeps the existing result envelope, backend, identity, SHA256, verdict and
materialization evidence. Fetch retains text while omitting duplicate canonical
rendering; writes return metadata without either document body. The default JSON
remains complete. Expand a receipt with `runtime artifact-fetch --path <path>
--json`; a receipt is an observation, not a stored snapshot of a future revision.

`runtime artifact-fetch --path <path> --view agent --heading "## Exact heading"
returns `context_excerpt` separately from artifact metadata: the complete ATX
section includes nested headings and exceptions, with line range, full-source
SHA256 and excerpt SHA256. Missing/duplicate headings and non-text content stop
the request. Omit `--heading` to expand. This is consultative, without dependency
closure or write authorization; the governed `codex hydrate-context
--context-selection-file` path remains required when accepted authority bindings,
scope and dependency closure are needed. Never substitute an excerpt for a
mandatory complete authority. Re-read when the source hash changes.

`runtime artifact-fetch --paths-json '["CURRENT-STATE.md","RUNTIME-STATE.md"]'
--view agent --json` consults 1-32 explicitly named documents from one fresh
canonical snapshot, preserving complete text, per-entry identity, content SHA,
source revision and request order. Backend and project context are shared in the
envelope. Each `artifacts` entry reports its requested `path`, `found`,
`source_revision` and `artifact`; root `artifact`/`source_revision` are null and
root `found` requires every entry. Missing entries retain null artifact/revision
and exit 2; backend/scope errors return no partial result or silent fallback.
The bounded JSON input rejects duplicates (including audit-prefix/slash aliases),
empty paths and mixed selectors/headings. `--metadata-only` omits every body.
This is read-only consultation, not write admission or dependency closure.
Single-selector behavior and default complete output remain compatible. Batching
avoids one model round trip per known required document; it neither omits required
reads nor caches future canonical observations.

`runtime db-first-artifact --path <path> --replace '[{"old":"unique exact text",
"new":"replacement"}]' --expect-sha256 <full-content-sha256> --no-materialize
--view agent --json` changes an existing canonical UTF-8 artifact without
re-emitting it. Replacements run in order; every old string must match exactly
once, including overlapping occurrences. At most 32 replacements and 128 KiB of
replacement JSON are accepted. They cannot be mixed with content/source or
identity/classification flags. Metadata is preserved; canonical rendering and
relational projections are rebuilt through the ordinary writer. SQLite and
PostgreSQL commit with the existing atomic compare-and-swap capability, binding
both content and observed metadata to reject concurrent changes, including
metadata-only changes. A missing source, unavailable backend or ambiguous
scope never falls back to visible projections. The write remains mutating;
`--json` and `--view` do not authorize anything. Existing workflow admissions,
phase, transition and final closure checks remain required. Multiple edits to
one artifact may share one replacement call after the required admission.

Replacements require a configured canonical database: SQLite in `dual` or
`db-only`, or canonical PostgreSQL. In `files`, SQLite is only an index and a
delta must not overwrite a newer authoritative file. The new option therefore
refuses this case before opening a writable store. Ordinary complete-source
writes and materialization retain their existing behavior. A projection-mode
override cannot transfer authority, and a conflicting SQLite backend override
cannot replace configured PostgreSQL for a replacement.

Selective DB-first writes preserve cycle/session identity derived from standard
artifact paths and the cycle status subtype; contradictory explicit identity
is rejected before mutation on either backend.

The `cycle-close` skill checkpoint accepts terminal ownership only for its
post-transition check and the explicit COMMITTING drift-check needed to finish
it. Both verify canonical exit evidence and intent. Generic gating, reload and
THINKING drift checks retain ordinary mapping. This does not relax reload or mark a
closed cycle active. Its specific admission, nested checkpoint and overall
result remain distinct; warnings and refusals propagate through the Codex JSON
wrapper. No public skip flag or alias is added for this closure context.
The wrapper skips post-hook DB synchronization on closure warning/refusal with
reason `cycle_close_not_completed`; it must not replace the canonical evidence
that prevented completion with local projections.

The `promote-baseline` admission reads focus, cycle identity, status, usage matrix,
traceability and gaps from one canonical snapshot in dual/db-only or configured
PostgreSQL mode. Missing, ambiguous or inconsistent canonical data returns
`PROMOTE_BASELINE_CANONICAL_RUNTIME_INVALID`; a local projection cannot supply
missing evidence. A refused promotion skips post-hook DB synchronization with
reason `baseline_promotion_not_completed`, including an explicitly requested
sync and the public skill-name alias. An explicit false hook verdict also
prevents import when an older nested payload still carries an admission result. Admission alone neither updates baseline artifacts nor proves promotion.

The final `close-session` hook reads current state, session close decisions and
cycle ownership from one canonical snapshot in db-backed or configured
PostgreSQL mode. Stale bootstrap projections cannot satisfy admission. On the
terminal cycle branch, its checkpoint verifies that cycle's session owner using
the same bounded completion mapping as cycle closure. Keep the session reference
selected until its final hook has confirmed closure; a cleared reference on a
cycle branch must not select an arbitrary historical session. Backend failure
or ambiguous ownership stops the hook. Overall
and nested success remain required; this final check grants no ordinary write
admission and does not reactivate a cycle.
The wrapper also skips post-hook DB synchronization on session closure warning
or refusal (`session_close_not_completed`), preserving the canonical refusal evidence.

The `pr-orchestrate` hook diagnoses delivery from canonical session artifacts in
dual/db-only and configured PostgreSQL modes, including review and post-merge
sync. An unavailable, ambiguous or inconsistent canonical session produces
`PR_ORCHESTRATE_CANONICAL_RUNTIME_INVALID` instead of reading a stale local copy.
It performs no provider action or default post-hook DB import. The Codex wrapper
still persists its diagnostic context; an explicit `--db-sync` remains a separate
requested effect and must not be confused with read-only admission.
An authenticated, accepted STANDARD R09 completion supersedes the retained
opening snapshot for this diagnostic: it reports `post_merge_sync_complete`
with effective PR/sync values `merged`/`done`, including the mapped session.
This read uses the same completion authority as session admission and rewrites
neither the session artifact nor its recorded review status. An unaccepted or
unauthenticated completion cannot establish this result.

The `start-session` hook uses the shared canonical continuity reader. In db-only
or with configured PostgreSQL, unavailable authority stops with
`START_SESSION_CANONICAL_RUNTIME_INVALID`; malformed artifact/head identity is
a hook error, never a fallback to Markdown. Canonical session artifacts retain
closure, PR/post-merge metadata and full cycle lists. The hook and wrapper retain
their mutating classification for telemetry, but do not import projections by
default. As for PR orchestration, explicit `--db-sync` is a separate effect.
Checkpoints preserve an existing canonical SQLite store in dual/db-only as well
as configured PostgreSQL. Creating or editing session artifacts requires the
separate DB-first write operation; a successful admission does not create them.

- `aidn runtime coordinator-select-agent --json`
- `aidn runtime coordinator-next-action --json`
- `aidn runtime coordinator-loop --json`
- `aidn runtime coordinator-dispatch-plan --json`
- `aidn runtime coordinator-dispatch-execute --json`
    - sequential host composition can explicitly supply an observed reuse
      request and authority. Optional assignment decisions keep execution IDs
      separate from adapter IDs; separation/wait never launches an agent.
      Existing CLI calls have no implicit opt-in or new effect (ADR-0021).
  - with explicit execution, built-in adapters run each child in the resolved
    target worktree; the caller's current directory does not select the child's
    working directory. This is execution context, not a filesystem sandbox.
- `aidn runtime coordinator-orchestrate --json`
- `aidn runtime coordinator-resume --json`
- `aidn runtime coordinator-suggest-arbitration --json`
- `aidn runtime coordinator-record-arbitration --json`
- `aidn runtime project-runtime-state --json` and `--write` for projection writes
  - `--out <path>` selects the projection destination relative to `--target`;
    its public default remains `docs/audit/RUNTIME-STATE.md`. For an isolated
    DB-only no-materialize workflow, generate with
    `aidn runtime project-runtime-state --target . --out .aidn/runtime/context/runtime-state.md --write --json`,
    then persist the exact generated bytes through the admitted DB-first writer.
    An invocation-local preparation profile may require this explicit ignored
    output path; that requirement does not change the public default.
  - Digest `prioritized_artifacts` are repository-relative references. Hydration
    artifact keys are relative to the audit root; the projector adds `docs/audit/`
    when carrying them into the digest and preserves already-prefixed references.
    Unsafe hydrated paths refuse projection with exit 1 and one typed JSON error
    (`RUNTIME_HYDRATED_ARTIFACT_PATH_INVALID`) when JSON is requested, preserving
    the invocation effect class and write intent with `written:false`.
    Handoff admission still checks each
    concrete canonical reference and never substitutes a stale visible file.
  - DB-backed repair status is read from the current canonical snapshot, never
    inferred from an old successful hook or a missing findings collection.
  - `--write --out <reviewed-digest>` writes only that projection file. In
    `db-only`, persist a reviewed digest separately with
    `aidn runtime db-first-artifact --path RUNTIME-STATE.md --content-file <reviewed-digest> --no-materialize --json`.
    Consultation never persists the digest or updates canonical findings.
  - Canonical head pointers select exact artifacts even when historical path
    aliases coexist. An inconsistent pointer or ambiguous unheaded alias is a
    diagnostic requiring repair; consultation never deletes or merges the history.
- `aidn runtime project-handoff-packet --json`, `--write` for projection writes, and `--sync-relay` for shared relay sync writes
  - When the packet includes a backend, `shared_state_backend.sqlite_file` holds the SQLite projection path or `null` for canonical PostgreSQL without a local projection.
  - optional `--resume-agent <id>` verifies advisory working memory against checkout evidence and the configured canonical revision without changing the command's read-only effect or handoff readiness; see [working memory](AGENT_WORKING_MEMORY.md)
- `aidn runtime state-reanchor --json` and `--write` for explicit repair of `CURRENT-STATE.md`, `RUNTIME-STATE.md`, and `HANDOFF-PACKET.md` from the active runtime backend

## Repository-internal aliases

The `aidn perf` dispatcher and every alias declared as internal in
`src/core/cli/command-registry.mjs`
are repository tooling. They remain executable for maintainers and fixtures, but
they are classified explicitly as internal/non-public in the machine-readable
surface catalog. In particular, this includes:

- `aidn perf checkpoint`
  - optional `--working-memory <target-relative-json> --write` captures advisory agent context after checkpoint, unchanged checkout/canonical revision and fresh admission succeed
  - optional `--context-telemetry <target-relative-json>` binds recent client-reported token/window measurements to that explicit memory capture; unavailable categories remain unknown

Consultative `aidn codex hydrate-context --context-selection-file <request.json>`
also accepts `--context-baseline-file <prior-complete-response.json>`. It sends
fresh mandatory authority/dependencies and changed optional units; unchanged
optional bodies become exact references. Incompatible baselines fall back to
full selection. The option is read-only and requires the selection variant.
- `aidn perf session-start`
- `aidn perf session-close`
- `aidn perf delivery-start`
- `aidn perf delivery-end`
- `aidn perf audit-review`
- every other alias in the closed internal registry

## Experimental or internal

These are currently implemented as package scripts, tools, or internal wrappers, but they are not treated as stable public product contracts unless a specific doc or policy says otherwise:

- direct `tools/runtime/*.mjs` entrypoints
- direct `tools/perf/*.mjs` entrypoints
- `aidn perf` and its explicitly catalogued internal aliases
- `aidn codex run-json-hook` and `aidn codex normalize-hook-payload`
  - `run-json-hook` executes commands, including an explicit command after `--`,
    in the resolved target directory and records that directory in its command
    provenance. Relative child paths are resolved there, including through the
    daemon adapter. Existing effect and explicit-execution requirements remain.
  - its summary preserves the existing workflow reason code; an actual command
    failure retains `HOOK_COMMAND_FAILED`. Normalization reads reasons and repair
    observations from one selected nested gate, including checkpoint and workflow
    wrappers. Missing repair evidence remains unknown: a null diagnostic is not
    evidence that the repair layer is clean.
  - the requirements-delta hook awaits canonical continuity for active anchors,
    ownership and CR impact. Unavailable or ambiguous DB-backed continuity stops
    admission; visible projections cannot supply a fallback approval.
- `aidn runtime local-daemon` (public, experimental)
  - experimental opt-in local daemon prototype
  - `--start`, `--status`, and `--stop` use a worktree-local endpoint file under `.aidn/runtime/daemon/`
  - `--status` is always read-only, whether the daemon is present or absent;
    `--start`, `--serve`, and `--stop` are executor invocations
  - current stable behavior remains batch unless a client command is explicitly run with daemon flags
  - first supported delegated operations are `aidn codex workflow-step --use-daemon ...` and `aidn codex run-json-hook --use-daemon ...`
  - no command starts the daemon implicitly
- `node tools/runtime/repair-layer.mjs`
- `node tools/runtime/repair-layer-query.mjs`
- `node tools/runtime/repair-layer-resolve.mjs`
- `node tools/runtime/repair-layer-triage.mjs`
- `node tools/runtime/repair-layer-autofix.mjs`
- implementation helpers under `src/application/`, `src/adapters/`, and `src/lib/`

Repair-layer commands are operational/internal surfaces. They may be used by CI, recovery tooling, or fixture-driven tests, but they are not promoted as stable public contracts in this backlog.

## Source Of Truth

This inventory is derived from:

- `bin/aidn.mjs`
- `src/core/cli/command-registry.mjs`
- `package.json`
- `README.md`
- `src/core/cli/effect-policy.mjs`
- `src/core/contracts/cli-output/README.md`

When these disagree, the code and policy files take precedence over this inventory.

## Project activation boundary

The internal perf drift skill uses `gating-evaluate --complete-drift-check` to
record an explicit completed review only when its other checks pass. Generic
gate invocations do not record drift completion; `--no-emit-event` remains
observational. This stays within the internal perf surface and does not change
stable public JSON contracts or grant write admission.

Internal `gating-evaluate` and `branch-cycle-audit-hook` have no default elapsed
R05 threshold. Their optional `--threshold-minutes <integer>` selects an explicit
safe nonnegative caller policy; missing proof and material drift remain signals.
STANDARD checkpoints, closure and promotion do not supply an implicit45-minute
policy. Accepted objective evidence still requires its current authenticated
subject, exact physical witnesses and independent effect authorization.

`bootstrap --authorize|--revoke` uses `codex-integration` scope and previews by default; application requires `--write --expect-plan PLAN_ID`. A revoked project stays revoked through repair, resume and rollback. Diagnostic and pre-write admission outputs include compact activation state before backend access. Native Codex trust is separate.

Nominal bootstrap or upgrade accepts `--expect-plan PLAN_ID` from its matching preview. `--persistence-policy verify-only` checks existing backend compatibility without requesting migration, adoption or import; `adopt` retains declared installation effects. `--verify` remains the read-only verification option.

Host skill maintenance is explicit: `aidn bootstrap --migrate-global-skills --codex-home <absolute-path> --json` and `aidn bootstrap --restore-global-skills --codex-home <absolute-path> --json` preview only. Applying either requires `--write --expect-plan PLAN_ID`, uses `codex-integration` scope, and preserves the skill files. The host path is required only for these two actions; nominal project installation never migrates global skills.

## Windows host setup wrapper

`scripts/setup-project.ps1` is a Windows host wrapper, not a new aidn CLI command.
Without arguments or with `-Wizard`, it opens the multi-project menu, collects inputs, runs the
same read-only preflight, and requires the literal `INSTALLER` before invoking
the explicit `-Write` path. Cancellation and declining confirmation do not apply.
It previews local inputs by default and applies only with `-Write`. Explicit
`latest` selection and `-CheckUpdate` read GitHub metadata without writing.
`-Update` preserves existing project settings and stages the candidate before
project npm replacement; application requires `-Write`. `-InstallSetup` previews
the user launcher installation; `-Write` also sets AIDN_HOME and the user PATH.
Registry remembering/removal are explicit menu writes, separate from consultation.
The Node bridges in tools/setup are internal subprocess protocols, not public
JSON interfaces. It orchestrates
an exact published GitHub release (verified manifest/checksums and npm integrity)
or a pinned local npm tarball, optional WinGet PostgreSQL installation and database
preparation, then the existing bootstrap preview/apply/diagnose and persistence
status commands. It has human-readable output, no public JSON contract.
`-PersistUserConnection` is an explicit optional Windows user-environment write;
native Codex trust is never changed. See [the setup guide](WINDOWS_PROJECT_SETUP.md).

For `runtime pre-write-admit --skill promote-baseline`, the selected DONE cycle
is checked by that canonical admission and exposed as the
`checks.baseline_promotion_target` diagnostic. The cycle need not remain active,
and promotion does not re-enter implementation DoR. Runtime freshness, repair,
activation and source-of-truth gates remain. Missing or ambiguous targets still
block; the internal host selection argument adds no CLI flag and changes no
focus. The public output keeps its extensible v1 contract and read-only effect.

For `runtime pre-write-admit --skill cycle-create` on the configured source
branch, a STANDARD PR opening record requires the origin instance's accepted
R09 completion. The check verifies the source HEAD against the protected
remote and can use that measurement when the origin tracking ref is stale.
It uses the existing upstream diagnostic and performs no fetch or ref update.

The STANDARD `runtime workflow-run --configuration` request also accepts an
explicit retained validation entry in its parameters:

The bounded `retained_session_closure` entry also supports a receipted, unaccepted
session-close decision after recorded promotion. Its parameters name the exact
`decision_operation_id`, `original_configuration` and `start_configuration`, the
latter two as protected `{ "path": "…", "sha256": "…" }` file references. Preview
authenticates the unchanged decision, original start run and current R05 subject;
execution still requires the ordinary exact action and explicit `--execute`.
This route adds no Human signature, Native budget, receipt migration or implicit
effect. It does not authorize branch integration or provider merge.

After a completed checkpoint-only recovery, `retained_session_checkpoint` names
`recovery_operation_id` and the protected `original_configuration` reference.
The fixed reader authenticates the signed recovery, failed dispatch, accepted
writer/checkpoint and their original Human/R05 chain. It checks the unchanged
canonical preimages and runtime event suffix before admitting a new technical
instance directly to the corrected hook. No old result is replaced. Later
history reads retain authentication after the new hook changes the session.
The finalizer takes no caller-authored operation IDs; the host selects the
accepted checkpoint from the current instance or that bounded retained chain.
Delivery and integration remain separately authorized operations. The session-close
receipt v2 retains the exact three content and metadata postimages. Delivery
checks these post-write hashes, never pre-close metadata. Historical v1 receipts
remain readable; a database-backed receipt without post-write metadata refuses
with `STANDARD_SESSION_DELIVERY_METADATA_PROOF_REQUIRED`. The CLI cannot supply
replacement hashes or rewrite a historical receipt.

The final session hook reads objective completion through its fixed host
authority. Its preview refuses an unresolved gate before dispatch; the real
checkpoint rechecks it. No CLI field supplies an alignment opinion or disables
R05, and an existing UNKNOWN still requires separate reconciliation.

```json
{
  "entry_point": {
    "kind": "retained_validation",
    "recovery_operation_id": "op_1111111111111111111111111111111111111111",
    "original_configuration": {
      "path": "/private/original-resolved-execution.json",
      "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    }
  }
}
```

The ordinary request still supplies the same session/cycle, current execution
configuration and qualified validation profile. Use a new technical instance ID.
The entry requires the actual completed signed launch recovery, original closed
Native history and unchanged first-task work without prior progress. The original configuration is
pinned data, not a selected executable. Protect its path and the historical
control/review roots in the new Native configuration. Changed business inputs,
provider/model or process controller require a separately qualified continuation.
Preview remains read-only; every effect uses the existing exact action execution.
This entry retains COMMITTING and starts at current validation without another
planning activity or replay of the first implementation. A confirmed first
advance returns any remaining tasks to ordinary execution. The entry does
not renew Native authorization.

For an already verified retained-validation instance, the same public request
accepts `entry_point.kind: retained_verification`, `audit_operation_id` naming
its accepted audit selection, and `original_configuration` with the path/hash
of that instance's resolved execution configuration. Use a new technical
instance ID for the same owned session and VERIFYING cycle. This bounded entry
rechecks the original validation/progression/verification chain and current
product/context, then starts at independent audit. It does not rerun validation
or replace its original receipts. A failed Native allocation must have its
closure and accounting reconciled first. Normal exact execution, protected
source paths, current qualified profile and applicable Native budget remain
required; preview grants no execution or renewal.

A confirmed close from a `retained_session_checkpoint` instance can continue via
`retained_session_delivery` in a new technical instance. The entry supplies only
the protected original configuration reference and finalization operation ID.
The fixed reader authenticates both accepted operations and the retained
checkpoint/recovery chain. For a legacy v1 database close, it admits only the
default normative metadata profile as a **new current observation**, pinned in
the accepted entry. It does not reconstruct missing historical metadata.
Changed ownership, content, bindings, HEAD, unsettled effects or later metadata
changes refuse continuation. No close hook or Human decision is replayed.
The public delivery-checkpoint v2 input is empty: the host selects the accepted
current or retained finalizer. Internal checkpoint plans keep their explicit ID.

For retained-session delivery, integration resolves the prior cycle and
promotion through a fixed historical reader. It does not authenticate an old
cycle journal with the new instance's key or import its receipts. Current
canonical owners, branches and postimages remain required, and integration
still asks its own Human question before the separate Git effect.

An acknowledged but unaccepted integration decision at the end of a
`retained_session_delivery` instance can continue through
`retained_session_integration`. Supply its protected original configuration
reference and `decision_operation_id`. Only the exact four-operation prefix
(entry, no-effect delivery, cycle selection, Human integration decision) is
admitted. The historical receipt stays unaccepted in its original instance;
the successor authenticates its capture and current subject, records derived
proof, and proceeds to the ordinary integration effect without asking again.
Any prior integration dispatch, unsettled owner, changed binding, canonical
subject or Git preimage refuses. No Native grant transfers implicitly.
Public integration input v2 is empty; the host selects the current accepted
Human decision or this exact retained decision. Internal v1 effect plans retain
the explicit decision identity and their ordinary grant/freshness checks.

`retained_external_merge_capture` names a protected, hashed
`original_configuration` and a `capture_id`. It recovers only the settled
one-entry predecessor with an expired, signed, reserved external-merge capture
and its exact reservation. The host verifies the unchanged inherited delivery,
provider identity, canonical postimages and current two-parent merge. Live,
delivered, altered or foreign captures and unsettled owners refuse admission.
The new technical instance references the original evidence without delivering
or refreshing it, then asks the existing external-merge incident decision before
the R09 suffix. It repeats neither the delivery nor the merge.

`retained_external_merge` is a bounded configuration entry for a PR already
merged while an earlier retained-PR instance waited for review. It names a
protected, hashed original configuration and its `update_operation_id`. The
host verifies the settled five-operation prefix, original provider and Git
context, canonical postimages, lineage and current two-parent merge. An
unsettled owner, Native journal, reserved/delivered control, changed delivery
or changed provider refuses admission. The new technical instance waits for
a fresh provider event, then follows the existing external-merge incident
disposition and R09 suffix. It does not replay delivery or establish nominal
R08 review/merge qualification. Historical instances and receipts stay intact.

`retained_session_pr_open` v1 continues the exact settled five-operation prefix
of a retained-integration instance through the existing opened PR. Supply the
protected `original_configuration` path/hash and `open_operation_id`. Admission
authenticates the original authorities, conserved integration choice, physical
integration, canonical postimages and current provider identity/head. Its next
operation is `session_pr_record`; it neither reintegrates nor pushes or opens
another PR. Original journals remain immutable. Public PR record input v2 is
empty; the fixed host selects the accepted current opening or this admitted
historical opening. Internal v1 plans retain explicit references. No Native
budget, review verdict or consent to merge is implied.

Its v2 entry adds `version: 2`,
`boundary: "pr_open_after_automatic_delivery"` and the exact
`original_instance_sha256`. It accepts only the seven settled operations of a
retained-delivery v3 origin: entry, delivery checkpoint, completed-cycle
selection, automatic integration, admission, push and PR opening. Admission
authenticates the accepted COMMITTING close and its integration authorization
instead of requiring another Human choice. The real reducer must be ready only
for PR recording; Native work, an unsettled effect or an extra operation refuses.
Current canonical/provider and physical postconditions remain mandatory. The
successor enters the same PR record step without repeating completed effects.

The existing STANDARD workflow-run configuration also accepts the explicit
parameters.entry_point kind retained_post_merge, with a protected hashed
original_configuration and fetch_operation_id. It resumes one settled L1
captured-merge prefix at a fresh R09 measurement. It does not repeat the accepted
incident disposition or physical fetch, grant Native work, or authorize a merge.
Preview and exact-action execution retain their existing effect classifications.

The STANDARD workflow-run configuration also accepts entry_point.kind
`retained_merge_consent` (v1), with protected hashed `original_configuration`
and `execution_configuration`, `original_instance_sha256` and
`consent_operation_id`. This entry accepts only an ordinary settled run stopped
after its acknowledged v2 consent and before any merge intent. It resumes the
existing merge/R09 suffix with the same session, cycle and COMMITTING choice.
It does not renew Human evidence, replay Native work or retry an unknown effect.
Initial admission requires canonical PR status `open` and synchronization
status `not_needed` or `required`; an already synchronized delivery refuses.
Current authority, exact subject, review/check and effect grants still apply.
No new CLI flag is introduced; read-only preview writes nothing.

The STANDARD workflow-run configuration also accepts entry_point.kind
retained_post_merge_decision with original_configuration and decision_operation_id.
It admits only an expired, receipted, unaccepted no-effect R09 fast-forward
choice after the fixed source authenticates its Human evidence and identical
current Git subject. Preview writes nothing. The successor's exact action and
current executor grant remain necessary before the local fast-forward.

Entry selection v17 ends retained external-merge/R09 work after its completion
call; it does not request ordinary session integration a second time. Completion
discovery inventories canonical paths without loading every stored body. This
adds no CLI flag, historical receipt mutation or new fusion permission.

The `runtime workflow-run --configuration` retained-promotion entry also accepts
`version: 2` with an exact `original_instance_sha256`,
`checkpoint_operation_id`, `native_dispatch_id`, `native_generation`,
`native_owner_disposition_sha256`, and protected, pinned
`original_configuration` / `native_assessment` file references. This bounded
origin is an ordinary session stopped after a confirmed promotion checkpoint and
one rejected read-only R05 answer. Preview authenticates the original signed
history, accepted Human choices, retired owner witness, unchanged SQL project
scope, product, Git HEAD, session ownership and postimages. It carries the DONE
cycle and COMMITTING choice into a distinct technical instance, requests a fresh
R05, and never reuses the rejected answer as a report or renews an expired grant.
The v1 settled-finalization origin remains supported independently.
