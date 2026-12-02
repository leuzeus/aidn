# ADR-0011 - Codex Installation Ownership and Native Boundary

## Status

Accepted for implementation. Native client qualification is a separate evidence
boundary and is not implied by this decision.

## Date

2026-09-23

## Context

AIDN already has canonical workflow policies, admission and CLI transitions.
Codex adds client-specific skills, roles, project hooks and trust decisions. File
presence and successful schema parsing do not prove that the intended native
client has approved or executed an integration. The audited Windows client
versions also differ: command hooks are available in both, while the inspected
0.146 client rejects MCP hook handlers accepted by 0.155.

Installation must preserve user content and third-party hooks across retries,
upgrades and interrupted writes. Source templates cannot be treated as runtime
state, and a bootstrap cannot silently approve executable hooks in a user's
native client. Hydrated context cannot become a second workflow authority.

## Decision

AIDN keeps its existing core and CLI as workflow authority. The first native
integration uses local command hooks and distributed skills/roles. No MCP server,
plugin, alternate governance engine, mandatory Codex login or model call is
introduced on the nominal install/admission path. Assisted customization migration
remains an explicit optional action.

The installer owns individual Codex files, the AIDN AGENTS block and exact hook
entries. Complete local installation ownership extends the same receipt and
transaction store with an optional installation section; it does not introduce
a second journal or workflow authority. Legacy Codex-only receipts remain
compatible. The `install_assets` concept records receipt, package binding and
recoverable transaction pre-images under `.aidn/install/` in one physical target
worktree. This store is local-only, ignored by installed Git rules and excluded
from shared runtime. It may contain private pre-images and local paths. It is
recovery evidence, not native trust or workflow state. Checksums detect accidental
corruption and are not signatures against an editor of the same files.

Preflight validates ownership and conflicts before writes. Lifecycle repair,
resume, rollback and uninstall default to preview; application requires explicit
`--write --expect-plan` with a matching preview plan. A lock and per-file
pre-image checks serialize the transaction; pending recovery records survive
interruption. Individual atomic file writes do not make the multi-file operation
filesystem-wide atomic. Divergent user content is a conflict, not implicit
permission to overwrite. Rollback/uninstall preserve content outside recorded
ownership and retain local recovery history. Uninstall removes the Codex
integration, not the whole AIDN runtime or audit history. An explicit
`--scope installation` selects complete recorded installation assets for
lifecycle actions using the same lock and recoverable transaction history.
Runtime and seed artifacts remain preserved by that broader rollback/uninstall
scope.

Root config `version` remains schema 1. The optional `install.aidnVersion`
projects the last complete successful requested installation from the executing
package's `VERSION`, bound to the receipt. Finalization or successful resume
records it only after required installation work and verification complete.
The receipt and completed transaction become durable before this final marker
write. A later recovery-metadata cleanup failure is reported as
`complete-cleanup-pending`; resume completes that cleanup. Before the marker
commit, failures retain the previous recorded version.
Preview, diagnostics and incomplete attempts do not establish success. Full
installation rollback restores the previous marker. Missing legacy markers stay
unknown; diagnostics distinguish this recorded fact from the executing version,
receipt binding and current asset drift. [ADR-0009](ADR-0009-release-versioning-provenance.md)
defines product version authority.

A native hook resolves its installed project from local paths and uses the
receipt-bound AIDN entrypoint with an explicit target. It never downloads a
latest runtime. The binding checks version and entrypoint/VERSION hashes; it is
not a full integrity attestation of transitive source modules. Stable package
location and source availability are required.

`SessionStart` obtains a bounded read-only canonical admission summary, including
resume/compaction entry paths. It never implicitly hydrates or creates workflow
artifacts. `PreToolUse` covers the audited `apply_patch` path and its matcher
aliases `Edit` and `Write`, passing the request to specific core scope admission. It translates a
blocked admission or recoverable child failure into supported explicit-deny JSON.
It does not classify arbitrary shells or MCP tools, replace transition-specific
core prerequisites, rewrite tool input or grant reusable write authority.

