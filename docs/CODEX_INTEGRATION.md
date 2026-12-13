# Codex integration

AIDN's global installation, shipped in 0.10.0, exposes standard skills and agent
roles in the user Codex home. Projects retain minimal hook connectors, local
extensions and activation. The integration calls the same AIDN CLI and core admission use case as
other adapters. It adds no second workflow engine, persistent server, mandatory
API key or model call to the nominal installation and admission paths.

STANDARD can present a pending human decision inside a Codex chat using
MCP form elicitation. The registered session signs the exact answer and the
workflow host records its receipt. Project integration must bind the authenticated
operator to that connection for live use. [Operator session](WORKFLOW_CONSOLE.md#decisions-inside-codex)

For a prior text answer the client can resolve its original Codex item and
call `recover_message` with its identifiers and digest. An enrolled
issuer must have attested that message and question for AIDN to accept it.

The activation base shipped in [v0.8.0](https://github.com/leuzeus/aidn/releases/tag/v0.8.0)
on 2026-09-24 after PRs #62/#63. Subsequent global releases retain specific
native-write admission. The [bounded qualification record](qualification/GLOBAL_WINDOWS.md)
separates actual native traces from open cases and publication. Scaffold assets and
test corpora are not an installed client project. Installation,
discovery, native approval and operational qualification are separate claims.
See [ADR-0011](ADR/ADR-0011-codex-installation-ownership-and-native-boundary.md)
and the dated [capability evidence](rfc/codex-integration-2026-09-23/CAPABILITIES.md).

## Ordinary procedures and explicit compact views

Startup and the thirteen managed skills retain their compatible admission
procedure. The eleven documented hook invocations also retain their ordinary
view selector. An experiment forced `--view agent` on those admissions and
hooks; the four qualified trials in
[the performance report](performance/RUNTIME_OPTIMIZATION_2026-10-25_RESULTS.md)
found fewer model responses but higher cumulative/uncached inputs and elapsed
time. That combined default-adoption experiment is withdrawn. The comparison
does not isolate the individual effects of admission/hook formatting or their
exclusive contribution among the candidate's other code changes.

The existing `runtime pre-write-admit --view agent` and
`codex run-json-hook --view agent` interfaces remain explicit options with their
same decisions, effects and complete diagnostics. A projection cannot replace
activation, required authority reads, hydration, strict nested-hook checks or
fresh write admission. Source asset changes require an installation/upgrade to
affect a client; a frozen experimental package remains unchanged.

The grouped transaction remains an explicit experiment. The retained cold
whole-authority fixture exceeds its 64 KiB hard limit; no broad fallback or
truncation is introduced to make it fit. Warm preparation evidence and the
ordinary complete application comparison are separate qualifications.

## Opt-in compact agent views

`workflow-step --transaction --skills <known-skills> --json` composes grouped
consultation, compact.v2, token-efficiency.v1 and transition history in one
bounded preparation. It is read-only by default and refuses missing accepted
policy or conflicting full selectors. Its additive preparation descriptor grants
no write authority; every actual writer still needs current admission and fences.
It exits nonzero on a blocked result. `--write` alone adds diagnostic retention.

`workflow-step --view agent --grouped --json` additionally opts into one
invocation-local observation. It evaluates separate admissions and the
coordinator before hydrating the union of admitted skills once. Blocked skills
receive diagnostics only; a coordinator stop prevents all hydration. Canonical
snapshot and shared planning/relay reads are reused only inside that invocation,
then read freshly to fence publication. A material local, activation, canonical
or shared-state change refuses the result. No observation can authorize a later
write; fresh specific admission, CAS and reservation fences still apply there.
The grouped path creates no hydration cache or visible projection. A complete
diagnostic receipt still requires `--write` and is written after the fence.
Each projected admission retains the actual compact activation state required
by installed skill guards. Absent activation is `active: null`, never inferred
from `ok`. These are facts for the current consultation, not permission for a
later skill action or edit; its prescribed fresh admission remains mandatory.

This experimental path currently requires an initialized Git checkout with a
capturable local revision and the canonical runtime paths. The audit corpus is
also fenced independently of Git ignores (regular files, at most 64 MiB);
symbolic audit inputs or incomplete capture refuse. Unsupported selectors
or unavailable revision capture refuse explicitly; the legacy path remains
available. PostgreSQL configuration selects the canonical backend even when a
compatibility SQLite projection exists. The ordinary per-skill path remains the
default, including when only `--view agent` is selected.

In the grouped path, DB-backed admissions and coordinator reads use the same
canonical snapshot in `dual` as well as `db-only`; stale visible runtime digests
do not override it. Selected checkout rules (`SPEC.md`/`WORKFLOW.md`) must agree
with their indexed/store copy. Legacy files-mode hydration also checks selected
text and state references against the checkout. A disagreement refuses with
`WORKFLOW_CONTEXT_SOURCE_MISMATCH`, without publishing a context or retaining a
stale diagnostic receipt. Refreshing an owned projection/index requires a
separate explicit write from the appropriate canonical authority.

Argument-validation or dispatch exceptions after common activation use
`codex-workflow-step-agent-error.v1`: a refused
diagnostic, repair actions, null source revision/receipt and no write
authorization. The effect class retains the original invocation intent, including
`mutating` when `--write` was requested. A refusal is not an attestation that no
write was attempted. Historical full-output defaults remain compatible.
The common CLI activation boundary retains its existing activation-refusal
contract and runs before workflow dispatch.
A completed blocked admission retains the ordinary agent diagnostic contract,
with `ok: false`, blockers and no rich context for the refused skill. Inspect the
JSON decision: non-strict diagnosis can exit zero; `--strict` exits one when the
workflow result is not OK. An unavailable backend never falls back to visible
anchors or establishes a canonical source revision through those anchors.

The additional `--context-profile token-efficiency.v1` selector automates the
union of known admitted skills' needs using the client's existing accepted
`governanceAdoption`. The client owns `extensions.contextUnits` and the following
extension shape (a draft example, not an acceptance or installation action):

```json
{
  "taskContextPolicies": {
    "schemaVersion": 1,
    "mandatory": ["invariants"],
    "skills": {
      "context-reload": {
        "mandatory": ["local-workflow"],
        "optional": ["recent-decisions"],
        "rules": [{
          "when": {"operations": ["migrate"], "pathPrefixes": ["src/runtime"]},
          "mandatory": ["migration-readiness"],
          "optional": []
        }]
      }
    }
  }
}
```

Each identifier must resolve through the accepted complete-unit bindings and
their dependency closure. Changing effective client obligations follows that
client's adoption revision/history process. A task query such as
`{"operation":"migrate","paths":["src/runtime/change.mjs"]}` can be supplied
with `--context-task-file <local.json>` (bounded local JSON, at most 64 KiB).
Rules can also match canonical `modes`, `cycleStates` or the presence of a
`blocked` skill. They only add obligations; the stable mandatory set remains.
Unknown skills, absent policies or missing mappings block the bounded route with
remediation and no hydration. Invalid or unaccepted declared policies refuse.
There is no implicit full fallback or budget expansion. Explicit full diagnostics
remain available without this profile. No client policy is created automatically.

The experimental final compact JSON target is 16,384 bytes with a maximum of
65,536. `--bundle-target-bytes` and `--bundle-hard-limit-bytes` can select smaller
bounds or an explicit expansion within that maximum. Legacy defaults remain
262,144/1,048,576 bytes outside this profile. The counter includes admissions,
complete selected units, history, scope, findings, actual receipt references and
final daemon metadata; terminal framing/newlines are outside compact JSON.
The grouped profile owns this final serialization budget. Its internal scoped
hydration validates complete units and defers budgeting to the agent formatter,
so intermediate full source metadata cannot cause a false refusal before compact
projection. The public standalone hydration selector keeps its own complete JSON
budget. No public option delegates or disables that standalone limit.
Scoped agent units reference one `artifact_metadata` entry for compact source
identity (schema, format, class, title and statistics), bound to path, source hash
and observation scope. Parsed whole-document sections and inferred runtime/session
fields are excluded so unselected text cannot reappear through derived metadata.
Each unit retains its complete selected text and authority/dependency provenance.
The final budget removes unreferenced metadata with omitted units; a caller-held
baseline with corrupt, missing or foreign metadata references reconstructs freshly.
Full source metadata remains on the historical/full route and in explicitly
retained full diagnostic receipts. An in-response identity entry is not a receipt
or write authorization.
Optional closure is omitted first. If the mandatory response cannot fit target,
the result is blocked with measured expansion requirements, without incomplete
mandatory bodies. Diagnostics themselves can exceed an impossible requested
limit; `fits_hard_limit: false` reports it explicitly. A new, freshly admitted
consultation is needed for expansion; no authority or permission is cached.

With the profile, `--context-baseline-file <complete-prior.json>` reuses
the existing differential selector. Supply a captured complete prior agent
response or the actual complete workflow receipt returned by an earlier explicit
`--write`. A receipt must be `agent-view-receipt.v1`, `kind: workflow-step`,
worktree-local and marked `write_authorization: false`. Its observation is
projected through the ordinary agent formatter and checked as an untrusted hint;
reading it does not retain another receipt or authorize an action. Missing,
corrupt, foreign, partial or incompatible baselines trigger complete fresh
selection. All current mandatory authorities and dependency closure are returned
again. Only exact unchanged optional bodies become references. A differential
response or its receipt is not itself a complete baseline for chaining. Retain
the last complete baseline instead. Removed-unit notices
remain visible; optional references/provenance can be omitted explicitly to fit
the final budget. No baseline can supply a missing current authority.

`--history-view transitions` is an additional grouped presentation. It groups
identical typed decisions with the same known files-context provenance, retaining
each execution identity, timestamp and raw observation reference. Unknown
canonical history revisions are kept separate; a file fingerprint does not
establish a PostgreSQL revision. Stale history stays marked stale, and a fresh
consultation independently admits and selects current authorities. These are
unverified history references, not retained-receipt descriptors or permission.
The view changes neither the stored history nor its retained raw files.

`aidn codex workflow-step --skills context-reload,requirements-delta --view agent --json`
projects the same per-skill admissions and hydration as the default full format.
It returns every blocker and warning, source revisions, context references and
one copy of each identical selected artifact body. Different source observations
remain distinct. A compact view is not permission to perform a product edit.
Legacy excerpt truncation markers remain visible; an old prefix is not promoted
to a complete authority section by this projection.

The internal `codex run-json-hook` wrapper has the same opt-in view selector;
its command status, strict/repair/synchronization refusal behavior and existing
raw context-store evidence remain intact. The agent view removes duplicated
`normalized` and summary bodies; `--verbose` or `--include-raw` must use full view.
The `full` selector preserves the historical output mode rather than forcing
verbose output; the existing verbosity flags retain that role.

Either command can add `--write` to retain its complete diagnostic observation
in a unique `.aidn/runtime/context/agent-view-receipts/` file. Returned path,
SHA-256 and byte length describe the actually retained file. No receipt is
invented when storage was not requested. These files are local diagnostic data,
not canonical state, current admission or a reusable permission. They are not
shared or automatically purged. Existing output and procedure defaults remain
unchanged; fixture byte observations do not establish native token gains.

## Opt-in scoped context consultation

The explicit selection variant also accepts `--context-baseline-file <prior.json>`
with a previous complete selected response. It freshly validates the current
selection, always returns mandatory units and their dependency closure, and
replaces only unchanged optional bodies with exact references in `context_delta`.
Changed/new optional units remain complete; removed units are listed. A foreign,
malformed or incompatible baseline falls back to the full fresh selection. A
previous differential response is not a full baseline. The baseline cannot grant
authority, substitute old content or bypass current admission. The complete JSON
budget includes delta metadata. This option requires `--context-selection-file`
and retains its read-only effect and output/projection-write refusals.

Installed `WORKFLOW-KERNEL.md` includes a procedure routing table and recovery
references. `context-reload` may consult the selection variant below only when
explicitly requested; mandatory startup reads, session admission and fresh
pre-write admission remain in force. Detailed hook responsibilities are grouped
in the already-required `WORKFLOW_SUMMARY.md` phase gates.

Native hook summaries are complete JSON bounded to 2400 UTF-8 bytes, including
escaping and omission metadata. Truncated values and omitted blockers are
reported with a read-only expansion command. Denial uses a 1000-byte summary so
its reason retains the complete expansion and omissions. The full admission drives denial;
the compact text carries `write_authorization: false`. These summaries are not
complete context units and cannot discharge required procedural reads.

`aidn codex hydrate-context --target . --context-selection-file request.json --json`
consults complete units without writing a cache, visible projection, policy or
runtime state. It is an explicit alternative for evaluation; ordinary hydration
and installed routing retain their existing behavior. Activation and canonical
backend requirements still apply, and a complete response grants no admission.

The caller supplies this versioned request:

```json
{
  "schemaVersion": 1,
  "purpose": "effective",
  "asOf": "2026-10-02",
  "scope": {
    "project_id": "observed-project",
    "workspace_id": "observed-workspace",
    "worktree_id": "observed-worktree",
    "runtime_scope_id": "observed-runtime-scope",
    "cycle_id": "C101"
  },
  "roots": ["task-rule"],
  "optional": [],
  "units": [{
    "id": "task-rule",
    "path": "SPEC.md",
    "heading": "## Invariants",
    "sourceSha256": "replace-with-the-exact-full-source-sha256",
    "authority": "client-spec",
    "status": "effective",
    "scope": {
      "project_id": "observed-project",
      "workspace_id": "*",
      "worktree_id": "*"
    },
    "requires": []
  }]
}
```

Use observed identities from runtime diagnostics and the exact source hash from
`runtime artifact-fetch`; the placeholders above intentionally cannot pass.
Paths are POSIX artifact paths, relative to the audit root in files mode.
`heading` is an exact ATX heading, or `null` for the whole artifact. A section
includes its nested headings, conditions and exceptions; headings in fenced
code are ignored. Duplicate or missing headings refuse the unit. Setext,
embedded HTML and semantic interpretation of a rule are outside this selector.

Effective units must match descriptors explicitly accepted by the client owner
in `governanceAdoption.extensions.contextUnits`. Each authority ID must resolve
to the same path in the client's adopted authorities and be effective as of the
query date. The owner defines the roots and mandatory dependency graph; selection
checks that declared closure, not the completeness of the owner's policy model.
A request cannot accept detection, invent an authority or remove a dependency.
`requires` entries have `id` and a nonempty `reason`. A dependency in another
workspace or worktree additionally requires `crossWorkspace: true` or
`crossWorktree: true` in the accepted descriptor. This only selects already
readable data; it grants no access to another backend or checkout. Optional
session/cycle scope pins distinguish task artifacts from shared rules.

`purpose: historical` allows proposed, hypothetical, superseded and revoked
units to be read with their lifecycle labels. It does not make them effective.
The adoption declaration and authority path still have to be structurally valid.
The request is a consultation description, never a replacement policy store.

Missing mandatory content, unknown scope, changed source hashes, conflicts,
unaccepted bindings and unavailable headings return `context_selection.status:
blocked`, empty artifacts, reason codes and expansion references, with exit 2.
Backend failure remains a diagnostic failure; no stale projection/cache is used.
Files mode checks the live owned file and refuses symlinks outside the checkout.
SQLite uses its recorded checkout and the existing identity resolver; unknown
ownership refuses selection. An explicitly configured PostgreSQL backend cannot
be replaced by a local `--backend` override.

The budget counts the entire compact UTF-8 JSON response, including observations,
scope, authority metadata and diagnostics. Optional units are removed whole.
An oversized mandatory closure refuses with its required size and expansion
references. Metadata alone can exceed the limit: `fits_hard_limit: false`
reports that case rather than discarding an admission. `source_revision` binds
the observed snapshot, backend, request and adoption; it is a read fingerprint,
not a permission or database publication revision. No selection cache is reused.
Output and projection flags are refused in this consultation mode. Rollback
uses the ordinary consumer and preserves client adoption history.

## Project activation and skill names

Before loading workflow context, run `aidn runtime pre-write-admit --target . --skill context-reload --json`. Continue only when `activation.active` is true and admission is admissible. The thirteen public skills now use `aidn-*` names, such as `aidn-context-reload` and `aidn-start-session`; their internal CLI `--skill context-reload` and `--skill start-session` identifiers stay compatible.

Context reload reconstructs a mode rather than requiring one to exist already.
An unknown mode remains unknown in the read-only admission output. Activation,
canonical backend availability and source-of-truth checks still apply; this
result grants no write permission. Run start-session admission before workflow
work. Do not run hook history or cache hydration as part of the read-only skill.
An explicitly authorized cache refresh is a separate operation, and never proof
of fresh canonical admission.

Git repositories keep their canonical authorization in `<git-common-dir>/aidn/authorization.json`. Linked worktrees share its revision and revocation, while their receipts and owned assets remain local to each worktree. Non-Git targets use a local authorization under `.aidn/install/`. A configured database, discovered skill, copied config or cached context does not prove activation. Validated legacy receipts are reported separately as `legacy-active`.

`bootstrap --diagnose --json` exposes compact activation fields: `state`, `active`, `scope`, `authority_id`, `revision` and `errors`. It remains read-only and does not contact a workflow backend to establish authorization. An inactive project stops AIDN workflow execution before loading that context.

```sh
aidn bootstrap --target . --authorize --json
aidn bootstrap --target . --authorize --write --expect-plan PLAN_ID --json
aidn bootstrap --target . --revoke --json
aidn bootstrap --target . --revoke --write --expect-plan PLAN_ID --json
```

These actions use `codex-integration` scope; combining them with `--scope installation` is rejected. Repair, resume and rollback cannot implicitly restore authorization after revocation. Project authorization is independent of native Codex project/hook approval. See [ADR-0012](ADR/ADR-0012-project-activation-and-namespaced-skills.md).

When a first installation stops before publishing its planned authorization,
installation rollback omits that unpublished activation claim from its receipt.
A fresh installation can then be prepared normally. Already published
authorization, including revocation, remains unchanged by this asset rollback.

### Historical global-skill disabling for local clients

The following legacy action is not `aidn project migrate` and must not be used
to disable the current global engine's standard skills. It was designed for
local installations with conflicting old user skills.

Global skill migration requires an explicit host target. The public action inventories only known AIDN directory names under `<codex-home>/skills`; it does not scan every possible native skill root. It identifies exact known global AIDN skills and prepares path-specific `[[skills.config]]` entries with `enabled = false`, preserving skill files and unrelated TOML. An unknown or customized homonym is not automatically adopted. These actions use the existing project installation journal, a host configuration lock, and checks of both the reviewed configuration and selected skill content. Restore requires the recorded configuration post-image to remain unchanged. Pre-images stay in private local recovery data and are omitted from public diagnostics.

```sh
aidn bootstrap --target . --migrate-global-skills --codex-home /absolute/codex-home --json
aidn bootstrap --target . --migrate-global-skills --codex-home /absolute/codex-home --write --expect-plan PLAN_ID --json
aidn bootstrap --target . --restore-global-skills --codex-home /absolute/codex-home --json
aidn bootstrap --target . --restore-global-skills --codex-home /absolute/codex-home --write --expect-plan PLAN_ID --json
```

On Windows, use an absolute Windows path for `--codex-home`. These two actions accept only `codex-integration` scope and are never part of nominal install, repair or authorization. Only temporary host fixtures have been used for their qualification; no live Codex home was changed. The [official Codex instructions](https://learn.chatgpt.com/docs/build-skills#enable-or-disable-local-codex-skills) describe these disable entries and require restarting Codex after a configuration change.

## Install and inspect

Use [global setup](GLOBAL_SETUP.md) for installation and explicit project
attachment/migration; `aidn doctor --target PATH --json` diagnoses that binding.
The global launcher never falls back to a project's old engine. From explicitly
selected package source, `node bin/aidn.mjs` remains a development entry point.
The following bootstrap examples are lower-level legacy/recovery operations,
not the principal global installation path.

```sh
aidn bootstrap --target . --profile default --dry-run --json
aidn bootstrap --target . --profile default
aidn bootstrap --target . --diagnose --json
```

The ordinary bootstrap retains its explicit install/upgrade behavior; use
`--dry-run` to preview it and `--expect-plan PLAN_ID` to bind application to that reviewed plan. The lifecycle actions below are preview-only by
default. `--json` selects output format and grants no additional write intent.

Nominal installation does not require a Codex CLI on PATH or a Codex login. The
optional `--codex-migrate-custom` path explicitly requests the existing assisted
customization migration and may require Codex authentication and model use. It is
disabled by default. Conflicting managed content is surfaced for resolution.

Open the installed project in the intended native client and review its project
trust and the exact installed hook definitions. Nominal project installation does not modify global Codex
configuration. Explicit global skill migration changes only reviewed disable entries; it does not approve a project, record approved hook hashes or complete that
native review on the user's behalf. Changed definitions can need renewed native
approval. Local installation alone cannot establish that a hook will run.

`--diagnose` combines the read-only ownership plan with a targeted local client
inventory. It reads local metadata and, when available, runs only `--version` on
candidate Codex executables. It does not launch app-server, authenticate, create
a client session or inspect native trust stores. Its output can contain local
package and executable paths; redact those before sharing an external report.

| State | Meaning in this diagnostic |
| --- | --- |
| `installed` | Expected local assets are present, absent or incomplete; the ownership diagnostic additionally checks managed content |
| `detected` | A CLI, desktop/backend or IDE inventory entry was found; absence from PATH alone does not rule out the desktop app |
| `approved` | `unknown`; human native project and hook approval was not inspected |
| `connected` | `not_applicable` for this local command-hook implementation |
| `operational` | `unverified`; version and file presence do not prove native execution |
| `degraded` | A detected local deficiency such as missing assets or no detected client; false is not operational qualification |

Versions other than the two audited versions are reported as unqualified with
unknown hook capabilities. The inventory reports installed IDE extensions and
candidate desktop backends independently; it does not infer which one a running
client uses. Desktop detection is best-effort on Windows and macOS, and an
inaccessible or unsupported inventory remains unknown.

## Ownership and recovery

The default managed scope is `codex-integration`:

- `.agents/skills/` entries shipped by AIDN;
- AIDN role files in `.codex/agents/`;
- AIDN scripts in `.codex/hooks/` and owned entries in `.codex/hooks.json`;
- the AIDN block in `AGENTS.md`, appended alongside existing client instructions;
- AIDN's `.aidn/codex/skills.yaml` inventory.

The installer records ownership per file, AGENTS block and hook entry under
`.aidn/install/`. Hooks are merged by entry rather than replacing the entire
JSON document; third-party entries and group attributes retain their ownership.
An existing AGENTS file keeps its client text and receives the managed AIDN
block; an unknown or modified marked block remains a conflict. Exact known
legacy fingerprints or identical package assets may be adopted.
Unknown or changed managed content produces a conflict. Repair is not permission
to overwrite such content, and broad force/adopt behavior is not implied.

The local receipt, pending record and transaction pre-images belong to the
`install_assets` concept. They are installation recovery evidence, never
canonical workflow state, shared runtime evidence or native trust. Recovery
history remains local after rollback and uninstall. `.aidn/install/` is ignored
by the installed Git rules and an in-store ignore file created before transaction
pre-images, including an interrupted first install. Pre-images may contain private local content and the
receipt includes a local package path. Do not commit or synchronize this store.
POSIX writes request mode 0600; Windows uses inherited ACLs. Record checksums
catch accidental corruption; they do not authenticate an editor with access to
the same files.

```sh
aidn bootstrap --target . --repair --json
aidn bootstrap --target . --repair --write --expect-plan PLAN_ID --json
```

Replace `PLAN_ID` with the `plan_id` returned by that action's preview. Apply
recomputes the plan and rejects a changed target or source. A lock serializes the
owned transaction, and each write checks its current pre-image. Individual file
writes are atomic; a multi-file installation is recoverable through its journal,
not one filesystem-wide atomic operation.

| Action | Preview and application behavior |
| --- | --- |
| `--repair` | Requires an existing managed installation; restores missing owned assets or plans a compatible package update; divergent owned content remains a conflict |
| `--resume` | Continues the interrupted Codex transaction when its package binding and target pre/post-images still match |
| `--rollback` | Restores the last or interrupted Codex transaction's pre-images; later conflicting user changes stop restoration |
| `--uninstall` | Removes only recorded AIDN Codex assets and managed blocks/entries; retains unrelated hooks, user content, workflow runtime and audit history |

Every lifecycle action follows the same two calls: preview the selected action,
then repeat it with `--write --expect-plan PLAN_ID`. A pending transaction requires
resume or rollback before another managed change. A stale primary lock left
before journal creation can be recovered explicitly through resume/rollback. An
interrupted recovery lock returns `INTERRUPTED_LOCK_RECOVERY_REQUIRES_INSPECTION`
and keeps the store intact; inspect ownership and recovery evidence before any
manual repair. No pending transaction or
nothing to uninstall is reported explicitly. In the default scope, uninstall is not removal of the
whole AIDN workflow, database, project configuration, `.aidn/` directory or Git
checkout. It also retains recovery records and can leave empty directories.

The public JSON surfaces are `bootstrap-diagnostics.v1` and
`bootstrap-lifecycle.v1`; see [CLI inventory](CLI_SURFACE_INVENTORY.md) and the
[effect policy](agents/02-cli-effect-policy.md).

### Complete local installation scope

Use `--scope installation` on diagnostic, repair, resume, rollback or uninstall
to include the other locally owned installer assets in the same receipt and
transaction journal. Preview reports creation, change, preservation, no-op and
conflict decisions; it also declares import and persistence operations separately
without opening a database. A preview is not proof that a later database operation
will succeed.

```sh
aidn bootstrap --target . --profile default --dry-run --json
aidn bootstrap --target . --diagnose --scope installation --json
aidn bootstrap --target . --repair --scope installation --json
aidn bootstrap --target . --repair --scope installation --write --expect-plan PLAN_ID --json
```

Files, managed blocks and configuration fields can be restored only while their
recorded post-images still match. Changes to unrelated configuration fields are
preserved. Older receipts prove ownership only for the objects they actually
recorded; reading a receipt does not adopt neighboring files. Sessions, cycles,
project history, business data and databases remain outside asset removal and
rollback. Persistence migrations are separate effects and are never undone by
an asset rollback.

`VERSION` is the product version authority. Client configuration keeps its
schema `version: 1`; `install.aidnVersion` records the last complete successful
installation and is tied to the installation receipt. Preview, diagnostic,
failure and interruption leave that value unchanged. Successful resume finalizes
it; complete installation rollback restores its previous value. A legacy client
without the field has an unknown installed version until a successful install.

Finalization has an explicit commit point: required effects and verification
finish, the receipt and transaction are durably recorded, then the version marker
is written last. Failure before that marker leaves its previous value. If only
journal cleanup is interrupted after this commit point, the result reports
`complete-cleanup-pending`; resume finishes cleanup without repeating successful
effects. This is a completed installation with pending cleanup, not a claim that
an unfinished installation succeeded.

External import, SQLite schema and persistence-adoption effects keep individual
checkpoints in the same local installation transaction. Completed effects are
not replayed by resume. An uncertain PostgreSQL import returns
`ARTIFACT_IMPORT_REQUIRES_INSPECTION` before further writes; inspect the external
effect before choosing recovery. Asset rollback does not undo database changes.

Persistence policy `--persistence-policy verify-only` verifies an existing backend without requesting migration, adoption or artifact import. An incompatible or missing backend fails before installation writes. The `adopt` policy allows the planned installation effects; preview still does not contact the backend.

## Native hooks and core authority

The distributed hook file uses only command handlers for `SessionStart` and
`PreToolUse`. It is compatible at the schema level with the two inspected Codex
versions. It does not emit the newer `mcp_tool` handler, which the inspected
0.146 client rejects for the whole mixed hooks file.

The launcher resolves the nearest Git root from the invocation directory using
Node filesystem paths, including worktree `.git` files. It does not parse Git's
stdout or interpolate project paths into a shell command. The installed script
resolves its own project root and rejects an invocation outside that root or
inside a nested Git repository. The receipt selects a local AIDN package path;
wrappers check its `VERSION`, entrypoint hash and VERSION-file hash, then execute
that entrypoint with an argument array and explicit `--target`.

The runtime binding is local and versioned. It is not a cryptographic attestation
of every imported source module: the recorded hashes cover the entrypoint and
VERSION file. Keep a source-bound checkout available and stable, or use a stable
installed npm package path. Moving it, removing it or changing either checked
file degrades resume and denies a covered edit while the wrapper can run. No
hook downloads or resolves `npx ...@latest` at execution time.

| Event / path | Implemented behavior | Boundary |
| --- | --- | --- |
| `SessionStart`, sources startup/resume/clear/compact | Calls `runtime pre-write-admit --skill start-session --json` and adds a compact canonical summary | Read-only orientation, not session creation or a write authorization; runtime failure becomes degraded context |
| `PreToolUse` matcher `^(apply_patch|Edit|Write)$` | Passes `tool_input.command` and invocation cwd to `pre-write-admit --native-request-stdin`; the core evaluates every affected path | `Edit` and `Write` are matcher aliases; supported input remains native V4A, not arbitrary editor schemas |
| Admitted patch | Adds bounded context without rewriting input or emitting unconditional native allow | Scope permission does not validate patch semantics or a governed transition |
| AIDN transition invoked through its CLI | Existing core prerequisites remain authoritative | Model text, cached PASS claims and hook presence cannot authorize a transition |
| Shell, `write_stdin`, MCP and other tools | No classification or interception by the shipped matcher | Arbitrary shell writes and alternate adapters are outside this native prevention coverage |

`SessionStart` emits only the native `hookSpecificOutput` envelope. Its compact
admission and degraded-state details live in `additionalContext`; a separate
top-level diagnostics object would invalidate the Codex command-hook output
and prevent that context from being delivered.

When the running wrapper encounters an AIDN child-process exception, timeout,
missing runtime binding or invalid admission output, it translates that condition
into valid explicit-deny JSON for the covered edit. This is adapter behavior.
Codex itself fails open for a command handler that cannot start, times out before
returning, returns malformed output or is disabled/unapproved. A wrapper cannot
guarantee refusal when it never runs. The audited upstream implementation's
explicit deny blocks; ordinary failure does not. See the pinned
[source analysis](rfc/codex-integration-2026-09-23/CAPABILITIES.md#control-failure-and-bypass-matrix).

Multiple matching native handlers may execute concurrently. AIDN uses one
multi-alias entry and installation ownership avoids duplicating it. It does not
depend on ordering against unrelated hooks, rewrite tool input or claim to undo
already completed effects. An MCP adapter, plugin and separate app-server runner
remain optional future integration choices; none is needed by this implementation.

## Context after resume and compaction

### Specific native write admission

Generic calls stay compatible and report `admission_kind: generic`: orientation
does not authorize arbitrary writes. `--native-request-stdin` reads one JSON
request containing absolute `cwd`, `tool_name` and `tool_input.command`. For an
active project it adds `admission_kind: specific` and `write_decision` with
contract `native-write-admission.v1`, outcome, structured reasons, missing
requirements, normalized operations, coverage, observation hashes and next action.
Inactive projects retain activation refusal without reading workflow state;
the native hook is neutral for absent, unprepared or revoked projects. Degraded
activation denies a covered edit.

| Action | Canonical prerequisites | Decision and coverage |
| --- | --- | --- |
| `docs/audit/notes/<name>.md`, `docs/audit/parking-lot.md` | Known THINKING/EXPLORING/COMMITTING mode and available non-stale context | Non-normative notes allowed without implementation prerequisites; semantic review remains required |
| Active cycle `plan.md` | Same context; scope unfrozen and phase not IMPLEMENTING | Planning allowed; a patch cannot expand its own frozen scope |
| Product and normative docs | Session/cycle, current branch mapping, IMPLEMENTING phase, canonical first task, exact file/operation scope | COMMITTING plus DoR READY or meaningful cycle override; declared shared/high-risk usage matrix |
| Temporary exploration | Same session/cycle/branch/task/path evidence; EXPLORING and canonical per-task exploration intent | Bounded DoR exemption for experiment, never normative docs or a delivery claim |
| Installed controls, AGENTS, receipts, authorizations and workflow state | Existing ownership/maintenance or transition policy | Native patch refused; use reviewed bootstrap repair/resume/rollback or applicable workflow transition; a request saying repair grants nothing |
| Shell, write_stdin, MCP and other tools | Their own controls | Outside native matcher coverage |

The canonical plan carries scope in its existing artifact, without a second
configuration or journal. The task text must match `## Tasks` and the current
canonical first step:

````markdown
## Tasks
1. implement parser validation

## Native write scope
```json
{"version":1,"tasks":[{"task":"implement parser validation","intent":"implementation","paths":[{"path":"src/parser.mjs","operations":["update"]},{"path":"tests/parser.test.mjs","operations":["add","update"]}]}]}
```
````

Paths are exact project-relative files, without globs or directory grants.
Deletion needs `delete`; a move needs source `move` and destination
`move-destination`. One refusal blocks the whole patch. Invalid, oversized or
unclassified covered inputs deny. The strict V4A parser rejects shell/heredoc
wrappers. Paths resolve against native cwd; containment, nested repositories,
links/hardlinks, Windows device/ADS/short-name aliases and ambiguous names are
checked before execution. Conservative parser/path limits can refuse otherwise
executable patches. Classification uses protected locations and canonical
artifact identity, not extension alone or model intent. General docs are treated
as normative. Semantic correctness and any improper authority claimed by note
content still require review.

Each decision re-reads state and binds project/worktree, branch/HEAD, activation
revision, canonical content, payload and observed file hashes. It is ephemeral
evidence, never a reusable token or lock; hook/application races remain possible.
Specific DB-backed admission reads backend artifacts and rejects unavailable
state or projection fallback. Generic callers remain compatible. PostgreSQL
remains optional; neither invocation imports, repairs or applies a patch.

The adapter follows the [official native hook protocol](https://learn.chatgpt.com/docs/hooks):
supported explicit-deny JSON, diagnostics on stderr and one JSON stdout document.
This is distinct from actual native execution proof. Script updates require
ownership-aware installation and human review of changed executable content;
the installer never supplies native trust.

Canonical workflow state stays in its configured files/database backend. A
hydrated context is a derived, regenerable cache. SessionStart reads canonical
admission and does not run hydrate, project state, create a session or update a
snapshot. Compact context contains selected branch/session/cycle/runtime signals,
blockers and a bounded next action, then directs the agent back to `AGENTS.md`.

Admission is rechecked for every covered patch. A context snapshot or successful
prior invocation is not reusable transition authority. Branch, worktree, content
or runtime changes require fresh canonical evaluation. The context-store adapter
tracks invalidation evidence separately; uncertain database revision/freshness
cannot be promoted to proof of current state. See the
[context-store fixtures](../tools/perf/verify-codex-context-store-fixtures.mjs).

## Qualification and evidence scope

The [Windows client migration guide](CODEX_CLIENT_MIGRATION.md) separates the
package switch, managed-asset transaction and optional legacy global-skill migration.

The historical candidate record and native acceptance cases for release line 0.9.0 are in
[Codex native qualification](CODEX_NATIVE_QUALIFICATION.md). That record remains
OPEN; it is a protocol with unfilled evidence fields, not an execution result.
Publication requires a bounded human-approved temporary-client smoke showing
startup, an admitted edit, a covered denial and inactivity outside authorized
projects. N01-N14 remain separate cases and are scheduled on a fresh temporary
client after the pilot migration; the smoke does not close unexecuted cases.

For subsequent global/connector results, use [the bounded Windows record](qualification/GLOBAL_WINDOWS.md).
Native app/IDE qualification remains open. The following inventory and probes
are retained from the 0.8.0 base; they do not qualify later activation behavior:

Observed as of 2026-09-23 on the Windows VM:

| Surface | Available evidence | Native AIDN session qualification |
| --- | --- | --- |
| Windows local wrappers and distributed `commandWindows` | PASS on disposable fixtures, including spaces, accents, subdirectory launch, isolation, core refusal, read-only resume and adapter error/timeout deny | Does not exercise native Codex hook dispatch |
| Windows temporary-client pre-release smoke | OPEN / SKIP until human-approved native trace exists | Startup, admitted edit, covered denial, unauthorized-project inactivity; not full N01-N14 qualification |
| Windows CLI on PATH `0.125.0` | Local launcher/version inventory | SKIP: hook capabilities and native execution unverified for this version |
| Windows CLI/backend `0.155.0-alpha.9.2` | Binary/version inventory, generated schema, real app-server `skills/list` and unapproved `hooks/list` probes; tarball fixture discovery of 13 skills | SKIP: no human project/hook approval or native tool/session exercise |
| Windows desktop app | App and candidate backend inventory; backend schema/probes above | SKIP: GUI startup/resume/compaction/tool refusal not exercised |
| Other installed Windows IDE backend `0.146.0-alpha.3.1` | Local extension/backend inventory; active extension unknown | SKIP: hook capabilities and native execution unverified for this version |
| Windows IDE backend `0.146.0-alpha.9.2` | Bundled version inventory, generated schema and real discovery probes; MCP handler unsupported | SKIP: IDE session not exercised |
| Unix native clients | UNAVAILABLE in this Windows-host qualification run | No Unix support claim from Windows fixtures; launcher path remains to be exercised |
| WSL | Not available as an execution environment on this Windows VM | UNAVAILABLE / not tested; no WSL-native hooks/session trace |
| Cloud/web | Separate sandbox, package availability and trust context | Unqualified; local app installation does not deploy executable hooks into cloud sessions |

`schema_verified` means the exact version's generated schema/source was inspected;
it does not mean native approval or operational success. The earlier app-server
probe discovered skills in an untrusted disposable project; project hooks were
excluded until trust. Temporary user-scope definitions were parsed but remained
unapproved. No trusted-project entry or approved hook hash was injected.

Run `node tools/perf/verify-codex-native-integration-fixtures.mjs` for the bounded
adapter/discovery regression set. Its fake JSONL peer tests the discovery helper's
rejection of empty, incomplete, disabled or missing-cwd results; that peer is not
Codex proof. The installed-client verification also builds/installs the npm tarball in a
temporary project, checks four roles without model pins, runs SessionStart from
three directories against that package and discovers its 13 skills through real
app-server `skills/list`. It does not approve or execute a native agent tool.
The installer and bootstrap lifecycle fixtures cover ownership and
recovery. The package gate `perf:verify-codex-integration` composes these with the
context-store fixtures. This document does not assert final repository gates,
release readiness or a live external pilot result.

Native acceptance remains the human-reviewed disposable protocol in the
[capability report](rfc/codex-integration-2026-09-23/CAPABILITIES.md#remaining-native-e2e-protocol-skip-in-this-session).
In particular, disabled hooks and native runtime failure must remain visible as
SKIP until exercised. The nominal diagnostic cannot observe a UI disable or
approval change; it keeps approval unknown and operational status unverified.

Rollback cannot restore a nonempty legacy installation whose old hooks lack the
activation boundary. It refuses with
`ROLLBACK_TO_LEGACY_ACTIVATION_REQUIRES_UNINSTALL`; use an explicitly reviewed
uninstall and a compatible installation instead. Rolling back an initial install
to the absence of a prior receipt remains supported. The host migration recovery
binding survives project rollback, including older installation history; only
explicit `--restore-global-skills` releases that binding after restoring the
unchanged host configuration post-image.