2026-09-24 amendment: generic admission stays an orientation API. The additive
`--native-request-stdin` form evaluates all native operations against canonical
phase, session/cycle, DoR, task and exact file/operation scope. Scope metadata
belongs to the existing plan artifact. Notes and unfrozen planning have bounded
exemptions; normative docs require implementation prerequisites. Exploration
needs canonical task evidence. Repair is never a free-form native exemption:
installation controls and workflow state retain maintenance/transition owners.
DB projections, model declarations and earlier PASS cannot authorize a patch.
Decisions record observed identity/content hashes without a second store,
semantic-validation claim or hook/application atomicity. The
[integration matrix](../CODEX_INTEGRATION.md#specific-native-write-admission)
defines scope and conservative path/parser limitations.

The native client remains responsible for project/hook trust and execution.

2026-10-02 bounded context amendment: hook summaries encode one complete JSON
document within 2400 UTF-8 bytes, with omitted fields/blockers, truncated values
and a read-only expansion reference. They always state that they grant no write
authorization. Full admission still controls denial. Installed procedural
responsibilities may be referenced from the already-required workflow summary;
the kernel retains the default startup and recovery read order. Complete-unit
consultation remains explicit and client-bound. Replacing default startup reads
or claiming native context/token benefits requires separate native evidence.

Upstream command-hook errors, timeouts, disabled hooks and unavailable handlers
can fail open. A valid deny from a running adapter is narrower evidence than
universal prevention. Concurrent handlers cannot depend on ordering. Post-tool
feedback does not undo completed effects. These limits must appear in product
diagnostics and qualification reports.

Capabilities are scoped per client/backend version. Read-only nominal diagnostics
use local inventory and bounded `--version` calls, with no app-server session or
trust-store change. Installed/detected, approved, connected, operational and
degraded states remain distinct; unobserved approval stays unknown and native
operation stays unverified. A desktop app can exist without a CLI on PATH.
Distributed roles use the client's model default rather than an unjustified
model pin.

## Consequences

- Installation and recovery reuse the package source and current CLI while
  preserving recorded ownership and third-party content.
- A local command hook removes an MCP readiness dependency but cannot change
  Codex's native failure semantics or cover alternate tool paths.
- Context is compact and derived; each covered edit and each governed transition
  still requires current canonical evaluation.
- Local runtime package movement or drift can degrade integration and must be
  diagnosed/repaired explicitly.
- Windows fixture evidence, native client proof, Unix/WSL execution and cloud
  deployment remain separate qualification obligations.

## Alternatives

A thin MCP adapter may later improve structured tool access, but it is not a
universal interceptor and is incompatible with the inspected older client's MCP
hook schema. Plugin packaging can group integration assets but does not grant
native trust. A separate app-server runner can own explicitly delegated sessions;
it does not take over arbitrary existing desktop sessions. All three remain
optional designs requiring a measured benefit and their own qualification.

## Windows host setup amendment — 2026-09-24

A separate PowerShell host wrapper may install a reviewed, SHA-256-pinned local
AIDN tarball or download an exact published stable GitHub release and optionally
prepare PostgreSQL. Release downloads must agree with the published manifest and
checksums; npm records the versioned HTTPS URL and matching integrity before
bootstrap. Preview does not download or create a cache. It delegates all project assets,
activation, schema adoption and installation recovery to the existing bootstrap.
Local previews do not write or contact databases; explicit latest/release discovery
and update checks may read GitHub metadata. Application requires `-Write`. The
interactive setup collects the same inputs and displays the validated plan;
only the literal confirmation `INSTALLER` delegates to the `-Write` path.
Secrets are requested after confirmation, never while collecting preview inputs.
Optional local PostgreSQL installation invokes a pinned official WinGet package with
interactive Windows approval, then creates only a dedicated role/database.
Existing databases must prove compatible ownership and credentials; no implicit
password rotation, privilege takeover, server upgrade or database deletion.

Credentials use existing environment references, with no new runtime resolver.
Optional persistence into the Windows user environment is an explicit wrapper
flag and is not a secret vault. Admin credentials are not passed to child tools.
OS/npm/database stages are not covered by the bootstrap rollback journal and
remain in place after failure. No global Codex configuration, native approval,
shared synchronization or model invocation is added. This extends host setup,
not workflow authority or the shared coordination boundary.

The optional user setup lives under AIDN_HOME (default LOCALAPPDATA/AIDN), with
an explicitly installed PATH launcher and independently versioned package copies.
Replacing its active pointer does not update project engines. projects.json is
a schema-versioned, locked/atomically replaced host address book, excluded from
the workflow information model. It contains only id, name, absolute path and
last_used; installation versions remain receipt/config/package observations.
Selection never trusts a cached version or silently redirects a missing path.

Updates preserve the recorded pack and current project configuration, prepare
the verified package outside the project, and use the bootstrap installation
services with verify-only persistence. Candidate admission reads PostgreSQL or
SQLite without migrations and blocks before project npm replacement when schema
work is needed. No-op/downgrade, consultation and cancellation do not write.
Package replacement and asset transactions are distinct stages: failures may
leave a newer package with an older completion receipt, requiring diagnosis and
existing installation recovery. Native approval is never inherited from setup.

## STANDARD decision connector installation

An explicit project installation can register a Windows Codex form connector
under a project-scoped name after matching its existing protected
authorization. The installation plan fixes the execution configuration and
the Codex configuration preimage. The managed registration preserves other
servers and refuses conflicting entries. It binds paths to the protected
launcher inputs. The private key and any database credential stay outside
the checkout and Codex configuration.

A global registration uses the stable launcher. Its idle MCP connection
holds no global operation lease. Each decision call admits the current
verified generation and releases the lease on return. Updating the package
preserves the connector registration, authorization and workflow receipts.
An already open desktop may need to reload its servers after the initial
registration.

## Verification

The enrolled connector retains an accepted R09 form input across the technical
question's expiry. It can renew only the expired challenge through the existing
authenticated no-effect recovery, after reobserving the identical complete
business subject. It then signs a fresh source under current permission without
another form. The source and signed binding to the original displayed request
and response are retained atomically. Canonical acceptance still belongs to the
ordinary inbox/operation host. Original questions, input times and receipts stay
immutable; a moved subject, ambiguous input or unsettled capture refuses. This
adds no service, executable, manual signature, Native grant or general authority
to reuse decisions across different subjects. The software-key trust boundary
and its identity limitations are unchanged.

The focused fixture set checks ownership, merge preservation, repeated install,
interruption/recovery, preview nonmutation, stale-plan refusal, uninstall scope,
read-only canonical resume, per-edit admission, Unicode/subfolder launch,
isolation, discovery false positives and adapter timeout/error translation.
Those results are fixture evidence, not native client denial proof. The
[capability report](../rfc/codex-integration-2026-09-23/CAPABILITIES.md) supplies
version-pinned source/schema evidence and the remaining human-reviewed native
E2E protocol. The [integration guide](../CODEX_INTEGRATION.md) describes delivered
commands and support boundaries. Final delivery/release readiness still follows
the repository governance route and required gates.

## Rollback

For an installed target, preview and apply the recorded Codex transaction rollback
with a matching plan; stop if later user edits conflict. The package-source change
can be reverted normally on an implementation branch. Rollback does not remove
workflow databases, audit history or global client configuration, and cannot undo
native human approval history.
