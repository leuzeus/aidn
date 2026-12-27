# ADR-0025 — Typed host operations in the common process IR

## Acceptance of a confirmed reopening across implementations

A change to evidence storage changes the published operation pins. At a
waiting `session_pr_correction_reopen` the old process may already have an
accepted UNKNOWN followed by one confirmed journal receipt for the same
intent. The host can accept that second receipt through a dedicated, explicit
`retained_reopen_acceptance` request. It must preserve the original process
identity, model, scope, event history and business postimages.

Read the original resolved execution and model as data. Authenticate both
against the signed operation preview and retained catalog. Require the same
execution inputs, skill contents and operation descriptors except for the
historical implementation digest. Validate all component pins, signed history,
closed Native checkpoints, product and current implementation. Use historical
bindings only to authenticate the old events. No old code is loaded.

The restricted host exposes only inspection and acceptance of that operation.
Require a fresh exact action under the current implementation, current
disposition authorization, the original retired owner, new inventory, lease,
provider and postimage checks, then the ordinary reducer and instance CAS.
No permission transfers to dispatch, a new cycle, a reply, merge or Native
allocation. A repeated request at the advanced revision fails closed.

## Accepted merge consent across a versioned continuation

A new technical instance may continue an ordinary session immediately after
an accepted v2 merge consent and before any merge intent. The closed
`retained_merge_consent` entry pins both execution files, the exact old
instance and consent operation. Its fixed reader authenticates every settled
operation, the receipted Human source under current enrollment, review capture,
closed Native checkpoint prefixes, canonical COMMITTING/session-cycle ownership
and current Git/provider scope. Initial admission requires an open canonical
PR and sync status `not_needed` or `required`; the normalized terminal `done`
value refuses. This gate is not reapplied to the already admitted suffix after
its own merge and R09 effects. Old history, consent dates and counters remain
immutable. Corrective redelivery, published replies, thread resolutions,
explicit review exceptions, incomplete Native evidence and unsettled effects
are outside this bounded profile and refuse.

The successor reuses the ordinary merge binding and existing R09 calls. It
reobserves checks, review, exact HEAD/target and current actor permission before
the one merge effect. It never asks for the same consent or grants Native work.
Changed code therefore requires an explicit typed boundary rather than weaker
authority fingerprints or an in-place migration of old receipts. This suffix
is assisted continuation evidence; final nominal source and installed replay
on one frozen candidate remain separate requirements.


## Durable accepted merge consent, 2026-12-06

An acknowledged v2 merge choice remains valid for the exact repository, PR,
HEAD and target ref. Expiry of its signed ingress envelope governs capture,
not the lifetime of the accepted choice. This amendment supersedes a time
limit on that accepted v2 choice in earlier merge sections. V1 questions,
explicit review exceptions and Native authorizations retain their own limits.

Preparation and dispatch authenticate the receipted capture under current
enrollment and the original envelope digest. Neither dates nor signed sources,
inbox records or accepted receipts are renewed or rewritten. The merge boundary
still reobserves HEAD, target, checks, review, actor permission and the exact
operation context. A missing or altered source, revoked authority, changed
subject or unsettled effect refuses before a send. The existing explicit
effect grant, provider guards, finite transport and observational recovery
remain required. Fixture proof and an assisted continuation do not replace a
complete frozen-source or installed-archive qualification.

## Accepted R09 choice across a versioned continuation

The five-minute question deadline governs an unconsumed challenge. An accepted,
acknowledged fast-forward choice remains authenticated history. Preparation and
execution verify that capture under current permission and reobserve its full
business subject. Current exact grants, Git preimages, exclusive ownership,
late permission checks and physical postimages remain authoritative; elapsed
question age alone cannot invalidate the accepted choice.

Recorded-choice v2 separately admits an ordinary run at its accepted R09 choice,
before any fast-forward intent. It requires the exact original instance, all
settled accepted operation results, only the declared observed fetch recovery,
and closed Native allocations with authenticated retained checkpoint prefixes.
It pins both execution files and the captured Human material. The old instance
and UNKNOWN evidence stay immutable; the new technical suffix uses the existing
recorded-choice route without replaying work, questions, Native or merge/fetch.
V1 keeps its earlier unaccepted-receipt boundary.

The retained Git provider keeps its original scope. The successor's explicit
configuration declares current process supervision and is retained for cold
completion discovery. Replacing that component does not claim original bytes,
change old evidence, relax provider fingerprints or grant Native execution.
Any source change, pending effect, live allocation, missing checkpoint, changed
permission or moved business subject refuses before a new effect. Source,
controlled fixture and installed execution evidence remain separate.

## Routine local integration after an accepted COMMITTING close

The nominal integration preparation child no longer asks for a second Human
decision to fast-forward a retained cycle to its owning session branch. Its
fixed host authenticates the accepted R07 close and delivery chain, including
the terminal cycle decision, validation, postimages and ownership, before
preparing the internal integrate-input v3 / plan v2. The exact Git observation
remains part of the plan and of the separately granted deterministic effect.
The existing finite Git transaction, resource fence, fresh authorization and
post-effect observation remain mandatory. Unknown effects retain their owner
and cannot produce a positive fact or be repeated.

Integrate-output v2 names `accepted-session-closure` with source and scope
digests. It never claims a Human answer or supplies a decision operation ID.
The historical explicit Human path remains supported and is identified as
`human-decision`. Neither path grants a remote merge, a new business objective
or acceptance of a new risk. Private PR admission checks the exact appropriate
authorization and the physical integration.

Delivery entry/proof v3 is limited to the four-operation prefix of delivery v2:
accepted entry, delivery checkpoint, completed-cycle selection and one staged,
unowned, unanswered integration question. The fixed reader authenticates the
originating configuration, journals, parent v2 delivery proof and canonical
state; it refuses dispatch, results, response or inbox evidence, unsettled
Native ownership and any extra work. The original instance and question remain
immutable. The successor rechecks delivery and cycle selection before its own
automatic integration. No mode, close, implementation or Native result is
replayed, no signed answer is invented and historical accounting remains
unchanged. This bounded technical continuation does not qualify a complete run.

## Retained session closure to integration

Integration resolves cycle provenance through the fixed historical reader for
retained closure, checkpoint and delivery entries. Each journal is authenticated
with its originating configuration before its result is used in the current
subject. The current instance key cannot authenticate another instance's cycle.
Identical accepted records shared by completion and promotion retain one entry
in the status inventory; conflicting bodies with one ID refuse.

Delivery entry/proof v2 admits only the characterized six-operation settled
prefix after an accepted-close v2 continuation, with integration still READY.
It pins the original instance, writer, checkpoint, finalizer, delivery and
cycle selection, and requires the physical close event, canonical postimages
and unchanged source chain. It does not replay the close hook, import an
integration choice, alter old receipts or reconcile historical Native UNKNOWN.
V1 retains its original recovery boundary. This is a technical continuation
of the same business session and cycle, not a complete-run qualification.

## R05 evidence at the session final hook, 2026-11-24

The session finalizer passes the accepted R05 objective completion through a
fixed host capability into its actual checkpoint. The signed session-close
question pins that R05 output; the accepted report writer and finite Git
checkpoint account for the intervening changes. Unchanged review documents
retain their content and metadata pins, while the three writer paths must match
their authenticated postimages. The R05 report and exact physical event remain
required. No CLI flag or model input supplies an alignment opinion.

The finalizer first evaluates the gate without emitting events. Missing or
changed completion refuses before ownership or hook dispatch; the actual
checkpoint repeats the existing gate with the same verified capability and
live effect authority. The public close-session script uses the same use case
without a completion capability. R05 age, other signals, constraints and runtime
strictness remain enforced. This change does not settle historical UNKNOWN
effects or authorize replay of a consumed start run.

## Public entry on an existing owned cycle, 2026-11-22

The optional STANDARD parameter `entry_point` defaults to `session`. The closed
object `{ "kind": "owned_cycle", "checkpoint_operation_id": "op_<40 hex>" }`
requests one bounded continuation: an owned COMMITTING cycle still OPEN after
its accepted creation checkpoint. The locator selects a canonical journal,
never an implementation, key path or authority. The host verifies its original
MAC, accepted process history, physical checkpoint event, exact project/backend,
HEAD, branch, product and the checkpoint's fifteen business document/metadata
pins. A missing proof, changed subject, other phase, foreign ownership, active
Native allocation or unresolved effect refuses. Initial facts remain host-owned.

The R05 alignment, when present, is verified through the original accepted
evaluation, independent Human source, report and physical completion event.
The current gate rechecks intent, scope, integrity and repair signals. Derived
`RUNTIME-STATE.md` refreshes do not replace those business pins or renew the
decision. This transition does not loosen the general R05 context fingerprint
or admit other cross-version continuations. Session setup remains the default.

The published graph branches only around session setup and its preflight. Both
paths join the existing mode/cycle route. The owned path rereads cycle context
and entry admission, then uses the same planning, DoR, work and delivery ports.
It does not create a session/cycle or copy decisions and receipts from another
instance. Retained business decisions remain attached to their original subjects;
later Human decisions and Native use keep their own current authorization.
This is a new technical instance, not migration or resumption of an old model.

## Owned cycle continuation before plan recording, 2026-11-22

An admitted existing COMMITTING cycle may be OPEN because its first plan was
never recorded. The owned-entry component now selects that case explicitly
before attempting canonical plan projection. Only exact canonical scaffold
plan, audit and traceability bytes, together with unfrozen, not-ready status,
permit fresh planning. The fixed host reauthenticates the current accepted
entry and reobserves content, metadata, templates, scope, backend, process and
product. A partial or modified plan keeps the canonical path and its refusals.

The existing prework producer, evaluation, record, DoR and phase operations
remain responsible for their separate evidence and effects. This path creates
neither a session nor a cycle. A new process instance can use the same canonical
objects after implementation pins change; prior instances, accepted decisions,
receipts, uncertain effects and Native consumption remain unchanged. There is
no implicit migration, grant, synchronization or new persistence authority.
Fixtures and a targeted continuation do not replace final same-candidate public
and installed-archive qualification.

## Human decision profiles

A human-decision-question.v1 names the subject and its digest, an explicit
prompt and the offered options. A human-decision-response.v1 binds the choice,
subject, question hash, source event, principal and evidence. Acceptance requires
a matching proof from the host authority over the original source. A changed
question, changed subject, unoffered option or absent authentication refuses
before the signed inbox is written.

The mode, spike and drift-recovery adapters keep their historical questions,
inbox readers and business responses. Mode v1 and recovery v1 bind their subject
through the complete signed native question. Spike and recovery v2 also bind the
review digest in the native claim. The common view reproduces these distinctions
without rewriting retained signatures.

## Evaluation definitions and results

The installed evaluator registry resolves a logical identifier and revision.
An evaluation definition describes its input, output and boolean facts. Gating,
cycle validation and agent reuse each keep their native verdict and full detail
inside evaluation-result.v1. A subject digest binds each result to the observed
input. Evidence references come from the original policy observation.

The host obtains and verifies the native observation or cycle receipt before
calling the pure evaluator. Evaluators produce read-only derived views. A replay
over fixture inputs can reproduce the verdict but provides no live attestation.
The existing gate, operation and assignment interfaces return their original
typed results. A changed evaluator is published under a new revision.

## Native response format and host validation, 2026-11-20

The Codex request uses a portable strict response schema with explicit types,
closed required object fields, exact literals, enumerations and nested unions.
The AIDN host still validates the complete versioned answer schema and report,
including lengths, item bounds, patterns, bindings and cross-field rules. The
transport schema is derived for the current request and grants no authority.
Canonical report schemas, retained receipts and acceptance rules stay the same.

The per-turn instructions also carry the complete bound schema, including
constraints the provider format omits. Prompt provenance covers those exact
instructions. Schema values remain data and confer no authority. A captured
answer refused by the host is retained as a bounded private diagnostic when
storage permits, with its validation stage, digests and original final text.
That evidence cannot be consumed as an accepted result, trigger a retry or
authorize an effect. Retention failure preserves the original refusal. This
does not reclassify earlier Native failures whose rejected answers are absent.

For a Native R05 diagnosis, the request binds `original_objective` to the
canonical context. The actor receives the host's rules for comparing objective
text, classifying deviations and reporting the corresponding recommendation
and split flags. The host checks the returned report and evaluates its
freshness and evidence against the current context.

## Hosted Native activity and coordinator startup, 2026-11-22

The execution composition identifies a hosted Native activity in the trusted
developer message, before supplying project authorities and skills. The actor
uses the supplied activity context and product scope. Project activation,
session/cycle admission, mode decisions, canonical workflow access, Git
transitions and skill completion belong to the existing host. Installed startup
instructions preserve this distinction; ordinary interactive sessions retain
their admission-first startup. Project data cannot declare an admitted activity.

The actor must not repeat coordinator startup through the ambient AIDN CLI.
Its model tools intentionally lack canonical database credentials and global
runtime lease access. Missing required context produces a rejected outcome
for the host. Existing live hooks, permission profiles, current admissions,
independent-review rules and result validation remain in force. This is an
instruction boundary, not a capability or an admission receipt. The retained
developer-message digest covers it; no environment marker, new permission,
credential exposure or global runtime access is introduced.

For product-task activities, the developer message and each bound turn explain
how to propose an exact Native patch. A read-only context or a reuse assessment
is not the patch admission verdict. The actor uses the ordinary patch tool; its
trusted PreToolUse hook evaluates the selected task paths and operations before
execution. The actor must stop on a real denial or unavailable admission and
must not invoke admission commands or try another write transport. Read-only
roles retain their existing instructions and permissions. No blanket write
grant is inferred from the context or supplied by this clarification.

## Retained failure of an ordinary Native action, 2026-11-20

The ordinary entry returns the first worker failure when the allocation is
recorded as failed and its process tree closure is confirmed. When ordinary
cursor inspection is fenced, the entry reads the authenticated diagnostic
cursor and matches the same allocation generation and journal digest. The
workflow remains incomplete. Owner disposition and reconciliation require their
own exact actions and sources. The entry result contract stays at version 1.

The Native RPC adapter retains the allowlisted status and error tag reported in
an unsuccessful terminal notification, and a valid upstream HTTP status when
present. The `other` tag can wrap a provider JSON error in the message field.
For a bounded message of that shape, the adapter retains an allowlisted
reported provider code separately from the structured HTTP status. Free-text
messages, JSON response bodies and additional details are excluded. These
private diagnostics accompany the frame digest. The worker still reports its
existing first failure and the evidence cannot authorize another turn.

After observing the matching terminal turn, an idle RPC transport closes its
input stream so the client can finish local writes. The existing two-second
termination window is capped by the remaining transport deadline for this
orderly shutdown. Pending requests, unconfirmed turns and transport failures
still use forced termination. A direct-child exit continues to require the
outer Windows Job proof for allocation closure.

## Retained Native history reader for general handoff, 2026-11-15

The mixed host exposes a private read of retained Native closure evidence. It
uses the configured allocation journal, signer, checkpoint/result reader and
existing reconciliation-history reader, including its exact canonical audit and
physical retired-owner witness. A journal phase alone cannot establish closure.
Ordinary closure requires the retained parent and supervisor tree; a confirmed
later reconciliation retains the original failure without rewriting its parent.
The journal is reread before returning. Missing or unresolved history stays
explicit, and every result still denies effect permission and global closure.

No store, schema, source authority, projection, Native allocation, budget or
preparation-age rule changes. This prepares one necessary input to the general
handoff port; current complete resource discovery/admission, canonical packet
CAS, ordinary action/receipt and full handoff qualification remain separate work.


## Concurrent continuation control history, 2026-11-15

The existing control-intent container retains ordered attempts before resource
acquisition. A proposal neither holds the resource nor revokes an earlier
controller that still holds its exact valid lease. The continuation host verifies
the current signed container and nested subjects, then requires every previously
observed attempt to remain an immutable ordered prefix. Legitimate appends become
part of that known prefix; later rewrite, truncation, reordering, foreign keys
or inconsistent revision growth refuse. Current grants, exact lease/physical/
source/instance/journal checks and business CAS still apply at their existing
boundaries. Actual issuer expiry remains; no preparation-age limit is added.

This changes no control schema, authority, store, migration, 32-attempt limit,
31-follow-on-result limit or 900000-byte pre-effect storage bound. The pure reader
is a data relation, not MAC authentication or permission. Two actual controllers
qualify both pre-acquisition reservations and a later proposal while the first
owner holds its lease. Signed history corruption must refuse before remaining
business writes. Earlier failed races remain separate evidence; these component
fixtures do not establish full A6, genuine Native or full STANDARD acceptance.

## Bounded control history for repeated inventories

Each disposition and acceptance must capture a fresh inventory. Repeating the
entire observation in the same signed record can exhaust the 900000-byte budget
before the first acceptance. Keep attempt zero in full. A later attempt may
encode identical resource and operation rows by their positions in that first
signed inventory when this saves space. Preserve the current order, new rows,
changed rows, metadata and authentication. Never rewrite a prior attempt.

Verify the outer record before resolving references. Reconstruct each fresh
inventory and verify its own signature, contract and scope. No reference
crosses an operation, follows another reference or supplies fresh authority.
If the complete evidence cannot fit, refuse before acquisition as before.
The 32-attempt cap, lease checks, consent, exact receipt checks, business
writes and historical implementation pins remain unchanged.

## Accepted disposition control retirement candidate, 2026-11-15

A real child stop after accepted process CAS reproduced a held acceptance fence:
the accepted duplicate returned before the normal release path. The candidate
reuses the existing explicit acceptance action. A read-only preview binds the
accepted receipt and current journal, even when the operation has completed.
Retirement requires the exact signed acceptance reservation and control lease,
its OS-observed terminated owner and an independently current operator grant.
Full current business inventory, instance, journal, audit and control observations
are rechecked across every awaited authorization boundary.

The existing control intent and admission retain the new grant; a synchronous
exact-fence release closes only that old lease. There is no replacement held lease,
new store, plan version, implicit business replay or renewed bound. Every original
event, result, reservation and captured output stays intact. A normal accepted
duplicate with no eligible held control stays a no-op. Foreign ownership and v2
unknown effect knowledge remain retained. V2 known-prefix aggregate UNKNOWN may
close its acceptance control while its business reconciliation remains pending.
Source, backend, cut and concurrency qualification remain separate requirements.

An actual v2 controller stop after audit CAS and before final journal append also
reproduced an obsolete plan: it retained the pre-acquisition fence digest. Cold
adoption now prepares a current fence/state plan while retaining every other
original subject binding. The original captured plan, output, receipt and result
rows remain immutable; only an independently granted adoption attempt is appended.
The adopter confirms the captured postconditions and appends that exact receipt,
without executing the business closure again. Unowned changes stay refused.

## Retention request and analysis continuation, 2026-11-14

The existing EXPLORING SPIKE question now offers both `convert-to-spike` and
`continue_analysis`, followed by refusal, deferral and cancellation. It binds
the same authenticated analysis, canonical inventory and session/continuity
subject. No extra human question is introduced. Continuing requests another
read-only analysis occurrence; it grants no retention, product effect or Native
authorization renewal. Conversion remains subject to its existing separately
admitted initializer, exact effect grant and confirmed finalization.

The private v2 SPIKE question/source/output and inbox v20 preserve the closed
historical v1/v11 readers. Old claim versions can select only their original
choices, bound to the actual current question. A v2 mode observation separates
`mode_analysis_loop_complete`, a control fact, from actual
`mode_analysis_completed`. Choosing conversion exits the analysis loop without
claiming conversion or analysis completion; the existing conversion sequence
runs after that loop. A read-only selector authenticates the accepted decision,
its receipt, H source and current subject before exporting its operation identity
across the loop boundary; it supplies no effect permission. Continuing resets
the control fact and returns to a fresh
analysis occurrence. Existing node, iteration and finite Native limits remain.
A blocked observation retains its typed reason with no positive facts.

These are candidate source changes. Exact-source contract, reducer and mixed-host
qualification must be recorded separately. Prior CI failures remain failures;
fixture Human/Native ports, injected expiry and separately authenticated epochs
do not establish genuine actors, installed behavior or full STANDARD acceptance.


## Canonical cycle-choice human port component, 2026-11-13

The fixed host registers the read-only H binding `cycle_entry_choice_decision`.
Its subject consumes an authenticated, accepted `cycle_entry_observe` result
and rereads current canonical content, metadata, inventory, scope and local
branch tips. Source verification and receipt acceptance reobserve that subject
around awaits. The shared canonical reader preserves the original admission
and observation outputs; a requested cycle ID remains data, not consent.

The closed question and human source record an existing cycle selection and
one explicit integrate/import/defer/drop intent for every reported cycle.
A deferred or dropped reported cycle cannot also be selected for implementation.
Missing reported cycles or absent branch prerequisites keep only non-success
choices available. Subject capacity refuses explicitly rather than truncating.
There is no host-generated question expiry or preparation-age condition.
Current source permission and issuer expiry, owner/source/CAS fences and finite
Native grants retain their separate existing boundaries.

Private inbox v19 uses the existing human principal verification, MAC, deduplication
and artifact store; v1-v18 retain their exact readers and bytes. A completed H
receipt records intent only, with no canonical/Git effect and no implementation
permission. Selection realization, fresh admission, reported-cycle effects, R3,
imported progress and published STANDARD routing remain separate required work.
Catalog v5 retains its incomplete scope; this component does not qualify genuine
human/Native/provider actors, an installed archive or the full workflow.

## Published owned OPEN entry and catalog v5 candidate, 2026-11-12

The delivered graph refreshes context, then `cycle_entry_observe` reads the
current canonical session and cycle inventory without authorizing creation or
implementation. A fresh context runs the initial-session Git checkpoint before
`cycle_entry_admit` and the unchanged creation admission, initializer and Native
planner. An owned context runs `cycle_entry_admit`, then read-only
`cycle_plan_adopt`. The checkpoint requires no active cycle and the session
branch; creation admission still requires its clean checkpointed preimage. Both reach the existing accepted-origin selector, DoR and
phase ports. Constructor parameters describe a fresh-cycle proposal; they do
not authenticate a choice among existing cycles. Adoption preserves canonical
planning and imports no completed task. Owned resume skips the initial-session
Git checkpoint. Both paths require their own root-level qualification.

Catalog v5 declares `fresh_or_owned_open_cycle`; v4 retains its original
`single_new_cycle` scope and closed reader, with v1-v3 unchanged. The model
remains v2, root Native activities stay in the root, and the 256-node cap
remains. No new effect authority or age condition is introduced. Unresolved
choice/carryover and other phases still require their actual decision and
phase routes; all-false routing is a failure, not a human wait. This candidate
does not complete the STANDARD workflow or qualify real actors or an archive.

## Accepted canonical plan selection component, 2026-11-12

The read-only `cycle_plan_select` accepts the latest current-instance plan
origin from either an authenticated `cycle_plan_record` or `cycle_plan_adopt`.
The canonical branch reexecutes the existing adoption observer and compares its
full typed output with the accepted source, retaining current source, metadata,
backend, process, scope, owner and OPEN-phase fences. Its selected origin ID
is consumed according to the actual accepted binding; no Native journal or
completed task is invented. The existing closed selection output and Native
record branch remain compatible. Selection supplies neither DoR nor permission
to implement. Published existing-cycle entry remains a separate connection.

## Amendment — canonical planning origin in current-instance task provenance, 2026-11-12

Task selection, Native work preparation and validation may read their plan from
the accepted canonical adoption that supplied the current instance's accepted
DoR and actual implementation phase. The readiness origin marker must bind the
same adopted operation and output hash. The original Native plan record,
evaluation and activity report path retains its authentication and readers.
PostgreSQL callers retain their single authenticated history observation.

This source selection grants no work or effect. Current task context, scoped
Native permission, observed work, validation, advancement and verification
remain separate checks. Original OPEN content and metadata pins are not
reapplied after the instance's own authenticated phase and progress CAS writes.
Parsed imported checkboxes remain data; this path imports no completed work or
cross-instance task receipts. Published existing-cycle routing remains separate.

For a canonical planning origin, the owning readiness reader also supplies the
validated first task to the existing implementation-phase effect. That effect
projects `first_plan_step` into its already authorized `CURRENT-STATE.md` CAS.
The read-only adoption and evaluation do not write it. The specific Native write
gate keeps its requirement for a consistent known first step; the Native plan
record path retains its existing projection. No gate or authority is waived.

## Amendment — canonical OPEN planning source for DoR, 2026-11-12

Readiness may consume an accepted, signed `cycle_plan_adopt` result as an
explicit canonical origin. Current content and metadata pins, backend, scope,
OPEN phase and process prefix are checked before and after asynchronous branch
admission. The ordinary DoR checks still run against the current canonical
documents. The existing readiness v1 observations extension records a typed
`planning_source` with that operation ID and output hash; it supplies no Native
producer or imported work. Native planning retains its existing lineage and
output shape, and historical contracts remain readable without conversion.

Entering implementation still requires the separately authorized real phase
effect, locked re-evaluation, unchanged preimages and CAS. Source validation
does not mistake that operation's own held effect owner for a foreign owner.
Task work/validation provenance is described in the amendment above. Published
existing-cycle routing and resumption of imported IMPLEMENTING/VERIFYING work remain separate.
It adds no timestamp expiry, authority, backend or synchronization surface.

## Amendment — canonical plan adoption observation, 2026-11-12

The owning host may observe an existing canonical plan through the distinct
read-only `cycle_plan_adopt` operation. Its provenance is canonical plan content
and metadata, not a fabricated Native proposal, evaluation or historical record.
The closed projection must reproduce the current planning documents exactly.
The selected backend, current branch/scope, process prefix, effect owner and
actual cycle entry are rechecked around the host's asynchronous observations.
Only the host supplies these readers; authored JSON supplies an empty input.

The initial component is restricted to an owned COMMITTING OPEN cycle, pending
tasks and paths inside the configured product scope. It imports no completed
work, changes no canonical document or phase, and grants no implementation
permission. Missing or ambiguous planning cannot be normalized or replaced by
this observation. There is no preparation-age limit or new authority/store.

The existing fresh Native planning chain and historical contracts remain
separate. The observation supplies no readiness or implementation permission;
its DoR consumer is described in the amendment above. The published
existing-cycle route remains separate. IMPLEMENTING/VERIFYING progress, carryover,
human choices, productive resumption, genuine actors and installed archives
retain their own required work and evidence.

## Amendment — R05 completion at corrective startup, 2026-11-12

The owning host can bind a new COMMITTING startup plan v2 to the exact current
accepted physical R05 completion. A live internal reader reauthenticates it;
the digest alone grants nothing. Its real startup checkpoint consumes the
existing objective-completion capability, with current authorization and
process/source checks before effects. The checkpoint must produce `ok`; other
signals, changed subjects and unresolved warnings remain refusals.

The actual checkpoint and workflow start hook share the same host-derived run
identity. No CLI argument or authored JSON supplies a checkpoint, reader,
human source or effect grant. The ordinary CLI and startup plan v1 retain their
existing paths. No accepted review, original UNKNOWN result, timestamp or
Native grant is rewritten. Failure after effects retains reconciliation and
ownership; the new path does not replay the earlier failed startup.

## Amendment — canonical cycle entry observation, 2026-11-12

The distinct read-only `cycle_entry_admit` component observes a COMMITTING
session and its existing
canonical cycle without recreating it, adopting a plan or resetting progress.
Resume requires the current branch, session ownership, canonical topology and
runtime admissions to agree. Content and metadata are reobserved after runtime
checks. Competing owned cycles, carryover and a topology change require their
separate decision; a caller-supplied ID is not that decision. Existing creation
admission, including its pre-write gate, is reused through its actual port;
its create-only initializer retains its behavior.

An admitted entry is separate from DoR, plan provenance and implementation
permission. OPEN, IMPLEMENTING and VERIFYING retain their actual state; none
is converted into another phase. The component uses existing cycle/session
artifacts and operation journals, with no new authority, storage or expiry.
Its registration does not connect the general existing-cycle route or establish
full STANDARD, legacy plan adoption, Native or installed-package qualification.

## Amendment — expected R03 cache invalidation sets, 2026-11-12

This supersedes the two singleton-only cache cases in the 2026-11-11 R03
stability amendment. Accepted primary and linked objective reviews preserve
their original level1 constraints when an expected full/fallback cache state
becomes exactly incremental/no-fallback/no-reason. The existing R03 policy
classifies expected invalidation combinations; DIGEST_MISS requires at least
one explaining expected reason. Unknown and state-mode fallback reasons do
not qualify.

The current canonical context, evaluation, report, objectives, other signals
and level3 constraints still have to match. This recognizes cache provenance
after an authorized checkpoint; it does not accept changed branch/HEAD/cycle
subjects. No review, receipt or timestamp is rewritten, no age limit is added,
and issuer validity, Native bounds and effect authorization remain separate.
The fallback-history recency window and classification behavior are unchanged.

## Amendment — entry on an existing canonical session, 2026-11-12

A new STANDARD instance can attach to an admitted existing session. Its
no-effect admission receipt retains the exact canonical identity, mode,
content and metadata hashes. The published IR creates a session only when
creation is admitted and requests a human mode choice only for UNKNOWN.
An existing selected mode is preserved without a fabricated human receipt
or a mode rewrite. Identity mismatch and unresolved ownership stop entry.

The composed model reuses the authored deterministic/H session setup through
an embedded pinned call. Root admission then rereads canonical state to derive
its own routing facts; call-local facts are not injected into the parent.
The existing mode preflight and real session-start finalization remain in
order. The common reducer, node bounds, separate effects and startup-hook
requirements are unchanged. Historical model/catalog readers stay explicit.
This entry capability does not establish existing-cycle continuity, genuine
actors or complete STANDARD qualification.

## Amendment — full nominal L6 gate coverage, 2026-11-11

The existing required runtime-agentic-process manifest now includes the full
published FILES nominal path through session_pr_post_merge_reconciled_complete.
It preserves the exact prior210 commands, protected command policy, original
Native authorization and common model/reducer. No new orchestration or budget
is introduced. The required executed case closes the earlier manifest coverage
gap; a preflight or prefix remains insufficient. Fixture success does not
establish genuine actors, live remote delivery or installed-package behavior.

## Amendment — signed source issuer validity and historical facts, 2026-11-11

The protected source transport no longer adds a three-hour maximum duration to
independently signed human, control or Native-renewal envelopes. The issuer's
original expiry remains binding for current permission. Current reads and
verification reject future issuance or actual expiry, and retain the exact
source reference, subject, signature, payload author and current principal role.

Historical verification authenticates the original signed fact without comparing
its issue/expiry times to the current clock. Its original integer timestamps and
strict issue-before-expiry relation remain unchanged. The owning host derives
this capability from an authenticated accepted receipt, or a delivered control
record; a CLI JSON field cannot select it. Current linked permission and Native
epoch authorization use current verification. Typed Native grants retain their
original finite expiry, cumulative budgets and closure/admission requirements.

No source, question, receipt or journal is rewritten, no role is inferred from a
MAC key, and no new contract, authority or migration is introduced. Component
fixtures use fixture principals and typed fixture history. They do not establish
genuine actors, a canonical-host clock-regression journey, full STANDARD or an
installed archive; these retain their actual qualification scope.

## Amendment — recovery cycle question validity, 2026-11-11

The private recovery cycle selection no longer invents a five-minute expiry.
New questions use v2 without `expires_at_ms`; retained preparations with that
field reconstruct their exact original v1 question and digest. No historical
question, source, inbox or receipt is rewritten. The signed H source and
inbox17 shapes remain unchanged and need no storage migration.

Current H/source authentication, the accepted recovery checkpoint, exact
context/HEAD, cycle inventory, process revision and separately authorized
initializer remain required. This removes elapsed-time-only invalidation; it
does not make a changed subject current or confer Native/Git authority. The
source components and published recovery-call fixture remain distinct from
genuine actors, full STANDARD and installed/archive qualification.

## Amendment — R03 cache stability during R05 revalidation, 2026-11-11

Reason-set matching is superseded by the 2026-11-12 amendment above; the
original measured singleton scope remains historical evidence.

Revalidation of a retained primary or linked objective review always rereads
intent, including on the no-change fast path. A cache refresh from exactly
`full/fallback/MISSING_CACHE` or `full/fallback/ARTIFACTS_CHANGED` to
`incremental/no-fallback/no-reason` retains the original review constraint.
The comparison still requires the exact evaluation, diagnostic, context,
objective, other signals and level3 constraints. Other R03 changes and stop
states are not normalized. Current H/source, process CAS and effect authority
remain separate requirements. No stored review, source or receipt is rewritten.

This prevents a checkpoint's cache refresh from invalidating an otherwise
unchanged review during cold closure. It adds no time limit or renewal. The
reduced SQLite component checks this boundary; full closure and genuine-actor
qualification retain their own scope and verdicts.

## Amendment — current R05 objective evidence, 2026-11-11

This amendment supersedes the five-minute preparation-age ceilings for accepted
objective opinions, linked completion reviews and diagnosis admission, and the
45-minute ceiling on an accepted physical R05 completion. The generic R05
detector, internal checkpoints and hooks impose no elapsed-age threshold by
default. A caller can still explicitly select the existing integer
`--threshold-minutes` policy. Missing proof, objective/scope changes, sensitive
changes, canonical integrity and repair signals retain their own requirements.

Preparation timestamps remain original provenance and must be safe nonnegative
integers. No question, plan, receipt or event is rewritten to make it younger.
Current accepted evidence is authenticated through its exact evaluation,
question/source, accepted receipt, physical report/event bytes, metadata,
context and process CAS. Causal event correlation retains its original
invocation witnesses; elapsed time alone requests no renewal or diagnosis.

The owning host still distinguishes authentication of an accepted primary or
historical fact from current linked permission. The real signed-source adapter
retains issuer expiry and current principal verification. New Native diagnosis
still verifies current human permission, the context fence, original Native
grant, allocation admission and resource accounting. Historical expiry/no-effect
receipts and linked-question contracts retain their readers and original bytes.

Focused source fixtures cover these boundaries separately. This amendment does
not qualify genuine actors, complete STANDARD, configured PostgreSQL or an exact
installed archive. Generic disposition validity is covered by the ADR-0026 amendment;
provider observation/decision windows remain a separate unresolved review. Recovery-cycle question expiry is superseded
by the amendment above.

## Amendment — returned UNKNOWN correction reopening, 2026-11-11

This amendment supersedes the expiry-only eligibility condition of the
interrupted-reopening observer, disposition preparation and ordinary STANDARD
entry selection. A returned UNKNOWN
reopening can also follow loss of current operation permission after the three
planned canonical postimages. The diagnostic reason alone neither proves those
effects nor grants their confirmation.

The owning host still authenticates the original returned signed dispatch,
UNKNOWN receipt, terminated original process, exact owner/lock and held fence.
Observation requires every planned content and metadata postimage, the existing
projection and Git witnesses, current instance and current provider/source.
Incomplete or changed images refuse. Read-only observation preserves the
original UNKNOWN receipt and resource owner. Confirmation and receipt acceptance
use the existing distinct disposition under a current separate grant. The
ordinary entry previews those two separately authorized actions from the
authenticated original UNKNOWN receipt, independently of its diagnostic cause; they
never replay the reopening writes or confer cycle/Native admission.

Historical expiry outputs remain readable with their original meaning and
bytes. The legacy accepted no-effect expiry reprepare path is separate and
unchanged. This bounded recovery does not establish general resource
reconciliation, all storage variants, genuine actors or complete STANDARD.

## Session artifact delivered on a branch ahead of the FILES source, 2026-11-08

Before source reconciliation, the session document may exist only in the
delivered merge. The divergence decision can read that regular Git blob if
the local FILES artifact is absent and the source is behind. The read binds
the repository, exact merge, retained fetch ref and reflog, and observed
local checkout. The opening receipt, document marker and PR subject must
agree. This read creates no projection. Completion still requires the
canonical session document on the aligned source. DUAL, DB-only and configured
PostgreSQL continue to require their canonical artifact store.

When a FILES source checkout lacks the marker for an accepted managed
opening, source-branch session and cycle admissions consult the bounded local
instance inventory and authenticate its opening receipt. The pending or
unverifiable delivery blocks creation. Once the marker arrives, the existing
canonical completion check applies.

## Renewal after a proven pre-send merge expiry, 2026-11-08

The shared R08 child permits one new consent question after an accepted
`standard-pr-merge-execute-output.v2` receipt records expiry and
`no_effect`. The next occurrence reobserves the accepted checks and review
subject and requires a new signed decision and exact execution grant.
Both questions and the first attempt remain in the journal. A second expiry
reaches the existing loop limit. A possible send keeps the same operation in
reconciliation. The R09 basis selects a confirmed or recovered merge result,
or a signed external disposition. The v1 merge result reader stays available
for earlier models. The five-minute ceiling and any shorter exception limit
apply to each question.

The protected merge transport checks freshness synchronously after the final
credential and repository guard. The remaining consent must cover the
existing transport timeout. Insufficient time produces
`GITHUB_PR_MERGE_SEND_WINDOW_EXHAUSTED` with `no_effect` and can follow the same
one-question renewal. A possibly sent mutation still requires reconciliation,
including when its provider timestamp falls outside the authorized window.

## Mixed instance scope and history observation, 2026-11-08

The mixed operation host checks its current bindings, then the process
authority checks scope, model, policy pins and signed history in one
synchronous observation of the canonical instance. Scope checking and
history authentication use the same fresh project and persistence authority.
The host retains its scope refusal code. Legacy and historical diagnostic
readers keep their separate paths. Each later operation admission, call
witness read and pre-CAS authority check observes its own inputs again.
The observation stays inside history authentication, with no cache or
caller-supplied authority. Published assets require explicit repinning.

R05 context preparation reads its fixed canonical document set in one bounded
PostgreSQL observation after the closure-admission check. The same ordered
required and optional documents feed the diagnostic digest. Integrity and
backend selection are checked before returning the document observation. A
separate preparation, dispatch or effect fence still reads fresh evidence.
The cycle checkpoint uses the same bounded PostgreSQL reader for the ordered
document set. It fingerprints content and metadata from the same canonical
rows, checks dual projections, and repeats the observation at each existing
checkpoint boundary.

History authentication uses the cursor from its initial full replay and
resolves frames against the frozen component hashes. FILES record reads use
one physical path walk before the protected file open. Only absence observed
during that walk yields a missing record. Redirects, aliases and changes
during the protected read still fail, and each journal signature is checked
against freshly read bytes.

On PostgreSQL, one synchronous cycle validation subject selects the plan and
work receipts from the records authenticated in that call. The subject still
checks the latest completed receipt and each native evidence digest. The
observation ends with the subject. Context checks, locked preparation and
effect authorization each acquire their own evidence.

## Prepared-plan validity decision, 2026-11-11

For `cycle_plan_record`, `cycle_task_advance`, `cycle_implementation_enter`
and `cycle_verification_enter`, this decision supersedes earlier elapsed-age
restrictions in this ADR. These operations
reconstruct the same plan under the effect owner, revalidate authorization,
compare the current process prefix and context, and check content and metadata
preimages before conditional writes. These observations establish the current
validity of the proposed effect. The five-minute age limit supplies no
independent invalidation condition and is removed from these operations.

The preparation timestamp remains in the existing plan schema and hash.
Historical plans and results retain their readers. A revoked grant, changed
prefix, context or preimage still refuses the effect. An interruption after
the first conditional write retains its uncertain outcome and committed
prefix. Authorization intervals, resource leases and execution budgets retain
their own authorities and require a separate justification for any change.

`cycle_validation_execute` establishes plan validity by reconstructing the
accepted work, product files, selected profile and boundary descriptor under
the owner, checking the current authorization and process prefix before test
execution. Elapsed plan age supplies no further invalidation condition.
The profile's execution budget bounds potentially nonterminating commands
with a monotonic timer and a stop protocol. The fixtures exercise that budget
with unresponsive and nonterminating checks while advancing the separate
plan clock for the valid-plan case. Unconfirmed termination retains its
uncertain result and owner for reconciliation.

## Signed-preview staging validity, 2026-11-11

The host stages a signed preview against the current process prefix, complete
snapshot and resolved input, then acquires its current authorization. These
checks establish the present identity of the proposed intent. The host's
separate five-minute preview-age rejection is removed. The timestamp remains
in the signed preview and journal. Dispatch continues through grant
verification and the operation's current effect admission. Historical expiry
receipts and their recovery reader retain their recorded semantics.

`cycle_checkpoint_finalize` and `drift_check_finalize` follow the same validity
decision, superseding their earlier five-minute plan restrictions in this ADR.
Locked reconstruction, current authority and prefix, document fingerprints,
gate constraints and objective completion/alignment remain the admission and
effect boundaries. Drift finalization repeats these checks after writing its
report and at the objective-alignment capability callback. Elapsed preparation
age supplies no independent invalidation condition at any of these fences.
The hook event still has to match its unique run, subject, unchanged log prefix
and observed invocation interval. This causal correlation is distinct from a
maximum preparation age. An unconfirmed effect remains uncertain.

Session initialization, cycle initialization/context refresh and the governed
session Git checkpoint also supersede their earlier preparation-age limits.
The explicit signed plan and locked reconstruction, current dispatch grant,
canonical and Git scope, preimages, admission and postimages remain required.
The Git checkpoint additionally checks its accepted context/start source,
metadata, finite paths and index/HEAD, and the protected port's current effect
authorization. Its timestamp remains commit provenance. A partial canonical
write or lost Git confirmation retains uncertainty. Historical no-effect expiry
receipts retain their dedicated recovery reader. Tests that construct such a
receipt identify the first result as synthetic; current aged application uses
the ordinary production initializer and actual canonical/Git ports.

`session_mode_apply`, `session_start_finalize`, `cycle_close_record`,
`session_close_record` and `baseline_promotion_record` also supersede their
earlier elapsed-plan-age restrictions. Explicit intent/schema and the current
accepted source, grant, scope/prefix and canonical preimages establish effect
validity at their existing reconstruction and write boundaries. Prepared time
stays in provenance and deterministic rendering. Terminal recording, session
reporting and baseline recording still retain separate pending finalization
facts. Partial CAS or required projection loss remains uncertain. This decision
does not discharge a human question or alter resource/transport authorities.

The finite terminal Git checkpoints for cycle closure, baseline promotion,
session preclosure, session closure and final session delivery supersede their
elapsed-plan-age restrictions through the same current-state rule. Their original signed
timestamp and exact accepted source remain. Locked reconstruction verifies
the approved canonical postimages and current Git state before effect;
post-effect Git/cache/context and authorization checks retain their existing
semantics, including UNKNOWN after a confirmed commit loses its grant.
DB-only remains an admitted no-visible-file checkpoint where applicable.
This change grants no final hook, provider, merge or delivery acceptance.
Safe nonnegative timestamp validation remains a separate requirement at the
mode/start and terminal checkpoint entries. A schema's integer type alone does
not establish JavaScript safe-integer precision. Invalid numeric provenance
refuses before ownership; valid old timestamps do not receive an age ceiling.

`cycle_close_finalize`, `baseline_promotion_finalize`, `session_close_finalize`
and the typed cycle-close renewal plan also supersede their preparation-age
clauses. Those age guards lacked a semantic implementation justification and
added refusal/repreparation paths that complicated project progress. Current
accepted source, authorization, process identity, canonical material and event
prefix/correlation establish validity at their existing boundaries. A confirmed
hook does not become uncertain solely because time has elapsed since preparing
its plan. Genuine source/grant/postimage or confirmation loss retains the
existing UNKNOWN and ownership semantics. The event interval within the actual
invocation remains a causal proof; preparation time remains provenance and
closed safe numeric data. Current completion-expiry readers and their no-effect
return-to-review route remain separate, without endorsing their own windows.

The same decision covers drift recovery recording, change requests,
context/checkpoint/cycle recovery, rollback, PR correction reopening/checkpoint/
cycle creation and SPIKE initialization/finalization. Each operation validates
its current accepted evaluation or decision, process, grant and exact canonical
or product/Git material at the existing boundaries. These private plans have no
preparation-age ceiling. Safe nonnegative timestamps remain mandatory numeric
provenance; removing an age predicate must not remove numeric validation.
Rollback still verifies each exact physical replacement, and SPIKE completion
still requires its actual hook and projection without admitting product work.
Separate objective-opinion, authenticated event, upstream grant and execution
resource windows require their own review; this decision supplies no blanket
justification for them. Original expiry FAIL/UNKNOWN receipts remain immutable.

Session branch integration, initial push, PR opening, lifecycle recording,
successor checkpoint and initial/corrective update push use the same decision.
The original plan is valid under current accepted source, process, authorization
and exact Git/canonical/provider material; elapsed preparation time alone is no
refusal or reason to turn a confirmed effect into UNKNOWN. The existing closed
plan validators retain safe nonnegative numeric timestamps. No provider budget,
upstream grant expiry, historical receipt or commit provenance is renewed.
Actual source/grant or confirmation loss keeps the original uncertain-effect
handling and retained owner. Opening or updating a PR still leaves its separate
checks, review, merge and post-merge synchronization obligations pending.

Ordinary regression selection must exercise this age-validity decision. The
agentic fixture manifest adds the private past-preparation selectors to existing
affected cases and appends three missing FILES components. Its protected exact
command inventory remains synchronized, with original coverage/order preserved.
Registry consistency and selected manual source proofs do not qualify the whole
required family or any genuine actor and installed-archive boundary.

## Eligible occurrence lookup, 2026-11-06

After the common service validates the complete cursor, the mixed host checks
WAITING and blocked/deferred receipt eligibility before resolving a pending
operation's pinned model. The first eligible operation and its ordering remain
the same. There is no model/authority/result cache or skipped cursor validation;
all preview, consent, journal, current-source and CAS boundaries remain fresh.
A retained-prefix CPU diagnostic measured the analogous fixture filter's repeated
model hashing. That diagnostic does not measure the mixed host or qualify this
source; its real-port and complete STANDARD qualification remain required.

## Reusable operation-call candidate, 2026-11-06

The operation host and mixed step adapter resolve bindings and input contracts
through the common cursor's pinned model identity. Call entry/return are explicit
CAS transitions on that same service, without recursive workflow-step execution.
Every component pin is checked against the fixed host registry; source authors
must explicitly refresh all affected published assets. Neither a target nor a
return grants effect authority. Accepted source values are retained with exact
intent/receipt hashes so cold replay does not consult a current package file.
See ADR-0022 for the closed candidate contracts and remaining Native limitation.

The direct-IR fixture uses synthetic authorities and signed deterministic fixture
effects. Its authored selectors and syntax checks are not executed qualification,
a productive STANDARD workflow, general UNKNOWN reconciliation or installation.
The distributed STANDARD model remains partial until an extracted component and
all remaining paths have their own traceability and execution evidence.

## Installation and migration markers during activation

The two pending markers use the local record reader during activation. Each
marker is checked independently on every call, before trusting the receipt.
With no observer, lexical validation leads directly to the final physical path
scan. With an observer the original two scans and callback order remain. A
missing marker is never remembered. Git resolution, revocation, recovery
inspection and the order and reasons for refusal stay the same.

## Adjacent installation-record scan candidate, 2026-11-06

Four activation reads previously called localPath immediately before readBytes:
the receipt, package VERSION/entry and completed transaction. Without an
observer, the first complete scan duplicates the immediately following scan.
Retain lexical relative-path validation and the complete final scan, then the
same existence, size, content, integrity and binding comparisons. With any
observer value, preserve the original path and its callback/error behavior;
these reads observed localPath only. Native-asset callback behavior remains
distinct. Pending/migration guards, operation-path validation, authority reads,
Git order/environments and every later fence remain independent and fresh.

A new exact-source diagnostic names the real first writer's pre-ownership
callers, but its overhead is unknown and its bounded trace lost one later FS
sample. Its selected fixture success does not replace an earlier timeout or
qualify this candidate. Explicit pin authoring, fresh component/loaders/writer
qualification, full63, general L4 and the entire L1-L8/A1-A10 plan remain required.
No public contract, effect authority, canonical store, historical record,
consent lifetime, resource-closure rule or installed behavior changes here.

## Adjacent activation asset scan candidate, 2026-11-06

Within one callback-free native-asset read, relative-path validation now feeds
the existing complete final physical-path scan, size bound and byte comparison
directly. It no longer performs an identical adjacent scan solely while joining
the relative name. Earlier receipt/transaction validation and every later fresh
authority/context observation remain. With `beforeObserve`, the original two
scans and callback sequence are unchanged because the callback can intervene.
No path/content observation is cached across calls or awaits. Scope/identity,
activation, consent, inventory, accounting, admission, CAS and effect fences
remain independent and unchanged. Activation code joins the direct standard and
process implementation pins; source assets require explicit revision authoring.

A governed baseline on the preceding source passed its 22 activation assertions
and observed paired localPath/readBytes scans of the targeted native leaf. It
establishes no causal timing improvement, all-resource closure or qualification
of this candidate. The current source, actual writer, all63 disposition cases,
productive STANDARD and the entire L1-L8/A1-A10 goal remain separately due.
No public CLI/JSON contract, governed concept, store or historical conversion is
introduced; existing source-of-truth, metadata and authorization policies remain.

## Synchronous reads for local operation scope and ownership

STANDARD reads its current Git HEAD after checking activation and reading
the canonical current-state document. The kernel creation identity of the running process is immutable
for its lifetime. Its hostname and every foreign PID observation remain
current at the point of use.

Session closure reads each SQLite document group, including its metadata,
in one statement. It opens another group after admission and around the
write. Physical projections, metadata preconditions, the resource fence,
canonical CAS and the signed decision each keep their own checks.

## Fresh shell-free branch and HEAD observations, 2026-11-05

The local VCS branch and HEAD readers use the existing shell-free Git string
adapter for each observation. An empty branch or Git failure retains `unknown`;
detached HEAD still has a concrete commit. No authority,
context, inventory or admission is cached or carried across calls or awaits.
The actual-writer diagnostic observed two branch and one HEAD shell launches
before ownership, identified by correlated trace begin/end IDs.
This candidate removes that shell boundary without changing admission or effect
fences. The local VCS adapter joins the standard implementation hash inputs.
Source pins are authored explicitly; exact-source qualification remains
required. No causal performance gain or complete STANDARD/L4 claim follows.

## Startup observations and PostgreSQL writes, 2026-12-17

The STANDARD entry provider checks the current process synchronously on dispatch.
For this binding the host relies on that first check. A stale claimed dispatch
still fails with `STANDARD_HOST_PROCESS_CHANGED`. Later checks across asynchronous
work and other provider guards remain independent. Reload and initialization
may read the branch and HEAD together within one observation. A new observation
is required after a possible change.

Each conditional PostgreSQL write reuses the artifact ID from the locked
preimage. Its upsert returns the stored columns to populate the blob in the
same SQL statement. Reservation, execution and return keep their separate
durable records. Both representations and derived heads still commit or
roll back together under the same scope lock.

## Confirmed session initialization return, 2026-12-17

On a confirmed session initialization with a verified v2 plan and no injected
dispatch observer, the journal derives the expected context from the signed
preview. Only the session branch and the planned document hashes change in
that snapshot. The session writer still checks the new session file, metadata
and postconditions. The journal compares fresh live observations to the
expected context before and after it records the return. An unexpected change,
even if stable at both observations, fails closed. A mismatch never authorizes
a second dispatch. Legacy plans, other writes, unconfirmed outcomes and
injected observers keep the separate post-operation observation.

## Read-only dispatch return, 2026-12-17

The operation host supplies the provider and its failure mapping. The journal
checks the live context against the signed preview on return from the provider.
For a completed read with no effect and no injected observer this is also the
pre-write check. Validation and recording proceed synchronously without
yielding to an empty observer. The journal always checks the live context
again after recording the return.

A mismatch on return still produces the host's blocked, no-effect result.
A mismatch across a real observer or after recording still aborts receipt
issuance. Journal failures cannot be mapped to provider failures. Injected
observers, unsuccessful reads and writes keep separate checks. Confirmed v2
session initialization uses the planned context described above. No observation
survives the operation, an intervening await or a subsequent authorization.

## Single fresh execution-authority observation, 2026-11-05

During an initial read-only process preview the service reads authority
once. Constructing the candidate from that observation is synchronous and
local. The service checks the resulting scope, model, policy pins and expected
result. Initialization with write intent reads authority again before the
conditional write. Subsequent previews and transitions obtain fresh authority.
No observation is supplied by the request or retained by the service.

Each STANDARD implementation check reads every declared source path once.
Repeated declarations of the same address are removed when authoring the
manifest. Its ordered digest is republished with the model. Checks separated
by activation, journal reads, external calls or writes remain independent.

A mixed step selects its READY operation from the cursor it has just authenticated.
Selection is synchronous and reads only that cursor and the fixed model. The
operation host starts preparation privately from that same state. No caller can
supply an authenticated state or reuse it in another step. A blocked or deferred
retry still performs a fresh preview after selection. Direct previews, staging
after preparation, dispatch and acceptance keep their own checks.

The ordinary operation host uses the existing trusted execution-authority port
to describe project and persistence authority from one complete fresh activation
at each synchronous boundary. It no longer reads installed activation twice
solely to derive those two descriptions. No authority, context, inventory or
verdict is reused across calls or awaits; later effect and acceptance fences
remain independent. Instrumented crash diagnostics identified repeated activation
Git calls, but include measurement overhead and establish no uninstrumented
performance gain or complete STANDARD qualification.

Ordinary session selection reads the current instance once per invocation of
`workflow_entry_select`. The selection uses only its pinned parameters.
Dispatch checks the instance independently of preview. Entries that consult
cycle admission or a retained continuation still check the instance after
each asynchronous observation.

For a mixed operation boundary in the default environment, the journal's
live preview checks execution authority before observing the product. The
host then reads a new activation for both the execution scope and the Git
and artifact context. Its scope and model must match the preview. The
snapshot carries only the checked product digest. The next observation,
including a write fence, repeats both checks. A separate environment or
an authority without the journal preview keeps the independent reads.

The mixed operation authority obtains the instance and validated cursor together
from the canonical store during each inspection. It uses this cursor to check
the signed history of those same bytes. A supplied instance or cursor cannot
replace that read. Input resolution similarly selects the frame and its fields
from one local replay. Diagnostic and other history readers keep their own
validation.

For a read-only call preview, the host goes directly from authenticated frame
selection to the process service. That service still checks the current
revision, authority, call witnesses and predicted result. Applying a call
authenticates the history again before the conditional write.

The executor derives the expected model and policy digests from its own
deeply frozen model. Every preview compares current authority to those
digests and still checks the files, product and Native journal.

The Native journal selects its stores and projection policy from the executor's
locally resolved project mode during synchronous construction. Selecting those
stores needs no separate Git discovery. The mode is private to composition.
For the same target and default environment, the mixed host checks bindings
and STANDARD integrity once while the executor resolves the live activation
and persistence. Journal construction uses that scope and the checked model
identity. It still checks the pinned inputs and reads the product. Other
hosts use the independent executor preview. Every subsequent observation,
including the first exposed preview, checks live authority again.
No activation receipt or authorization is cached.

## Historical diagnostic authentication, 2026-11-05

The mixed host's dedicated `inspectDiagnostic` port authenticates retained model, scope, configuration, signed journals, checkpoints and result references using historical binding pins. Retained versioned input schemas and their explicit v1 normalizations validate this history independently of the current operation mapping. Reads neither convert instances nor renew grants, append receipts, release owners or reconcile resources. Current models keep eager native composition validation; historical diagnostics do not construct an executor. Current authority, admission, dispatch and native allocation still require the current implementation bindings. Caller options cannot select the private historical mode.

Focused public-port fixtures and a read-only historical corpus observation qualify this boundary separately. General resource disposition, productive recovery, all other historical readers, complete STANDARD and exact installed behavior remain separate obligations.

## Explicit published component refresh, 2026-11-05

Implementation-covered source changes require explicit authoring of every affected published component before new instances can load it. Startup, cycle-create and composed STANDARD retain separate incremented revisions and exact current implementation pins. Runtime loading still refuses mismatches; no historical instance, pin, authorization or evidence is converted. Historical diagnostic compatibility is a separate unresolved authentication boundary, as are general reconciliation and productive STANDARD qualification.

## Physical fixture identity representation, 2026-11-05

Diagnostic and Git component witnesses preserve device/inode IDs as decimal strings from bigint lstat observations. Numeric mode and size conversion is bounded before use. This changes future fixture evidence only; prior captures retain their documented precision limit. It adds no runtime authority, public contract or historical conversion and does not reconcile resources or qualify STANDARD.

## Fresh Git identity observation, 2026-11-05

Standard scope and drift-context readers obtain HEAD and its symbolic branch in
one ordered `rev-parse` invocation under their existing controlled environment,
path restrictions, output bounds and deadline. Each invocation reads Git again;
no result is shared with another method or across an awaited boundary. Detached
HEAD still has an empty branch and an unborn HEAD still refuses. This changes
neither effect admission nor historical records. It does not establish resource
disposition, productive STANDARD closure or the remaining L1-L8/A1-A10 evidence.

## Authenticated terminal diagnostic observation candidate, 2026-11-05

The mixed host has a separate internal `inspectDiagnostic` port. It authenticates
the canonical instance, signed allocation and operation/control history, and
retained Native checkpoint evidence. Its private observation mode can read a
failed or unresolved checkpoint without admitting an effect. Missing or changed
evidence still refuses. Execution authentication, allocation exclusion, owners,
original failure, consumption and required reconciliation remain unchanged.
A closed OS tree does not establish business-resource closure or successful
disposition. This port neither releases an owner nor authorizes resumption.

The worker fixture now uses this port after a refusal and separately requires
ordinary execution to remain excluded. Exact-source independent qualification,
resource disposition and productive published STANDARD remain due. The storage
fixture explicitly creates an initially absent optional canonical document during
an await; its new corpus excludes that document before the first canonical import
and fixture commit. A prior DUAL fixture attempt failed on a foreign-key guard;
that result is retained, with no disabled guard or deleted history.
No public CLI/JSON surface, store, grant or historical conversion is introduced.

## Current-H diagnostic context fence, 2026-11-05

Independent fixture workers on the previous implementation reached a Native
fixture turn after either an empty HEAD commit or a canonical parking-lot edit
during the final current-H verification. Their original failed results remain
retained; no genuine Native execution or billing effect is claimed.

Each repeat-diagnosis admission now captures synchronous comparison witnesses
after its fresh context read, authenticates current H, then rereads those
witnesses before the existing TTL and history/reservation fences. Witnesses
cover Git, product, project scope, canonical documents and metadata, optional
document absence, and session/cycle inventory. They are comparison preimages,
never cached admissions. DB-only uses its canonical store without projection
fallback. No new concept, table, public JSON contract, grant or historical
conversion is introduced. Limits and separate Native authorization remain.

New exact-source worker and storage-mode evidence is required. Source wiring
does not qualify productive published STANDARD closure, the other R05 contexts,
recovery, genuine actors, installed behavior or the complete L1-L8/A1-A10 goal.

## SOURCE64 current-H worker boundary candidate, 2026-11-05

The parent repeats current diagnosis-request admission before reservation. Mixed
workers receive a private v3 admission containing a live, reservation-bound H
verification capability over the existing authenticated loopback transport. The
parent verifies the exact signed, accepted latest review, current H source, scope,
reservation, process CAS and five-minute review fence. Historical authentication
alone does not permit another diagnostic. V1/v2 readers remain; a v2 worker cannot
authenticate a current-H request without the new capability. Every exception
denies, including an exception carrying the reserved success diagnostic code.

Drift report preparation now receives the actual instance/occurrence. Private
host callbacks repeat its admission before creating a native session and after
the final awaited native observation before turn/start. Neither callback nor
transport capability enters native prompts, arguments or environment. Closing
the parent transport is required before local ownership can be released; an
unconfirmed close preserves reconciliation. No Native budget or grant is renewed.

This worker change is a candidate. Real transport checks use doubled H sources;
parent/worker races, independent worker execution, productive published closure,
the ten other R05 contexts, recovery execution and full L1-L8/A1-A10 qualification
remain separate obligations. The earlier schema-only commit and its successful
component cases do not qualify this candidate.

## SOURCE63 pre-effect expiry continuation candidate, 2026-11-05

The primary published closure now repeats a bounded review/close-attempt loop.
The completion selector runs before diagnosis: an accepted primary completion
can enter a current linked review without repeating its report or R05 event.
An explicit diagnosis request selects a newly admitted activity occurrence.
Private close-hook output v2 can complete an attempt with no_effect and
cycle_close_completed=false only for the two recognized objective expiry codes.
This is control progress, never successful business closure. Revocation, wrong
subjects/witnesses and UNKNOWN do not take this return edge.

A private renewal-plan.v1 retains the exact accepted historical completion anchor.
Apply reobserves expiry, authenticates that anchor, obtains a separate current
operation grant and checks process CAS. A proved pre-effect refusal releases its
local owner before requesting review. Once the hook starts, UNKNOWN and owner
retention remain. Existing checkpoint and metadata effect fences still apply.

Read-only cycle_close_completed_select projects only an accepted confirmed close
operation identity across the loop boundary. Downstream consumers still validate
the actual receipt and canonical artifacts. Three purely sequential groups are
inlined in this new revision only. Existing node/fanout/depth/occurrence limits,
historical models and v1 readers remain; this does not decide capacity for the
remaining standard. These derived records use the existing operation journal,
with no new store, authority, public command, backend fallback or implicit write.

This is candidate implementation pending exact-source qualification. Components
and synthetic reducer events cannot prove productive published execution, cold
closure, worker current-H verification, the other ten R05 contexts and recovery
execution, general L4, required193/public contracts/Governance Admission, genuine
actors or exact installed behavior. The entire L1-L8/A1-A10 remains incomplete.


## SOURCE62 primary R05 routing candidate, 2026-11-05

The published common IR now contains a bounded primary cycle-closure diagnostic
loop, deterministic followup selection, optional human opinion, an ordered
confirmed-findings recorder and a completion-review selector. Clean diagnostics
finalize normally. A sole objective signal uses the authenticated human opinion;
a diagnosis request selects a new occurrence with separate ordinary admission,
explicit Native authorization and cumulative budgets. Confirmed findings enter
the existing recorder and stop before another Native allocation until recovery
execution is implemented. Refusal, deferral, cancellation, wait and UNKNOWN do
not imply completion. No execution guard or capacity limit was raised.

The selector reuses a still-current accepted opinion. Only expiry requests a
fresh review. The new private recovery plan v3 embeds the accepted completion's
operation, receipt, plan, output, original alignment, report and exact physical
event/offset hashes. Existing v2 questions, human sources and inbox v12 retain
that exact nested subject; historical plans and instances are not converted.
A current confirm_alignment can admit a later closure without rewriting the
original report or drift_check_completed event. Historical authentication never
renews permission. Current H authentication follows awaited canonical/historical
reads; synchronous TTL, process CAS and physical-witness checks follow it.

This is a candidate source change. The 256-node/154-operation model retains
complete_standard_workflow=false. Six inline sequence wrappers and two
single-child preflight wrappers are normalized in this new revision only;
startup/cycle catalog entrypoints, activities, operations and historical models
remain. Composition and synthetic reader/H/selector checks do not establish
productive execution of this route. Other R05 contexts, real host cycle closure,
post-selector expiry recovery, cold productive published execution, general L4,
required193, genuine actors and exact installed behavior remain unqualified.
The entire L1-L8/A1-A10 objective remains incomplete.

### Fresh and corrective cycle checkpoints

Fresh and corrective cycle creation each pass their own accepted R05 evaluation
to the same pinned call. The fresh cycle also supplies that evaluation to its
checkpoint so the hook can authenticate the corresponding completion. The
deterministic selector requests human review only for a
clean diagnostic with a sole objective disagreement. The existing v2 review
binds that exact diagnostic and objective pair. The R05 finalizer authenticates
current alignment and retains its separate effect authority. The call returns
after that confirmed completion. It asks once about the objective pair; the
finalizer's new receipt, report and physical event do not require a second
human opinion about the same evaluation. The cycle checkpoint's signed plan
retains the accepted alignment digest and the existing hook reauthenticates
the original source and physical completion under its own grant. Other signals and unconfirmed
alignment stop the checkpoint. Corrective rediagnosis and later corrective R05
checkpoints require separate routing and qualification.

Historical linked reviews retain their existing protocol. Within a single
renewal read, the authenticated completion reader supplies
the witnessed historical anchor and authenticated evaluation to current review
validation. The live gate and context are reobserved before authenticating the
new human source. After that authentication the completion reader checks the retained
journal, report, event, process CAS and expiry again. Standalone preparation
and validation of a review read their own historical anchor. Each gate or
effect boundary starts a fresh read.

The historical opinion reader binds the signed source and receipt to the
completion reader's authenticated evaluation. It does not reconstruct the old
question from the present gate. The current opinion or renewal still rebuilds
its review against the live gate and context and verifies current authority.
Consumption of an accepted v3 review explicitly observes intent on a clean
incremental reload. Its signed L1 snapshot can differ only when a missing cache
has become a clean incremental reload. The exact context, objective signal, L3
constraints, report, event, H freshness and separate operation grant still bind
the effect. Preparing or accepting the review itself requires its exact gate.

### Change request and checkpoint after confirmed primary closure drift

The primary cycle-closure recovery branch calls the pinned
`aidn-standard-drift-recovery` process. Its input is the accepted human
recovery decision operation. The existing findings writer confirms its
postimages and emits the scoped requirements-delta routing fact from that
decision. Only that route prepares `drift_change_request_record`, using the
accepted findings operation in the same call. The CR writer retains its
separate exact plan, live grant, canonical compare-and-swap and postimage checks.

The written CR remains pending. A direct new-cycle choice uses the accepted
findings to refresh the canonical cycle context and uses that receipt to
observe the exact external Git checkpoint. A dirty worktree waits for
reconciliation, and the observer performs no Git mutation.

After a confirmed checkpoint, a separate signed question binds the checkpoint,
revised objective, observed head and canonical cycle inventory. It requires a
fresh cycle identifier, type and title. The initializer consumes those fields
from the accepted no-effect receipt and the checkpoint from the same call.
Its independent exact plan, admission and live effect grant remain required.
Creation leaves R05 completion and cycle readiness false. The call exports no
completion facts. Rollback and further governed work remain separate paths.


## SOURCE61 reload cache effect fence candidate, 2026-11-05

The completion checkpoint passes its private authorization callback into reload.
Reload invokes it after state collection and cache comparison, immediately before
its synchronous cache write. Preview and ordinary CLI callers receive no new
capability or flag. A delayed snapshot/clock/authority component retains four
SOURCE60 counterexamples (cache creation and exact-prefix replacement after
revocation/expiry); the collector, checkpoint and cache writer are production.
Its nominal and JSON/explicit-write controls are separate from canonical storage
and actual actor qualification. The pre-correction nominal write succeeded but
lacked the expected second fence; it is not a nominal business failure.

The optional callback adds no public JSON contract, information concept, backend
fallback, implicit sync or historical conversion. Gate/event and post-checkpoint
metadata fences, TTL/context/process CAS and effect ownership remain required.
A refusal after earlier effects remains UNKNOWN/reconciliation with no positive
facts. Frozen-source outcomes must be recorded separately. This correction does
not establish the published objective routes, full closure, required193, general
L4, actual actors, installed behavior or the entire L1-L8/A1-A10 goal.


## SOURCE60 completion admission and closure candidate, 2026-11-05

The operation host now binds the completion reader to signed operation and
accepted evaluation/disposition readers, canonical report bytes and a fixed
physical event-log reader. Cycle-close admission consumes it independently in
read-only gating. The existing CLI cycle-close hook and the owned in-process
invocation share the production hook use case and checkpoint. No JSON supplies
this capability; preview emits no completion event. Other signals and STOP
remain blocking. The checkpoint entry and completion metadata writes recheck operation authority,
TTL and process CAS. SOURCE60 left the reload cache write unfenced after its
asynchronous collection; the SOURCE61 correction below closes that boundary. Effects already started
retain UNKNOWN and the owner on subsequent refusal.

This candidate requires the exact diagnostic/context/HEAD to remain current.
The scenario diagnoses after terminal transition/checkpoint; no general causal
bridge or expiry renewal is implemented. A new scenario-authored mixed fixture
requests actual host cycle-close and cold reconstruction after authenticated
fixture alignment. Its result must be recorded separately after frozen-source
execution. Published review/diagnosis routes, session boundaries, full193/current
contracts/Governance Admission, general L4, genuine actors and installed proof
remain due. The entire L1-L8/A1-A10 goal remains incomplete.


## Read-only objective completion evidence candidate, 2026-11-05

The internal completion reader distinguishes an accepted alignment opinion from
an accepted v3 finalization. Its trusted ports read the latest signed operation,
current evaluation/disposition, canonical report and original bounded physical
event line at the retained offset. It requires the accepted confirmed receipt,
exact report/subject/HEAD/context, current source authentication, five-minute
opinion freshness and process CAS. Unknown/incomplete effects and historical
finalizers supply no completion authority. Physical evidence readers are
synchronous; the remaining source authentication occurs before those byte
checks. This is an observation, not an atomic multi-store snapshot or a grant.

This candidate primitive has no closure-hook or published-model consumer yet.
It cannot open an admission, complete drift, emit a preview event, close a cycle
or allocate Native. The focused component uses synthetic operation/evaluation
capabilities and real temporary report/event bytes. Actual canonical adapters,
causal transitions at later checkpoints, both closure boundaries and productive
replay/SIM remain required before claiming a connected closure path.

## Objective effect fences after observation, 2026-11-05

The owned finalization hook reauthenticates the exact disposition after its last
asynchronous signal collection and immediately before the synchronous event
append. A replacement subject, revoked source or expired authority refuses
without appending. The finalizer reads current context before its last
authorization check, then checks the process CAS and plan age before report
effects. The injected hook capability follows the same ordering and checks age
again. No JSON field creates this capability. Partial effects still retain
UNKNOWN and their existing owner.

The focused fixture uses delayed observation and artifact doubles with the real
evaluator/finalizer/event writer. It is separate from canonical execution and
genuine actor qualification. Read-only closure admission and the published
review/diagnosis routes remain unconnected; this correction does not establish
cycle/session closure or complete L1-L8/A1-A10 acceptance.

## Authenticated objective disposition consumption candidate, 2026-11-05

An accepted v2 alignment opinion may be consumed by the owning host only from
its authenticated decision journal and receipted inbox. The consumer rechecks
the exact latest accepted evaluation, report, canonical context, question,
review subject, principal, source and receipt, plus live source verification
and the review's five-minute freshness bound. A request for diagnosis cannot
be consumed as alignment or allocate Native. Historical source verification
does not renew this bound. The disposition is a typed derived view of existing
decision/inbox evidence, not a new canonical artifact or signing authority.

Private finalization plan v3 retains this exact disposition and its original
gate constraints. Every effect fence reauthenticates it and the current process
CAS. Its owned in-process drift hook uses the same production gate evaluator
and event writer as the ordinary hook, with a capability supplied outside CLI
arguments. The evaluator independently reobserves the exact objectives and
sole objective signal after verification. L1 STOP, L3 and every other signal
remain blocking. The retained report and correlated completion event bind the
disposition hash. Normal finalization and historical v1/v2 plan readers retain
their paths; authored JSON cannot acquire the capability. Partial or uncertain
effects retain UNKNOWN and their owner, and retained dispatch never repeats them.

This is candidate source wiring pending exact-source execution qualification.
The published model's review/diagnosis routes and full R05/cycle/session journeys
remain due. It does not qualify real Human/Native, an installed client or the
entire L1-L8/A1-A10 objective; complete_standard_workflow remains false.

### Freshness of the accepted R05 event at cycle closure

The 45-minute cycle-closure gate measures the original authenticated physical
R05 completion event. A new alignment opinion has its own freshness bound and
leaves the event's age unchanged. Once that event expires, the linked v3
review offers `request_diagnosis` with the existing refusal, deferral and
cancellation choices. Fresh v3 reviews retain the original choices. The
accepted request takes the existing diagnosis route under current human and
Native admission. The signed old report, event and receipt remain evidence of
their original completion.

## Review of a suspect objective signal, 2026-11-05

The existing recovery decision port can prepare a separate v2 review when an
authenticated complete clean diagnostic disagrees with the sole non-age
`objective_delta` signal. It retains both canonical objectives, report, evaluation
identity/hash, context hash and fresh gate constraints. L1 STOP, L3, other signals,
incomplete coverage and confirmed drift cannot use this review. Confirmed-findings
recovery retains its v1 contracts.

The v2 question offers `confirm_alignment`, `request_diagnosis`, refused,
deferred and cancelled. Its v2 human source binds the review subject and exact
question and includes a rationale. Trusted source verification, freshness,
instance CAS, durable capture and explicit intent retain the existing fences.
Inbox v12 is separate; historical inboxes and sources are never converted.
This is a record of the governed process decision inbox, not authority created
from model JSON or a semantic conclusion supplied by the detector.

Acceptance records only the human opinion. It does not discharge the signal,
authorize findings, allocate Native or complete R05. The findings writer explicitly
refuses this review type and the existing finalizer still blocks. The published
model has refreshed implementation pins but routing is not connected to this
review yet. Durable disposition consumption, published-model routing, fresh
diagnosis where requested and full closure remain required. This candidate needs
exact-source qualification. Fixture actors and synthetic terminal preconditions
are not genuine actors or full STANDARD proof. L1-L8/A1-A10 remains incomplete.

## Exact STANDARD action through the console, 2026-11-05

The console preview retains the existing closed `standard-workflow-action.v1`
object in `action.request.input.preparedAction`. A CLI caller saves and resubmits
`action.request`; the browser retains that same request under its explicit consent.
Both submit the outer console digest. The ordinary entry receives the original
prepared object rather than regenerating an operation's timestamps during apply.
It checks the same closed schema, exact inner digest, current context, plan age,
authority and CAS as the action-file route. The two input forms are exclusive.
Legacy and custom-native configurations cannot consume this STANDARD action.

This reuses the existing action and operation authorities. It creates no new
information concept, signature authority, effect permission or implicit write.
Preview remains nonmutating. Component console/browser evidence is distinct from
published-model execution, genuine human/Native/provider and installed evidence.
The entire L1-L8/A1-A10 objective and complete STANDARD qualification remain open.

## Explicit cycle-work routing, 2026-11-05

The authenticated mode decision's private output v3 emits `cycle_work_requested`: COMMITTING requests
the cycle path; THINKING and EXPLORING start without that request. A separately
accepted SPIKE execution admission can set it to true using private output v3.
This fact describes intent, not a recorded plan, readiness, write permission or
retention. The existing mode-output v2 schema and readers remain unchanged.
The existing plan selector and subsequent admissions still verify
those conditions. V1/v2 admission readers and retained models remain unchanged.

The final cycle-work selector consumes this fact rather than waiting for
`cycle_plan_recorded` on an analysis path that never produces a plan. The
EXPLORING post-analysis selector consumes its actual `mode_work_spike_requested`
observation rather than awaiting an unrequested conversion. Missing routing facts
still wait in the common reducer. No model node or human admission is removed.
Synthetic budget planning follows these outputs and counts both analysis and
session-closure drift activities. This source change requires fresh qualification;
historical failures and `complete_standard_workflow=false` are preserved.

## Fresh authority observations, 2026-11-05

Project and persistence descriptions in a single synchronous host observation
derive from one complete fresh activation read. The combined reader obtains the
activation itself; callers cannot provide an activation claim. It retains all
installed-asset, path, authorization, backend, scope and implementation checks.
Separate calls and stage/dispatch/accept boundaries still observe authority anew.
The native journal preview similarly returns the executor observation against
which it just checked that journal, rather than immediately taking it twice.
No authority, product, journal, cursor or filesystem observation is cached across
calls. These changes add no effect, public payload or acceptance authority.

Offline source-envelope tests isolate a fresh 64-byte forgery, malformed
encoding/schema, expiry, subject, reference, kind and author. The ordinary CLI
fixture declares a new ten-minute source validity interval to cover its two
independent 180-second command bounds; expired original sources remain unchanged.
This fixture duration grants no Native budget or production authorization.

## Explicit ordinary STANDARD entry, 2026-11-05

The ordinary control selector recognizes the common IR's `event` occurrence,
requiring exactly one WAITING/event cursor. It does not classify human or
operation waits as external events. Selection prepares the existing authenticated
control request; it neither delivers a provider event nor accepts unsigned data.
Its focused reducer-cursor fixture is separate from full external-wait execution.

`workflow-run` and the console run operation select the packaged model through
the closed `standard-workflow-execution.v1` configuration. This selection is
separate from the default agentic engine. The host supplies catalog/model/skill,
activity-output and implementation pins; authored configuration cannot supply
an authority, actor factory, controller double, model override or raw facts.
Custom native-only configurations and explicit historical readers keep their
existing paths. The same mixed host owns operation/native dispatch and replay
uses the same reducer over the authenticated retained instance.

An invocation prepares one closed action. Applying its exact saved object needs
`--action-file --execute --expect-plan`; stage/dispatch/accept retain their live
CAS, freshness, original plan and journal checks. A first host-key action creates
only its durable MAC key, outside project/product/review/native writable roots.
The next preview initializes the instance using that actual key identity. No
preview creates a key, directory, cache, instance or Native allocation. No shared
synchronization or external publication is inferred. Partial failures retain the
existing journals and report uncertainty instead of allowing a blind retry.

For pinned call waits the ordinary entry uses the closed
`standard-workflow-call-action.v1` and `standard-workflow-call-result.v1`
envelopes. Other actions retain their original v1 contracts. CLI and console
carry the same action, binding the request, model/source, authority, current
instance prefix, occurrence, transition, event and predicted instance hash.
The mixed host reuses the process service for read-only preview and explicit
application. The service checks the original prefix, live authority and
authenticated journal witnesses, compares the predicted result before writing,
and uses the existing canonical CAS. The returned projection status retains
reconciliation when applicable. A call action starts no native allocation and
dispatches no business operation.

### Catalog coverage for embedded call targets

`standard-workflow-catalog.v3` covers every operation in the root and in the
validated embedded call library. A root binding row inherits the identity of
the catalog's pinned model. An embedded binding row supplies a closed
`model_ref` with `model_id`, `revision` and `model_sha256`. The loader requires
exactly one row per model identity and local operation node. It checks each row
against that model's operation pin, the fixed implementation registry, the
SPEC and the allowed skill-source bytes. Distinct models may reuse local node
IDs. The model and the catalog supply no target file, registry or adapter.

The explicit v1 and v2 readers retain their original schemas and root-row
semantics. They cannot attest embedded operations. The v3 activity rows still
cover the root's typed activity outputs. STANDARD rejects activities inside
call targets with `STANDARD_EMBEDDED_ACTIVITY_UNSUPPORTED` because its
activity-output mapping addresses local root node IDs. The v3 catalog also
rejects embedded event nodes with `STANDARD_EMBEDDED_EVENT_UNSUPPORTED`,
except for the pinned, single-wait STANDARD review-capture component described
below.
The ordinary STANDARD control entry and its specialized PR capture resolve
root nodes. Root event handling and the common process model keep their
existing behavior.

To change an embedded operation pin, update the authored target's own
`operation_pins` and revision, recompute its digest, and update the embedded
entry and every referencing call to the new identity. If another target
contains a changed reference, update that target and its dependants in turn.
The explicit composed author emits the qualified binding rows and advances
the parent model and catalog revision and digest. The component binding
refresh rejects a stale embedded implementation with
`STANDARD_EMBEDDED_PIN_REAUTHOR_REQUIRED`. Loading and historical source
validation leave the retained models, references and descriptors intact.

The authored composed STANDARD revision 186 uses catalog v3 and shares
`aidn-standard-final-verification@1` between the main and correction cycles.
The following paths are relative to each cycle's own call-site occurrence
`C`. The binding and SPEC columns apply to both cycles.

| Previous root node | Binding | SPEC | Target node and occurrence | Authority and effect |
| --- | --- | --- | --- | --- |
| `final_validation`, `correction_final_validation` (`C/0`) | `cycle_validation_evaluate` | `SPEC-R04`, `SPEC-R07` | `final_validation` at `C/call/0` | Read-only evaluation using the accepted `validate` and `task_advance` IDs from the caller's iteration |
| `verification_enter`, `correction_verification_enter` (`C/1`) | `cycle_verification_enter` | `SPEC-R04`, `SPEC-R07` | `verification_enter` at `C/call/1` | Mutating entry to VERIFYING using the accepted evaluation ID from this call, with its existing admission |

The parent graph has no data reference to the four former operation nodes.
Its branches and loops consume none of the evaluation and verification
facts. The child receipts keep those facts in the call scope and the return
is empty. The audit still uses `readCycleVerificationExecution` and
`acceptedOperation` to authenticate verification, evaluation, validation,
progress and work journals against the current cycle context. It consumes
the existing audit input. The author derives target pins from the registry
and uses the previous embedded revision as the baseline for a content
change. Both calls and catalog rows receive the new identity together.

`AIDN_STANDARD_HOST_HOME` belongs to the embedding environment. Its existing
physical directory must be explicitly protected in the native configuration.
The versioned principals registry pins independent Ed25519 public keys and
allowed source kinds. Signed inbox envelopes bind exact source reference,
question/control request, authority, payload and bounded issuance/expiry. New
delivery and receipt acceptance require freshness; an already accepted event
keeps its original dates and remains historically verifiable after expiry.
Reserved/unaccepted claims do not get that historical exception. Journal MACs
do not authenticate people or providers. Offline fixture signers remain fixture
principals even when using the production signature adapter.

Top-level source skills can join this instance when the operator selects its
configuration. Native activities and leaf completion hooks never recursively
invoke the ordinary entry. This wiring requires separate exact-source proof of
productive cold resume, same-reducer replay/SIM, backends, current gates, genuine
actors and installed package resolution. It does not complete L1-L8/A1-A10.

## SPIKE postimages in session checkpoints, 2026-11-05

The preclose and final session checkpoints now share their finite accepted-writer
inventory. It includes `spike_cycle_initialize`, whose authenticated output carries
the actual inner initializer CAS postimages. The host still verifies the retained
journal signature and preview, the accepted receipt, deterministic executor,
instance/scope, confirmed effect and session-owned paths. Later accepted writers
replace earlier hashes only for the paths they actually wrote. Current canonical
bytes, metadata, projections and Git effects remain independently checked by the
existing checkpoint ports. Conversion finalization alone is not a canonical writer.

This reuses the existing operation evidence and local owner; it adds no persistence
authority, public command, export, fallback or implicit retention. The short wrapper
suite combines real initializer postimages with synthetic signed writer records.
It cannot qualify the mixed session-close journey, genuine actors or installation.
Exact-source full-path evidence and the remaining L1-L8/A1-A10 work remain due.

## SOURCE47 SPIKE wrapper correction, 2026-11-04

Nested wrapper inputs omit root-only schema declarations while retaining their
input constraints. EXPLORING preflight now invokes the existing canonical
context-refresh port before analysis; its repair and freshness observations
come from the real projector and artifact CAS. Unknown values remain unknown.
EXPLORING then uses the existing session Git checkpoint to reconcile only the
verified session/current/digest projections before cycle-creation admission. It
requires matching canonical and prepared modes and grants no product write.
The final conversion hook validates the existing canonical SPIKE, its R2
continuity and branch/session ownership using the private completion selector;
it does not select continuity for another cycle. The host still authenticates
the accepted decision and checks exact postimages, metadata and authorization.
Exact-source qualification is required. Experiments and the entire L1-L8/A1-A10
remain unfinished; ordinary entry and complete_standard_workflow are unchanged.


## SOURCE46 SPIKE planning continuation, 2026-11-04

The published model now selects a read-only planning activity for the human's
chosen EXPLORING or COMMITTING mode after confirmed SPIKE conversion. It reuses
the existing authenticated cycle-plan proposal, evaluation and canonical record
ports. The planning admission checks the accepted conversion, exact canonical
postimages including metadata, current activation and actual branch audit for
COMMITTING. Planning grants no product effect, retention or renewed Native budget.
The separate execution boundary stays blocked with
`STANDARD_SPIKE_EXPERIMENT_EXECUTION_REQUIRED` after an accepted canonical plan.
Effectful experiments, retained/nonretained outcomes and their closure remain
unfinished. An EXPLORING selection never silently becomes COMMITTING.

The short wrapper-precondition suite uses signed synthetic accepted sources and
real application ports; it is not a published-model or genuine-human proof.
The mixed selector has its own exact frozen source and must retain its result
independently. Neither suite establishes A2 or complete STANDARD integration.


The 135 operation occurrences also exceed catalog v1's 128-entry bound.
Explicit standard-workflow-catalog.v2 allows 256; v1 keeps its original bound.
The first frozen SOURCE44 candidate failed catalog validation before dispatch;
that failure is retained separately from any corrected-source qualification.

## Explicit SPIKE conversion source, 2026-11-04

SPIKE conversion reuses the existing operation journal, decision inbox and
canonical artifact CAS. The new human source is explicit inbox v11; previous
versions are not converted. Its selected cycle fields, chosen session mode and
branch action are bound to the exact analysis, inventory, continuity, session
and current-state subject. A Native retention request supplies information only.
Cycle plan v3 distinguishes recommendation from explicit branch creation and
preserves v2 behavior. COMMITTING still uses the actual branch/cycle audit.
The final strict EXPLORING convert-to-spike hook and required DB-backed sync
must succeed separately before conversion completion. Product effects,
retention, promotion and renewed Native authority remain unestablished.
The subsequent experiment admission is blocked pending implementation; source
wiring is not composed execution, historical-reader or full A2 qualification.

## Mode closure and versioned data capacity, 2026-11-04

New STANDARD revisions route completed THINKING and nonretained EXPLORING
analysis into existing session-close admission, R05 diagnostic/finalization,
authenticated human closure, canonical report, Git checkpoint and final hook.
The analysis receipt supplies no closure permission or success. Negative human
choices retain their distinct outcomes. Native diagnostics use the actual mode.
Drift context v2 and finalize-plan v2 bind that canonical mode; legacy v1 plans
retain their COMMITTING interpretation and are never rewritten.

The previous graph used 127 of 128 data-binding entries; these two closure
branches require 141. Private process-data-bindings.v3 permits at most 256
entries, matching the unchanged 256-node model bound. It preserves v2 expression,
resolution, scope and authority semantics, including resolved-input.v2. V1/v2
readers and their 128-entry bounds remain unchanged. The common reducer remains
the only execution/replay/simulation engine. No Native deadline, response quota,
turn cap or 300000-ms effect-plan freshness limit is increased.

This is source wiring pending exact-source execution qualification. SPIKE,
effectful experiments, general UNKNOWN/resource recovery, ordinary entry and
the complete L1-L8/A1-A10 plan remain open. There is no installed/native claim.


## Authored operation waits and bounded retries

An operation node can pin `operation-reliability.v1` with an explicit
`max_retries` or `wait_timeout_ms`. The trusted provider declares its capabilities
for the resolved binding. The initial STANDARD declarations cover `context_reload`
and `session_entry_admit`, both deterministic read-only observations. The
editor offers the settings advertised for that exact installed binding.

Count canonical operation intents per occurrence. A successor requires a
previously accepted blocked or deferred no-effect receipt, a fresh preview and
the usual explicit stage, current permission and CAS. A configured deadline
uses the signed preparation time of the first staged intent for the occurrence.
A restart or a new preview retains that origin. At expiry the host refuses to
begin or dispatch work and leaves the journal available for inspection. A
previously completed result can still be accepted. An unknown effect remains
in the original reconciliation path. Models omitting these settings retain
their historical behavior.

## Status

New model revisions retain a mode report observation before routing its outcome.
The observation completes receipt of evidence only: its nested v1 evaluation
keeps `blocked/no_effect` and empty positive facts for waiting or retention.
The IR then waits at a separate human continuation operation. A private v10
inbox authenticates a new source event bound to the exact question, original
report producer, current canonical context/product and Git HEAD. Refusal,
deferral and cancellation keep their distinct outcomes. An accepted
`continue_analysis` choice requests another read-only analysis occurrence in
the same bounded loop; it neither completes analysis nor grants retention,
product effects or a renewed Native authorization. The new activity context
binds the accepted decision and carries its bounded authenticated rationale,
source evidence and previous report as information, without new permissions. Historical result contexts exclude later choices.
Existing Native epoch admissions still require a genuinely fresh authorization
and authenticated resource closure after expiry; a decision alone cannot renew
a grant. Original reports, decisions, allocations and reducer events survive.

These are source changes pending qualification. SPIKE conversion, retained
experiments, real mode session closure, general business UNKNOWN reconciliation
and genuine Native/Human/Provider/OS or installed qualification remain open.
Historical model/instance and inbox v1-v9 readers are retained without conversion.
No new persistence authority, shared table or public CLI command is introduced.

The correction continuation now has source wiring for a fresh start occurrence,
optional promotion, new session R05 and human closure, final hook, delivery and
branch integration. Each consumes the new cycle's operations. This wiring is
not composed execution evidence and does not establish causal PR redelivery.

New session closure bodies use private `standard-session-closure-record.v2`
and `standard-session-closure-completion.v2`. The report pins its current human
subject, HEAD and ordered historical record/completion block hashes. Completion
pins that exact report and decision. Each archived v2 report also checks its
own earlier prefix. Explicit reopen keeps the old bodies verbatim under their
historical headings; legacy report/completion pairs remain readable and are
never converted. A current pending record still prevents another report.

Integration can now observe terminal sibling cycles only with their own accepted
closure and latest authenticated status postimage. Their documents enter the
fresh human subject; they never replace the selected DONE cycle's closure or
authorize its integration. The existing 16-document subject bound is preserved.

L1 contract foundation implemented under the
[standard workflow plan](../PLAN_STANDARD_WORKFLOW_PROCESS_IR_2026-11-01.md).
Versioned operation contracts, reducer events and trusted service ports are
implemented and verified offline. L2 now has partial local business adapters for
reload, admission, session initialization, authenticated mode capture/application
and start-session hook finalization, described below. The standard model,
the remaining business adapters,
provider-specific inbox adapters, general owned-host resume and installed/native
qualification remain outstanding. This decision does not claim those deliveries.

## Decision

Retain the common deterministic reducer and preserve the closed v1 model and
instance readers. Add `agentic-process-model.v2` and `agentic-process-instance.v2`
with profile `structured-agentic-process.v2`. No v1 instance is converted, relabeled
or read through the v2 schema. BPMN compiler-profile versioning is independent.

An agentic `activity` retains its existing role, policy, resource-assignment and
authenticated-result protocol. A v2 `operation` instead has a `binding_ref`.
It represents a host operation without a fabricated role, session or agent.
Operation-only models may declare empty role and native-policy arrays.

The v2 structured model accepts at most 256 nodes so the ordinary correction
work and cycle closure can retain their own causal occurrences in the same IR.
The v1 limit remains 128. Both limits stay enforced by schema and semantic
validation; the next node is refused. Existing per-node fanout, nesting,
occurrence, event, operation authority and effect limits remain in force.

The versioned binding declares a fixed host identity, implementation hash,
executor kind (`deterministic`, `human`, `external`), effect class, optional skill
identity, input/output contract IDs, applicable modes and SPEC rule references.
The host registry, not authored JSON, resolves that identity to code. Neither a
binding nor a permission/hash field is an authorization by itself.
The v2 model's closed `operation_pins` map covers every referenced binding and
pins its exact hash before an instance starts. A changed registry implementation
cannot silently replace an operation for an existing instance.

The operation protocol has two retained events:

1. `operation_intent`: operation identity, exact binding/input/precondition and
   authorization hashes, authority, scope, occurrence, model hash and exact prior
   instance hash/revision. Replay recomputes that prior-state binding.
2. `operation_result`: immutable receipt tied to that intent and issuer, output
   hash, evidence references, explicit outcome/effect status and permitted facts.

The service only observes and authenticates data through a host-composed
`operationAuthority`; it executes no business effect. `prepare`/`verifyIntent`
must authenticate the binding and admission before recording intent.
`readReceipt`/`verifyReceipt` fetch and authenticate the actual protected receipt;
the caller supplies its identifier, never a self-authenticated receipt body.
Both observation chains are bounded, abortable and subject to the existing
authority/CAS/explicit-write/preview-hash checks. The real adapters and their
postconditions are L2 work; authority doubles are not business execution proof.

## Control and effect semantics

An internal explicit `reprepareExpiredOperation` path handles one deterministic
predecessor class: an authenticated and accepted
`blocked/no_effect/STANDARD_PLAN_EXPIRED` receipt whose prepared plan has expired.
It rereads the current authority and prepares the same input and occurrence;
changed subject, pending ownership, unaccepted refusal and uncertain or confirmed
effects cannot enter this path. Preparation grants no effect and writes nothing.
The existing explicit stage obtains a fresh grant and records a new operation
identity bound to the accepted predecessor history. Original plans, grants,
refusals and events remain immutable; no new schema, information authority,
TTL extension, native budget or historical-instance conversion is introduced.
The mixed host exposes the same method and leaves an expired refusal waiting
for explicit preparation. The positive component proof uses real session ports
and stores with fixture authorization and an injected clock; general expired
business-operation and mixed-host continuation remain to be qualified.

For PR findings that require physical correction, the continuation route is to
reopen the same canonical session owner while preserving its prior closure
report and completion evidence. It must then create a new admitted correction
cycle, freeze its plan and enter IMPLEMENTING on that cycle's branch before
any product edit. Reopening alone grants no native product admission and does
not complete pr-orchestrate, validation, provider replies/resolutions or merge.
The existing specific native write policy remains unchanged.

The published correction prefix now asks a separate human operation after its
accepted checkpoint. Its closed review binds that checkpoint's plan/output,
original triage, exact canonical postimages, product/provider subject and current
HEAD/base. The host freshly verifies the accepted checkpoint and provider before
and after authenticating the answer. A distinct signed inbox v7 retains the
human source; v1-v6 remain readable without conversion. Missing consent waits;
refusal, deferral and cancellation retain their own outcomes. The sole positive
fact requests an ordinary correction cycle. It does not admit that cycle,
authorize product writes, accept findings or authorize merge. DB-only validates
an accepted no-effect checkpoint directly and never fabricates a Git witness.

The initial internal component prepares three exact canonical postimages under
the existing local effect owner and metadata-preserving CAS/projection ports.
Its source factory reauthenticates accepted triage/selection/receive/update
records, reexecutes triage before preparing, and checks unchanged product,
current event, complete fresh provider bodies and local/remote heads. Over the
owned canonical transition it keeps immutable source authentication separate
from exact admitted document pre/postimages, and retains a causal observation.
Changed remote content, product, source or head/base refuses continuation;
partial writes retain unknown state and ownership. If finalization observes a
changed owner after a CAS attempt, the reopening reports UNKNOWN with the
confirmed postimage prefix and leaves ownership for reconciliation. This bridge covers only
these canonical writes. It is not permission to reuse triage after a provider
mutation, product correction or a new HEAD.

The candidate operation host, private contracts dispatcher, direct implementation
pins and partial shipped IR now select this reopening and its following finite
metadata checkpoint. The checkpoint derives its paths from the authenticated
accepted reopening plan/output and canonical postimages. It uses the existing
Git objects/ref/index port without widening the ordinary session checkpoint.
Only an exact local commit with the original parent, approved paths and blobs,
unchanged canonical metadata and a clean worktree can bridge that local metadata
HEAD. This proof surrounds a fresh observation of the original provider HEAD,
complete content, event and product. The provider-only observation grants no
local continuation authority by itself. It cannot carry triage across a product
correction or changed provider HEAD, accept checks, push or authorize merge.

The component suites test separate capability boundaries; registry/IR checks
and a generic signed-host regression do not prove their complete authenticated
execution. Lost acknowledgement refuses a second commit; result reconciliation
is still required. An unknown effect or unrelated commit retains ownership and
blocks retry. The composition, admitted cycle continuation, repeated closure/
delivery lineage, genuine producer/provider qualification and complete correction
lifecycle remain to be implemented and verified before ordinary use.

The internal mixed composition exposes the same explicit-write checkpoint
reconciliation capability as its fixed operation host. It introduces no new
recovery authority, automatic retry, native allocation or ordinary entrypoint.
An offline composed fixture can interrupt the actual receipt rename after a
confirmed Git effect, then exercise that capability in a new Node process.
Adding the experiment or passing its preparation checks does not establish its
positive execution; its producer identities and transports remain fixtures.

The composed offline fixture preflights its versioned deterministic scenario
through this same model and reducer before fixture creation and initial
authorization. Its response allowance counts selected native occurrences,
including task loops and optional promotion, across the cold prefix and
continuation. Synthetic planning is not an authorization or an execution proof.
This fixture check changes neither production limits nor an existing trial's
original cumulative ceiling, deadline or signed consumption journal.

After an intent, the occurrence waits for its receipt. A completed receipt may
project trusted boolean routing facts, including waking parallel routing waits.
Blocked and deferred outcomes retain a wait and declare `no_effect`; further
work requires a fresh, explicit intent with a new operation ID. They never
implicitly retry or complete. Failed/rejected outcomes fail the process;
cancellation cancels it.

An unknown effect is `reconciliation_required`. It cannot receive a fresh
dispatch intent. A subsequent authenticated reconciliation receipt for the same
intent may establish the actual outcome; every earlier receipt stays in the
journal. Operation and receipt identities cannot be reused across occurrences.
The protocol does not promise exactly-once effects in an external system.

The fixed operation host retains the first receipt/output/event identifiers and
uses distinct indexes for later reconciliation results within the existing
32-result journal bound. Receipt lookup authenticates the exact selected
historical result; it is not restricted to the last result. Appending a result
preserves the original preview, intent, grant, dispatch owner and earlier results
through canonical CAS. Duplicate receipt identities are rejected before storage.
The checkpoint observer may examine an already-receipted unknown only under its
existing exact-commit, current-authorization and absent-local-owner requirements.
This adds no recovery authority, owner takeover, TTL extension or historical
instance conversion. Signed fixture boundary checks and direct component
observation do not establish composed host recovery after a real unknown result;
retained-owner, expired-authority and positive DB-only recovery remain open.

V2 exposes aggregate WAITING when no leaf is ready or executing and retained waits
remain. The v1 cursor semantics remain unchanged. The service rejects raw v2
facts/messages through its generic control method: human/external authority
cannot be replaced by a caller's `approved: true`. Explicit cancellation remains
available. The authenticated control envelope is `process-control-event.v1`,
accepted only through a host-composed `controlAuthority.read/verify` port. Its
issuer, principal hash, source event identity, scope, instance/revision, occurrence
and correlation are retained; source events cannot be reused across waits.
Caller bodies never authenticate themselves. Real source adapters and the
durable inbox are L2/L4 work.

Pure replay/simulation validate event structure and bindings and perform no
effects. A synthetic receipt is reference evidence, never authentication of a
real person, external service or operation. Real verification belongs to the
trusted host port, including current mode, grants, source and postconditions.

## Compatibility and qualification boundary

The native-only owned composition accepts v1/v2 activity graphs and explicitly
refuses operation nodes before allocating native resources. V2 also refuses raw
control-scenario facts/events before allocation; human/external control requires
its authenticated service ports. It must not send an operation node to a model
or assume a previous native allocation can be resumed from ephemeral maps.
L2–L5 still need the mixed execution host and ordinary standard entrypoints.

Operation intents and receipts are events of the existing governed process
instance, retained under its artifact CAS, scope, fence and projection rules.
This slice adds no shared table or independent durable registry. The binding is
versioned host configuration; a future persistent registry/inbox requires its
own explicit governance coverage before implementation.

Offline fixtures cover schema closure, historical rejection of extensions,
non-success outcomes, unknown-effect reconciliation, parallel routing, exact
replay/simulation, authority forgery/timeouts, current-authority changes,
canonical receipt races and durable waits on real SQLite/files storage.
Native and installed standard-workflow qualification remain NOT_RUN.

## L2 bootstrap component

`standard-workflow-operations.mjs` composes real application admissions/reload and
Git/artifact effects. `session_initialize` is a component of start-session,
not a claim that its mode choice, checkpoint and hook completed. It accepts only
UNKNOWN bootstrap mode. A closed, versioned plan binds root/activation, backend,
Git branch/HEAD, input, template, predecessor and artifact pre/postimages;
explicit write and the exact plan hash are required. Admissions and authority
are checked again before Git or artifact effects. Project checkout hooks are
disabled for this host's Git calls; requests cannot select code or shell commands.
The implementation digest pins the listed direct modules/schemas, not a complete
transitive package or native-host qualification.

Business artifact authority remains the configured files/runtime store. Canonical
CAS and required projection are existing ports. Creation writes a new conformant
session; it never converts historical sessions or changes their readers. Session
initialization spans Git and two artifacts and is not an atomic transaction.
The rendered objective collapses whitespace so the existing Markdown normalizer
cannot reinterpret objective data as another metadata field. Its original input
and exact rendered postimage remain in the reviewable plan.

`process_local_effect_owner` therefore governs a private worktree-local collision
guard with a closed schema, owner token, PID, physical scope hash, exact plan hash
and acquisition time. Exclusive creation serializes cooperative ports. A confirmed
result or proven before-effect refusal releases it; uncertainty/process death
retains it. PID and elapsed time never authorize takeover. This is not distributed
ownership, permission, authenticated result evidence or an effect journal. L4 must
provide durable dispatch/reconciliation and ownership before ordinary entrypoints
can execute the full mixed standard workflow. No automatic lock repair is supplied.

The initial bootstrap-port suite uses real local ports and deliberately partial
SQLite effects; by itself it issues no reducer receipt. The additional host
suite below supplies that consumer. Neither suite consumes a shipped full
standard model. Native, shared concurrency and archive qualification remain open.

## Durable operation host foundation

The additional `standard-workflow-operation-host.mjs` now composes those three
fixed business adapters with `createAgenticProcessService`. Routing remains in
the common reducer. No authored JSON selects a module, shell, signing key or
authorization adapter. A trusted outer host must supply `readSigningKey` and
`authorize` capabilities. The latter binds an explicit effect grant and principal
to the exact signed preview; the native/operator adapter is not yet supplied.

`standard-operation-preview.v1` pins the canonical instance revision, occurrence,
binding, input, business plan and artifact snapshot. Preview has no writes.
Explicit staging requires its exact hash and a fresh grant. Before dispatch,
`process-operation-journal.v1` persists the intent and then claims its dispatch
owner through the existing canonical artifact CAS. Execution calls the real
business port. The host retains the output and authenticated receipt before
the common service accepts its result event. Bulk business output stays outside
reducer events; their receipt binds its hash and retained evidence reference.
`aidn:operation-output/<operation-id>/<index>` resolves through the authenticated
host to `journal.results[index].output`; its SHA identifies the exact retained
business payload.

The `process_operation_journal` concept owns these records, their projections,
retention and metadata. HMAC authentication uses a 32-byte key obtained only via
the trusted capability; no key bytes are retained in product state. The host
scope additionally pins storage mode and key identity. It does not silently
adopt instances created through a different host scope. Historical generic
readers remain unchanged. Direct implementation pins cover this host, journal
adapter, signing code and schemas as well as the business adapters.

On reopening, the host authenticates every earlier operation intent/result
against its journal. A structurally valid, self-hashed instance or journal is
insufficient. Initial routing facts and human/native result histories cannot
be injected through this deterministic host. A receipted result can be accepted
in a new Node process without dispatching again. A claimed operation with no
receipt remains `reconciliation_required`; PID and age cannot permit replay.
Unknown business effects retain their unknown receipt and stop fresh dispatch.
Bulk index producers protect operation journals alongside process instances and
definitions: a stale visible projection cannot reset a canonical dispatch phase.
Both the common predicate and SQLite/PostgreSQL selection queries are covered by
the actual producer fixtures. SQLite preserves omitted records; PostgreSQL full
replacement refuses their omission. This is ordinary import protection, not a
claim of protection against arbitrary trusted-storage rollback.

This is an internal deterministic-operation host, not the delivered full standard
workflow or general mixed/native resume. Provider inbox, general mixed history
authentication, ambiguous-owner cessation/reconciliation, protected native key
provisioning, trusted operator grants, distributed fencing and native budgets
remain L2–L5 work. HMAC does not prove storage anti-rollback, OS isolation, human
identity or process-tree death. The stopped-dispatch fixture is an authored
stopped state, not an observed OS kill. Live PostgreSQL, native Codex and exact
installed-archive qualification remain NOT_RUN.

## Human mode decision and startup hook component

Three additional fixed bindings extend the internal host. `mode_decision` is a
read-only human operation. Dispatch persists its intent and returns a closed
`standard-mode-question.v1`, without polling a source or allocating a model.
Only an explicit source reference invokes the trusted `humanSource.read/verify`
capabilities. The source must authenticate the exact operation question and
subject. Raw authored JSON, a self-hash or a model response cannot supply this
authentication. A missing source keeps the same waiting state and journal.

`process_decision_inbox` retains a signed `process-decision-inbox.v1` under the
existing canonical artifact CAS. The immutable source includes its authority,
event identity, subject, question hash and choice. Authority/kind/event identity
is deduplicated across operations. Its acknowledgement progresses from reserved
to receipted; ordinary index producers cannot overwrite it from stale visible
data. `aidn:decision-source/<inbox-id>` resolves to that immutable source through
`readDecisionSource`; its hash does not describe the mutable acknowledgement
envelope. A restart may finish this read-only capture from a dispatch claim:
this repeats no business effect and grants no takeover of deterministic effects.

Refusal becomes rejected/FAILED; deferral remains WAITING and requires a fresh
explicit intent/question and a new authenticated source; cancellation becomes
CANCELLED. No answer produces no receipt. Only a completed, canonically accepted
mode decision from the same instance supplies `session_mode_apply`. Caller mode
JSON is rejected. That deterministic mutating port separately requires a current
effect grant, exact plan and fresh admissions; it updates session and current
state under the existing local effect owner. It observes an explicitly declared
UNKNOWN field without changing historical readers that normalize UNKNOWN to null.

`session_start_finalize` executes the actual fixed `runSkillHookUseCase` route
and `start-session-hook.mjs`, including checkpoint and the required constraint
pipeline. Its versioned effect plan binds the selected mode, canonical session,
current state, scope and expected effects. Completion requires successful
admission, an actually executed hook, checkpoint/gate/reload/sync postconditions
and required constraint artifacts. Exit zero alone is insufficient. Unknown
post-effect status retains the owner and requires reconciliation. Bulky hook
results and physical proof paths remain in authenticated operation output; the
reducer receipt references that document through its bounded logical URI.

The mode suite uses real disposable business ports and files/SQLite stores, with
a fixture human authority and effect grant. It covers capture, non-success
choices, restart acceptance in a new Node process and exact reducer simulation.
It does not deliver a protected native human channel, GitHub events, general
cessation/reconciliation, full skill planning, cycle/carryover orchestration or
the shipped standard IR. No ordinary entrypoint selects this partial fixture as
the full workflow. Native Codex, live PostgreSQL and exact archive qualification
remain separate acceptance work.

## First distributed standard-process component

`package/catalogs/process-models/aidn-standard-startup.v1.json` is now the authored
IR of the fresh-session startup component. Its catalog pins the canonical model
hash, exact operation bindings, package SPEC and skill-source bytes. This is a
new package asset, independent of the historical shadow definition. It does not
claim complete standard-workflow coverage or replace the ordinary default entry.

The fixed `standard-workflow-startup-composition.mjs` loader verifies those
authorities and composes the existing operation host. It does not regenerate a
graph, accept a caller module path or repair pins. A closed source descriptor
enters host scope and signed operation snapshots, retaining catalog and authority
provenance alongside the embedded instance model. Generic hosts without this
descriptor cannot adopt the component instance. This provenance is metadata, not
human authentication or effect permission; actual admissions and trusted grants
remain required. Direct implementation pins include the catalog validator and
its schemas, while full transitive/archive identity remains separate evidence.

`standard_workflow_model` governs the package catalog, source revisions and
retained descriptors. Source-authoring refresh is explicit: it may replace only
changed implementation hashes, creates a new model/catalog revision, and preserves
the authored graph. Changed SPEC, skill bytes, contracts or declared effect classes
require a reviewed source update first. Historical instances/readers are not
converted. A partial source write fails loading instead of triggering a fallback.

Real-port startup fixtures now consume this published JSON and the common cursor.
They supply initial parameters and authenticated fixture source/grant capabilities.
The published IR declares each operation input, including the accepted mode
decision identity; the driver supplies neither per-operation input nor a second
startup sequence. Isolated human protocol tests still
use their own fixture model. The component's declared remaining paths include
session/cycle resume, cycle/DoR, work, drift/incidents, validation, closure,
promotion, PR, post-merge synchronization and general mixed resume.

Source fixture execution, package inclusion and working-directory independence
remain distinct from native identity, live PostgreSQL and execution from the
exact installed archive. Full L2–L8 acceptance remains open.


### Cycle scaffold and Git hygiene boundary

The separate cycle scaffold component uses the common authenticated operation
host and reducer, not a second cycle orchestrator. Actual creation/admission,
canonical CAS, branch ownership audit and runtime projection are bound to SPEC
and fixed skill/code identities. Creation stays OPEN/NOT_READY with an empty
native write scope. R3, human cycle choice, DoR and completion of the full
cycle-create skill remain open; the checkpoint extension is specified below.

The published cycle component also declares its input mappings. Initial cycle
parameters carry session identity and requested cycle identity/type/title/goal.
The completed first context-refresh input anchors the requested session. The
successful admission journal supplies continuity rule and base branch to
initialization. A changed active session must refuse instead of silently moving
the request to another session. Audit and final context refresh consume
the accepted initializer input. The initializer still reruns its business
admissions and compares continuity immediately before effects; a previous
admission receipt is data, not an effect grant or a freshness exemption.

Startup revision 24 and cycle revision 22 explicitly opt into these mappings.
Their fixed loaders keep using the common operation host and reducer. New
instances require the declared parameters at initialization and reject explicit
operation-input overrides. Earlier embedded models remain readable under their
own retained version/source; loading a new package asset does not rewrite them.
This does not provide full-cycle selection, R3, the complete standard model or
ordinary CLI/console entry integration.

A controlled db-only experiment admitted cycle creation before the local owner
was acquired, blocked on `?? .aidn/runtime/standard-workflow/effects.lock` while
owned, then admitted it again after release. Keep the real Git-clean gate. Extend
the existing owned installation ignore asset only for reserved local runtime and
authenticated control storage. Do not ignore business artifacts, redefine their
authority, remove tracked entries automatically or weaken admission. Canonical
local DB/control records remain durable and require the existing retention and
backup procedures despite their Git exclusion.

A separate exploratory execution of the actual cycle-create hook completed its
checkpoint but returned gate `warn`, `L2_SIGNAL_TRIGGERED`, action
`run_conditional_drift_check` (R05/time since last drift check). Outer hook success
is insufficient evidence of full skill completion. The scaffold graph deliberately
ends before that skill completion. The full model must route conditional drift
and durable waits before continuing; it must retain the checkpoint receipt and
must not rerun already executed effects to make the warning disappear. This hook
probe is diagnostic evidence, not full native or installed-workflow acceptance.


### Durable control delivery through the operation host

The existing common service/reducer control protocol is now composed with the
standard operation host. It has an optional trusted `controlSource` read/verify
capability; no JSON model can install a verifier. A versioned request binds the
waiting instance/revision/model, occurrence, correlation, allowed event keys,
branch/head and business-context hash. A typed source binds that request and
provider/principal/event identity, payload hash and evidence. Source absence
returns WAITING without polling, model allocation or a canonical write.

The signed `process_control_inbox` uses existing project artifact CAS under
`workflows/control-inbox/`. It reserves a globally deduplicated source identity
before delivery to the reducer, then acknowledges the exact resulting instance
hash. Both operations and control history authenticate after reopening. A crash
after canonical event delivery but before acknowledgement can acknowledge the
retained event without contacting the provider or replaying effects. The delivery
checkpoint is derived with the common reducer and stays unchanged by later work.
Required derived projections can be repaired by an explicit retained delivery;
canonical acceptance never comes from a stale visible copy.

This is local/canonical control storage, not a new shared-coordination table or
business authority. Bulk SQLite/PostgreSQL producers protect it as they protect
other process records. The install ignore asset excludes its generated private
files without changing their retention or canonical authority. The v1 readers
and closed mode-decision inbox remain separate.

Fresh delivery rechecks source verification and the bound business/Git context.
Past accepted history relies on its authenticated retained capture, not a new
favorable answer from the provider. A source event cannot authorize a second
request. Receipt authentication does not turn an event into business approval;
the IR and actual downstream ports must still enforce refusal, deferral,
cancellation, review/head and admission semantics. The provider-specific GitHub
adapter, real human channel, full standard model and native mixed resume remain
unqualified. Raw facts/messages/native result history remain rejected by this
operation/control host until their own durable authority is composed.


### Retained native host state before resume admission

The native activity host now exports `native-host-state.v1` only after checking
its canonical assignment events against its own issued native observations and
its result events against its own retained result receipts. Referenced protected
result files are reverified. The bounded evidence snapshot retains the exact
instance, executor/agent/lineage/session identities, contributions, binding/skill
identities, observed result references, parent-close outcome and native usage.
No developer instructions, worker command arguments or reasoning are copied.

The production composition retains this evidence through its existing protected,
quota-checked allocation writer after closing clients. `native_checkpoint` in
the worker result identifies its immutable bytes. Observed response identities
are hashed, counted and tied to the authorization hash. A failed/interrupted turn
retains its possible contributor even without an accepted result; missing usage
stays unknown. A rejection stays terminal. Capture/storage failure preserves an
earlier failure and cannot authorize favorable retry.

This evidence is subsumed under `agentic_process_instance`, not a new canonical
workflow state or shared coordination table. The snapshot's parent_closed flag
is not the supervisor's process-tree proof. The retained envelope explicitly says
resume authority is not established by the snapshot alone. An authenticated
allocation journal must bind this evidence to actual owned closure, fences,
cumulative budgets and an explicit next-allocation grant. The consumer below
provides native-only continuation; default start still cannot resume history.

### Authenticated owned-allocation reservation

`createJournaledNativeAllocation` is an internal opt-in composition of the actual
owned supervisor and canonical artifact store. A trusted parent supplies the
32-byte signing capability; authored configuration and model processes never
receive it. The parent's observer reserves a generation with artifact CAS before worker
launch. Reservation, closure observations and bounded references are governed by
`native_allocation_journal`, using the existing artifact backend and projection
rules. There is no additional shared coordination table.

The signed generation binds scope/model/instance, configuration and authorization,
original ceilings, owner token, actual owned result/tree-proof hashes, protected
checkpoint/closure bytes and observed response/storage accounting. Reads verify
the MAC and requested checkpoint's transitive native result evidence. Closed
means the allocation terminated with verified retained observations; it does not
mean a waiting workflow completed. Failed or uncertain allocations cannot start
another generation, and incomplete persistence retains reconciliation even when
the worker's observed result was completed. There is no PID/time takeover or
automatic retry. The journal is bounded to 32 generations, without truncation.

Later admitted generations must preserve original deadlines/ceilings and debit
known prior response/storage consumption. Unknown accounting blocks allocation.
This is not a new authority to extend a deadline after a human/external wait.
The deadline-extension contract and a common mixed-host scope remain required
L4 work. An explicit authenticated native-only resume is now composed as below;
ordinary start continues enforcing the existing pristine-start guard. Ordinary
CLI/console paths have not been switched to this internal composition. Historical
instance readers, unsigned snapshots and old scopes are not silently adopted.

The journal authenticates a trusted supervisor observation, not human identity,
business approval, anti-rollback storage or OS confinement. Offline production
composition with transport/controller doubles must remain separately labelled
from live native execution and exact installed-package qualification.

### Authenticated native allocation continuation

The private owned-worker protocol now supplies an ephemeral key capability to
the fixed, byte-pinned trusted Node worker over its existing bounded input pipe.
That worker already owns canonical persistence credentials. It uses the key to
verify the parent's exact reserved journal generation/owner, configuration,
authorization and initial canonical instance. It cannot obtain resume authority
from authored JSON. The key is absent from product state, prompts, native RPC,
model environments, evidence and result/closure outputs. This deliberately
extends the trusted application boundary to the fixed worker; OS key isolation
and live native qualification remain independent L7 evidence.

Explicit `resume: true` authenticates the previous closed owned allocation and
its native checkpoint, plus every later control event through the existing
signed inbox. Before allocation, current product/configuration/Git context must
still match those control requests, and required projections must be current.
Missing sources and waits allocate no worker or model. Fresh delivery verifies
the source and context; duplicate delivery repairs acknowledgement/projection
without asking the provider again or replaying business/native effects.

The native host retains its durable logical issuer identity, old accepted results
and contributions. Historical resources are evidence only: they are never observed
as live, selected for reuse, closed twice or given new work. Each new allocation
creates fresh sessions. Independent review receives historical writer identities
and lineage exclusions. New checkpoint and review output directories use a
generation namespace containing a dot, which cannot alias another process ID.
The same instance/model/reducer records new results and supplies exact replay.

This delivery supports native-only v2 graphs within retained original ceilings
and deadlines. It does not admit unknown/failed allocations, raw control facts,
unverified history, silently converted instances, mixed operation/native graphs
or a new deadline after a long wait. Ordinary CLI/console integration, the mixed
scope/dispatcher, real provider/human adapters and the full standard model remain
required deliveries.

### Internal common authority and mixed dispatch

The opt-in `standard-workflow-mixed-composition.mjs` now selects operation or
native ports from the common reducer's ready leaves. It introduces no business
routing or second workflow state. A new `standard-mixed.v1` scope binds canonical
project/persistence, model/source and signing identity. Historical operation and
native scopes are never adopted or converted.

`standard-process-authority.mjs` authenticates the entire retained instance:
signed operation previews/intents/receipts and human captures, signed control
checkpoints, and exact native history covered by the owned-allocation journal.
The common core exposes a validated prefix content hash for control checkpoints;
authentication does not replay every prefix through the reducer. Native worker
protocol v2 reconstructs this fixed authority from pinned inputs and the private
parent capability. Authored JSON cannot supply a scope, key or implementation.

Native slices stop before ready operations and use fresh sessions on resume.
The existing cooperative worktree effect owner covers their allocation as well
as actual mutating business ports. An active/unknown allocation cannot race an
operation or be retried by PID/elapsed time. Confirmed owned closure releases
the owner; unknown termination retains it. This adds no coordination table,
distributed ownership, deadline extension or implicit success.

Qualification uses a bootstrap IR on real disposable project application ports
with controller/native/provider doubles. It does not deliver the full standard
IR, missing business adapters, ordinary CLI/console selection, live native/PR
channels or exact installed-package A1–A10. Those remain explicit plan items.

### Typed diagnostic output before R05 completion

The internal execution configuration may explicitly map an activity to the fixed
`standard-drift-report.v1` output contract through `activity_outputs`. This mapping
requires the mixed authority, an activity role carrying `drift-check` and the exact
distributed skill bytes. It selects no authored schema or module. Existing
configurations retain their closed outcome/summary response; historical instance
formats and hashes do not change.

The trusted adapter observes canonical session/cycle, rule/baseline/snapshot
documents, Git status/diff and controlled product hash. It bounds the diagnostic
input and binds the native answer to its exact context hash. Reports retain
original/current objectives, level, findings, keep/discard and split/recovery
recommendations with observed evidence references. Invalid, incomplete, refused
or inconsistent output cannot become a completed report.

Only the configured product diff enters the diagnostic input. Other Git changes
are represented by hashes/counts, without their paths or contents; configured
private roots also deny diagnostic document delivery. Changes outside observed
product/governance scope set `drift_context_complete: false` and require recovery
review even when the scoped report says none. The complete standard model must
consume that flag. Post-transition diagnosis uses the actual cycle-closure
admission to select the unique terminal owner of a cycle/intermediate branch.
Missing/ambiguous ownership, incomplete usage evidence or contradictory active
anchors refuse selection; an open cycle without its active anchor is not guessed.
The retained context distinguishes session, active cycle and cycle completion,
including the selected cycle's canonical state and original brief objective.
It never falls back silently to an unrelated session goal. Fixed output schemas are validated before
native allocation. The trusted developer instructions scope this allocation to
diagnosis, leaving the skill's effectful/finalization steps to the application.

`drift_report_evaluate` consumes only accepted native output authenticated by the
owned checkpoint and its transitive evidence. It reobserves current canonical
context and verifies all reported references before issuing typed routing facts.
It needs no model call. Authenticated provenance and structural consistency do
not prove semantic truth. The report remains protected activity evidence,
subsumed under the process instance; the signed operation journal retains its
evaluation. No additional canonical workflow state or coordination table exists.

Evaluation explicitly leaves skill completion pending. R05 hook finalization,
human recovery/arbitration, authorized CR/parking-lot changes and DoR/work
admission remain separate ports. A clean report cannot acknowledge that hook,
and confirmed drift cannot authorize its own recovery writes. Native/provider
transport fixtures qualify this wiring only; live semantic/native and installed
standard-workflow qualification remain required.

### PostgreSQL operation journal reads during authentication

An authentication of a retained STANDARD prefix selects operation journal
paths from the validated instance. PostgreSQL reads those paths in bounded
groups from the same canonical scope. Each group commits a fresh repeatable
read transaction and preserves the requested order, including absent records.
The host validates the record identity, binding, signed preview, receipts
and any human capture as before. Separate authentication calls take fresh
observations. The grant, context and process checks at effect boundaries
still authenticate independently.

### Canonical diagnostic retention and real R05 finalization

`drift_check_finalize` is an internal deterministic executor binding. It accepts
only an accepted evaluation's operation identity. The common authority verifies
its MAC, occurrence receipt, native producer and current diagnostic context.
Confirmed drift or partial coverage blocks before any business effect. A pure
preparation calls the actual gating application with event emission disabled;
scope, integrity, repair and unknown signals remain blockers. The age of the
check itself is the only signal that its eventual explicit completion can clear.

An exact signed preview and a live explicit grant precede effects. The existing
local owner serializes canonical report CAS/projection and the fixed real skill
hook. The report is immutable retained diagnostic evidence under
`workflows/drift-reports/<operation>.md`, not a second workflow state. Files/dual
require their applicable projection; db-only retains canonical data without a
visible report. The effective ignore policy must already cover this generated
evidence; the port never edits an installed client's ignore rules implicitly.

The hook receives an application-generated run identity through a restricted
internal argument. Completion requires its successful result and exactly one
matching newly appended drift-check event, with branch, mode, timestamp and byte
position retained in the signed receipt. Process revision, diagnostic context
and authorization are rechecked at effect boundaries. A later read reuses the
receipt rather than rerunning the hook. A partial effect, changed context or
missing observation retains reconciliation and ownership without automatic retry.

This completes the clean-report finalization component only. Human recovery,
the full standard model/input bindings, ordinary
entrypoints and offline/native/exact archive acceptance remain distinct work.

### Completion context preserves terminal state

`readStandardDriftContext` is an asynchronous application read. It calls the
existing closure admission and compares the selected canonical status, active
session/cycle anchors and observed Git branch. Completion requires a unique
terminal owner admitted by that port. It does not make a terminal cycle active
or change ordinary reload/implementation admission. The common authority awaits
the result before constructing a native input; evaluation and finalization
repeat the same selection rather than accepting caller-authored cycle context.
The signed evaluation exposes its context purpose and cycle state. A changed
brief or status invalidates an earlier diagnostic. No context is converted or
rewritten in historical instances.

Fixtures seed terminal status as an explicit starting precondition after real
bootstrap/mode/cycle-creation ports. They qualify subsequent context consumption,
native transport wiring, evaluation, hook and reducer replay only. They do not
prove the still-missing validation/terminal-transition ports, human recovery,
complete standard graph, real native isolation or exact archive execution.

### Declarative operation inputs

V2 models may explicitly opt into `process-data-bindings.v1` through
`data_bindings`. Every operation then declares its input fields; no caller step
may override them. Declared parameters live in `initial_parameters` inside the
instance hash. They are durable input data, never initial routing facts, user
approval or execution permission. Models without this opt-in retain their exact
historical shape and explicit-input API. No default member or conversion is
inserted into their records.

The resolver selects bounded literal/parameter values, completed occurrence or
operation identities, completed journal inputs/outputs and the current
multi-instance item. Paths are fixed key arrays; authored JSON cannot select
code, a file reader, an adapter or an executable transformation. Model validation
requires structured precedence and the same or an ancestor activation scope.
Iteration/item/call boundaries remain distinct. V1 refuses forward/cross-branch
dependencies, optional branch producers and implicit exports from a completed
call/collection/loop. Explicit exports and aggregation need a separate contract
if the complete standard model requires them.

The common host authenticates history before resolution and supplies its fixed
MAC-verified journal reader for source values. A pure reducer/fixture reader is
not an authentication authority. `process-resolved-input.v1` retains source
identities and hashes in the signed operation preview. Normalization is fixed by
the existing operation input contract; stage resolves again before accepting the
intent. Binding/model/instance hashes, business admissions, live grants and
result authentication still apply. Data selection makes no model call.

Parameters are preserved by native-start reconstruction, control-prefix checks
and simulation. Simulation still consumes an explicit offline event scenario;
it does not authenticate or execute effects. This mechanism supplies L3/L5
infrastructure. The complete standard model, mappings for the remaining ports and
ordinary CLI/console parameter entrypoints remain a separate integration task.

### Authenticated recovery review and findings

`drift_recovery_decision` prepares a complete, fresh confirmed diagnosis for
human review. The question binds the evaluation, context and fixed proposed
artifact changes. It offers change-request planning only for an active cycle,
plus new-cycle planning and scope rollback, and keeps refused/deferred/cancelled
outcomes distinct. A chosen option is an intent to recover, not proof of the
recovery effect. The decision source and inbox use their own closed contracts;
new recovery captures write inbox v2 while historical mode captures remain v1.
Neither source is converted or inferred from model text.

`drift_recovery_record` requires the accepted authenticated choice, a fresh
preview and live explicit write grant. It appends confirmed findings and the
recovery proposal to canonical parking-lot and updates only the current-state
next-action summary/date. The proposal carries bounded text chunks, before/after
hashes and append/replace intent; it does not duplicate complete SPEC/context
documents in the human question. Existing string limits stay unchanged. Full
context/evaluation hashes and trusted re-observation bind those references.

The fixed writer owns exactly these two paths. A private boundary fingerprint
checks all other observed canonical context, Git changes outside these paths,
and their unchanged index images. Exact consented post-images are checked after
CAS/projection. The receipt retains the causal before/after context and file
hashes. Existing canonical classification/linkage is preserved; the locked CAS
also binds its metadata preimage and the receipt retains the observed after
metadata hash. Concurrent changes or partial effects retain uncertainty and the local
owner. Missing/declined consent never writes findings. Parking-lot is included
in subsequent diagnostic evidence, so these known governance writes do not
become unexplained product-scope changes.

Required projection targets pass the existing physical-path/regular-file guard
before preparation; their actual bytes must match the canonical post-images
after projection. DB-only does not require or adopt a visible projection. An
unconfirmed dual projection is an unknown effect, not a confirmed write.

Every new evaluation clears the reducer's earlier R05-completed fact; historical
events and actual earlier hook receipts are preserved. Recording still reports
recovery required, R05 incomplete and recovery execution pending. The CR,
new-cycle and rollback writers each require separate admission. Fresh native
re-evaluation and the eventual checkpoint retain their own gates.

The generic mixed step can prepare a fresh intent for a blocked/deferred
operation when explicitly invoked with write intent; preview stays read-only.
It never retries an unknown effect or turns the earlier non-success into a
success. The same reducer still owns the occurrence and attempt identity.

### Scoped product rollback

`drift_recovery_rollback_apply` consumes the latest accepted findings for a
rollback choice. Its source is the accepted pre-implementation checkpoint
receipt for the same session and cycle, preceding the diagnosis. The checkpoint
commit must be an ancestor of the current HEAD on the same branch. The preview
binds the receipt and both committed images of each changed product path. The
current product bytes must match HEAD exactly and the index must carry the same
product images. Unsupported entries, external filters and a busy Git operation
block preparation. The adapter writes only configured, physically owned product
files. It preserves HEAD, branch, index and the observed state outside the
reviewed paths.

An explicit write and fresh grant are required at the effect boundary. Exact
postimages and the protected boundary must be observed before confirming the
effect. An interruption after a write attempt retains the owner for
reconciliation. A confirmed receipt leaves R05 incomplete. The next closure
diagnostic requires this receipt and its current after-context, then passes
ordinary Native admission and budget checks.

### Admitted change-request continuation

The fixed `drift_change_request_record` port consumes the latest confirmed
findings receipt for an authenticated `requirements_delta` recovery choice.
The host verifies the retained evaluation/decision/record chain; it does not
re-query a vanished human source or treat replay as result authentication.
Current canonical context must equal that receipt's post-context. Real
pre-write and requirements-delta ownership admissions must still permit the
active COMMITTING session/cycle before preparing or executing effects.

This operation creates the CR proposed by SPEC-R05 and the drift-check skill;
it does not implement the whole requirements-delta skill. The fixed footprint
is the owning cycle's `change-requests.md` append plus CURRENT-STATE next-action
summary/date. No authored JSON selects a path, impact override, text edit,
requirements mapping or scope-acceptance decision. The diagnostic supplies the
impact and traceable findings; the CR decision remains pending. Medium/high
impact retains the obligation to create an admitted cycle before scope acceptance.

The common signed journal retains exact previews and live grants. The writer
uses the canonical content/metadata CAS and checks required physical projections,
post-images, process revision and outside-context/Git boundary. Unknown effects
retain ownership and cannot be retried automatically. Creating a CR emits only
its own completion fact; recovery remains required and R05 incomplete. No
historical format or standard-model completeness claim changes.

Requirements-delta admission now awaits the existing canonical continuity
service, as branch audit already does. DB-backed active session/cycle anchors,
ownership and CR impact come from that snapshot; unavailable or ambiguous
canonical state stops admission. A stale visible current-state file cannot
replace the canonical anchors. The existing hook awaits this admission before
deciding whether to checkpoint. Public JSON/effect classes and medium/high
impact ownership arbitration remain unchanged.

### Recovery cycle continuation and external Git checkpoint

Three fixed deterministic bindings continue an accepted `new_cycle` finding,
or an accepted CR whose impact requires a new cycle. The mixed host verifies the
latest evaluation/decision/findings chain, then the CR when applicable, then
each accepted continuation receipt. A caller cannot substitute another
operation identity, session, objective, branch source or executable adapter.

`drift_recovery_context_refresh` reuses the existing canonical runtime projector.
It records the verified causal context transition and a bounded fingerprint of
the current document/product state and changed physical files. Runtime evidence
and available owned cycle documents enter subsequent drift context; absent
optional documents are not silently materialized or made into a new admission.

`drift_recovery_checkpoint_observe` is read-only. The existing cycle-create
clean-worktree rule is preserved. A dirty tree produces a blocked receipt and
durable wait. After an external actor reconciles Git, an explicit retry creates
a new intent. The observer verifies unchanged approved document/product state,
fast-forward ancestry, bounded history, changed-path scope and exact committed
file bytes. It performs no add, commit, reset or scope-approval effect. A clean
DB-only tree can pass without an extra commit. This Git observation is distinct
from the later R05 skill checkpoint.

`drift_recovery_cycle_initialize` consumes the accepted checkpoint receipt.
Cycle identity/type/title are explicit model data reviewed in its grant; the
session and revised objective come from the authenticated source, while actual
continuity admissions choose the allowed base/rule. Existing cycle-create
application ports execute the branch/scaffold and preserve older cycles. Fresh
write authorization and source/process checks run under the local effect owner.
The post-effect guard checks the exact cycle, goal, branch, HEAD, document
post-images and outside-context/Git boundary before confirmation or owner release.

New cycle/context previews use explicit private plan v2 schemas with metadata
preimages; the old v1 schemas and historical records remain unchanged. The shared
cycle ports now preserve canonical classification/linkage, use content/metadata
CAS and verify required physical projections. A missing projection or failed
post-effect observation retains uncertainty and ownership. Creation emits only
its own fact with DoR false and R05 incomplete. Requirements mapping, other
recovery actions, fresh native diagnosis and the R05 hook remain separately
required; this component is not the complete standard workflow.

### Cycle skill checkpoint and conditional R05 admission

`cycle_checkpoint_finalize` is a fixed deterministic binding to the actual
cycle-create hook/checkpoint. Its read-only preview checks canonical session and
cycle ownership, branch audit, document/metadata preimages, required projections
and the current gating service. A required R05 check, incident or stopped reload
leaves an explicit blocked operation before hook effects. Retrying uses a fresh
intent after external resolution; a blocked receipt is never reused as success.

The session mode and originally admitted continuity rule remain unchanged. The
performance hook uses COMMITTING as prescribed by skill step 9 and its route;
the preview uses the same hook mode for both continuity and R05 admission. This
does not admit creation of another cycle or permit R1 creation in EXPLORING.
The effect runs under the local owner with a fresh grant/process check. The host
supplies a dedicated run ID to the existing cycle hook; confirmation requires
the nested checkpoint and gate, a fresh correlated appended checkpoint event,
unchanged canonical business documents and current process authority. An `ok`
wrapper with a conditional R05 warning does not satisfy this contract. Failure
after invocation retains unknown effects and ownership without another dispatch.
The catalog continues to distinguish this component from cycle readying and the
complete standard graph, its native human/provider and installed-archive proofs.

### Typed cycle planning before readiness

The explicit `standard-cycle-plan-proposal.v1` native output uses the existing
closed answer envelope, owned allocation history and immutable native evidence.
It binds canonical context, cycle/session/type/goal, scoped tasks and product
paths, planned REQ/test traceability, risks, usage classes and adaptive R04
planning. It cannot carry a permission, DoR success or executable adapter.
The native activity must pin the cycle-create skill and a read-only product
policy. The component uses branch-audit admission plus strict canonical open,
unfrozen, NOT_READY ownership checks. Reapplying the full cycle-create clean-Git
guard after scaffold creation is not an admission for this read-only proposal.
The actual new-cycle rule is unchanged.

`cycle_plan_evaluate` authenticates the accepted native occurrence and its exact
current context/evidence. `cycle_plan_record` accepts only that evaluation's
identity; IR data mappings resolve both identities. Its reviewed plan writes
only brief, plan, audit specification, planned traceability, cycle status usage
declarations and the current first task. The local owner binds document/metadata
preimages, fresh authorization and process identity, unchanged outside context,
exact post-images and required projections. Partial or unconfirmed effects
remain unknown with ownership retained, never automatically replayed.

Planned tests are not executed evidence. The only completion fact is planning
recorded; DoR and OPEN-to-IMPLEMENTING with frozen scope require their own ports.
The current native configuration bounds admitted product files; deriving a new
dynamic work scope and ordinary standard entry points remains separate work.
Qualification IRs using this component do not replace the complete standard
model/catalog or native/provider and exact installed-archive qualification.

### Deterministic readiness and explicit implementation phase

`cycle_readiness_evaluate` implements the start-session Core DoR component from
SPEC-R04 against an authenticated, accepted `cycle_plan_record`, its evaluation
and native producer, and the current canonical planning documents. It invokes
the actual branch-cycle admission and evaluates intent, first implementation
task, constraints/risks, adaptive depth and planned cross-usage coverage. A
shared/high-risk matrix needs the nominal, alternate and context classes stated
in SPEC-R04's minimum structure; an incomplete recorded proposal stays blocked.
No model call or canonical readiness write is needed for this evaluation.
The PostgreSQL cycle-plan context validates the current state, workflow kernel,
session and cycle in its own canonical inventory, separate from the preceding
drift observation. The later metadata observations still bind the content
hashes in the readiness context.

`cycle_implementation_enter` consumes the accepted evaluation through IR data
mapping. An explicit reviewed grant authorizes exactly the cycle status and
CURRENT-STATE transition: OPEN/NOT_READY/unfrozen becomes
IMPLEMENTING/READY/frozen. Canonical content and metadata preimages, actual
projections, the process identity and the unchanged surrounding context are
checked under the existing local effect owner. The 300000 ms plan freshness
limit is checked again after the final context and preimage observations, before
the first canonical write. Partial writes and unconfirmed projections retain
ownership and require reconciliation. A retained receipt
prevents an implicit repeat after restart.

The frozen plan remains unchanged. Every subsequent native product modification
still requires its own specific admission against that task's exact file
operations. Readiness is neither test execution nor cycle completion, and this
component does not supply the remaining ordinary workflow graph, dynamic scope,
closure/PR ports or full native/installed qualification.

This component currently targets the directly owned cycle branch in COMMITTING,
without a DoR override. Intermediate/session integration and explicit override
paths remain separate obligations of the complete standard workflow; refusing
them here is not evidence that those required paths are delivered.

### Frozen task input and native work observation

`process-data-bindings.v2` and `process-resolved-input.v2` explicitly extend data
links to activity inputs. Version 1 retains operation-only semantics and its
fingerprints. The standard work activity links to the accepted
`cycle_implementation_enter` operation in its IR, rather than selecting an
operation identity from a prompt. The registered work output requires an
executor/implement role, a writable product policy, and that exact ordered link.
It requires no fabricated lifecycle skill on the coding role.

The trusted host authenticates phase, readiness, recorded plan and native
producer. It requires the exact canonical post-phase context and a fresh
admission before supplying the frozen first task. Only update/add/delete within
the configured product inventory are currently supported. An authenticated
context reference and host-observed before/after product snapshots accompany
the correlated native result. The worker's reservation is a private IPC
capability verified against the signed allocation journal, not authored JSON.

`cycle_work_evaluate` consumes that native occurrence through IR data links. It
checks the unchanged surrounding canonical context, Git head/index and files
outside the task, the current product digest, actual changed paths/operations
and agreement with the typed report. It emits only work-observed and
validation-required facts. It neither runs tests nor marks the cycle verified.
Observation does not authenticate the identity of a per-file writer. A refused
confirmation retains any product changes already observed; it performs no
implicit rollback. Durable result dispatch and common-reducer simulation remain
separate from full workflow, real native/provider and installed qualification.

Subsequent deterministic validation must use trusted, pinned check descriptors
and the existing qualified execution/snapshot ports. Free-form test methods in
a native plan never select executable commands. The full model still needs
validation, task advancement, review, closure and exception routes.

### Deterministic validation of observed code

The public STANDARD entry reads a supplied pinned validation profile and its
boundary configuration before constructing its authority or workflow host.
For a Windows boundary, the snapshot, scratch and sandboxed executable paths
cannot be inside a Native denied root, control root or home. Scratch also
cannot contain one of those roots. Windows uses a shared sandbox group, so a
deny-read ancestor from the Native activity can prevent the later validator
from starting even though an earlier isolated qualification passed.
`STANDARD_VALIDATION_NATIVE_READ_CONFLICT` identifies the conflicting role and
root index. Preparation must choose disjoint validation work paths; the host
does not remove a protection or repair ACLs. The check is a necessary layout
condition, not native qualification, a full filesystem-access observation or
reconciliation of a previous effect. No profile or historical record is changed.

`cycle_validation_execute` consumes the accepted `cycle_work_evaluate` identity
from IR data links. The actual source authority authenticates the signed
operation and native evidence, then rechecks current product, canonical context
and scope. The host supplies an approved, pinned private validation profile;
the first task's test references select only checks registered in that profile.
Free-form methods cannot select commands, modules or a different host adapter.

The port copies the exact configured product inventory and pinned check scripts
to a separate snapshot. It invokes the existing qualified Codex sandbox boundary
with a pinned runner, explicit arguments/environment, a total deadline and
bounded output. No model is called. The existing verification verdict parser
requires the exact check identifier and typed protocol; exit zero alone is
insufficient. The snapshot and authenticated source must remain unchanged.

Inventory file/byte limits apply to product files. Pinned verifier scripts have
a separate fixed bound of 64 scripts with at most 1 MiB each; snapshot inventory
accounts for both sets. The execution budget begins after authorized preflight,
whose prepared plan separately expires after five minutes.

The selected boundary retains its existing assurance limits. Cooperative
qualification does not guarantee read isolation, and its v4 profile also does
not guarantee network isolation. `proof_class: native` identifies qualified
execution evidence; it does not strengthen the selected assurance profile.

The signed operation result binds check statuses, profile/product fingerprints
and the digest of an evidence manifest containing logs and before/after
inventories. Successful execution is distinct from passing verification:
`failed` and `unavailable` never set `cycle_validation_passed` to true. Uncertain
termination, deadline or postconditions preserve the effect owner and require
reconciliation; the durable dispatcher does not repeat an existing effect.

An out-of-band fixture boundary can execute controlled local Node checks; it
always records `proof_class: fixture`. It cannot establish native sandbox
qualification or provider identity. The complete standard model still needs
validation routing, task progression, validation-phase/lifecycle transitions,
closure and the full native and installed-archive acceptance parcours.

### Evidence consumption and verification entry

`cycle_validation_evaluate` authenticates an accepted validation operation and
its current work source. Its reader uses the pinned host profile, exact prepared
plan, bounded evidence manifest, stdout/stderr digests and before/after snapshot
inventories. It recomputes the check protocol and refuses changed, missing or
foreign evidence. A fixture capability remains fixture evidence; ordinary host
composition requires the native boundary. Reading evidence never launches a
verifier or calls a model.

Task coverage comes from accepted signed work evaluations for the same frozen
implementation scope and exact recorded tasks. One observed task does not
complete a plan containing another task. Current checks retain their exact
product fingerprint; missing or unsuccessful planned tests remain pending.
This records observations without declaring requirements, usage convergence,
gaps, change requests or design decisions reviewed.

The separately authorized `cycle_verification_enter` consumes the fresh accepted
evaluation and requires all recorded task work to be observed. It invokes the
actual cycle-close pre-write admission and uses metadata-preserving canonical
CAS for cycle status, traceability, context snapshot and current entry point.
The phase becomes VERIFYING; scope remains frozen and outstanding audit/checks
and explicit closure remain visible. It neither marks DONE nor completes the
cycle-close skill or its required checkpoint hook. Partial writes or unconfirmed
projections retain the effect owner and signed reconciliation state, without
rollback or repeat dispatch. These ports remain components of the full standard
model and its remaining multi-task selection, audit and closure routes.


### Selected task progression and final evidence

The standard mixed host adds deterministic `cycle_task_select`,
`cycle_task_work_evaluate` and explicitly authorized `cycle_task_advance` ports.
Selection derives an ordered cursor from the frozen typed proposal and accepted
signed progress/work/validation receipts. It checks the selection-context chain,
predecessor, ordinal, exact task, scope and current canonical context. The JSON
IR can place this sequence in the existing common loop reducer; no new reducer
or model call selects or advances a task.

A distinct `standard-cycle-task-work-report.v1` binds its selected task identity.
An explicit unchanged result requires a reason and zero observed file changes;
it still requires host validation. The historical first-task report/context
remain separate. Only a versioned progress marker opts canonical plan parsing
into checked-task handling, preserving historical literal task text.

Advancement requires the current task's tests passed, fresh authenticated
observed work, actual start-session admission and a current explicit effect
grant. It writes exactly plan/status/CURRENT-STATE through metadata-preserving
CAS. The ordered task list gains checked markers and a progress record; the
frozen scope JSON remains unchanged. Partial writes or missing projections
retain unknown effects and their owner instead of authorizing another task.

Locked task advancement passes a private assertion of its own live effect
owner through validation reobservation to the retained-work reader. A bare
preview still refuses an unsettled owner. The assertion is rechecked after
awaited reads and authorization and before each write; it cannot be supplied
in request data. Ownership lost before writing refuses with no effect, while
loss after a conditional write retains the unknown result and committed prefix.

PostgreSQL reads task advancement material in separate batches at preview,
locked re-preparation, preimage and postimage checks. Each batch binds content
and metadata in request order and keeps the same scope, freshness, and CAS
requirements. The local projections keep their existing checks.

The final task runs all planned cycle tests against the final product snapshot.
Earlier intermediate checks cannot satisfy final coverage. Validation-evaluation
input v2 optionally names the accepted progress operation to bridge only its
owned canonical metadata changes. The host authenticates the whole causal
chain, exact current context, unchanged code and pinned physical evidence.
The v1 schema remains retained; historical instances receive no conversion.
The final evaluator feeds the existing VERIFYING transition. Task progression
is not audit acceptance, DONE, full skill completion or the complete standard
workflow. The full distributed graph and A1–A10/native/installed acceptance
obligations remain outstanding. Qualification status belongs in the plan.


## Read-only final audit component

An accepted VERIFYING transition supplies a causal bridge to its final physical
checks and observed work. Fixed read-only selection/evaluation ports authenticate
that chain and the native audit proposal; they do not rerun checks or infer human
consent. Full canonical inventory is required to infer conditional document
absence. Its audit fingerprint covers required documents and the owning cycle
namespace, allowing unrelated journal receipts to be retained durably. Ordered
lossless document chunks preserve the shared JSON scalar and total bounds.

Audit observations preserve uncovered requirements/usages, uncertain documents,
failed/unavailable checks and blocking/risk findings. Even a favorable audit
leaves cycle-close pending. Human choice, risk acceptance, canonical closure and
the final hook must be implemented and qualified separately. This component does
not supply the complete distributed standard model or its ordinary entrypoints.


## Human cycle closure review

A dedicated human binding consumes an accepted audit identity. Fixed host ports
reauthenticate the audit and reread its code, canonical material and machine
evidence before preparing the exact question. The review carries actual finding
rationales and evidence, immutable source hashes and offered dispositions.
Question validation cannot authenticate a source; the host's external human
authority must verify it. The v3 decision inbox retains the dedicated typed claim
and preserves v1 mode/v2 recovery readers without conversion.

A retained disposition requires complete observed coverage and an explicit,
justified acceptance for every residual risk. Non-retained dispositions, refusal,
deferral and cancellation remain distinct. A completed decision is not completed
cycle-close: actual canonical writes, fresh effect authorization, final hook and
its nested failures remain separate required work. Qualification of this human
component must not be reported as full standard workflow integration.


## Canonical baseline promotion prerequisite

The standard promotion port must consume the existing promotion admission,
whose current focus, cycle identity and trace/gap/usage evidence come from one
fresh canonical snapshot in DB-backed or configured PostgreSQL mode. Unavailable
or inconsistent authority stops without a Markdown fallback. A trusted internal
caller may explicitly select a canonical cycle without rewriting CURRENT-STATE;
selection is neither human authentication nor effect permission. The public CLI
adds no selection flag in this tranche. Refusal also suppresses post-hook import
so stale visible files cannot replace the evidence that prevented promotion.

This prerequisite does not implement the standard promotion decision, actual
baseline/current/history/snapshot writes, final checkpoint, or full IR routing.
Those effects still require an accepted completed cycle-close, explicit user
selection/version, fresh admission and authorization, durable receipts and
postconditions. Native and installed-archive qualification remain separate.

### Promotion admission after completed cycle closure

The promote-baseline skill keeps the real pre-write admission. Its cycle is a
selected DONE target, not an implementation focus: closure may already have
released active_cycle, and implementation DoR is not re-entered by promotion.
The pre-write port now calls the existing canonical promotion admission and
reports baseline_promotion_target in its checks. Selection, DONE, traceability,
closed gaps and usage evidence remain required. Missing or ambiguous targets
block; the internal promotionCycleId argument selects without changing focus
and is not a public CLI flag or an authorization. Usage checks concern that
target even if another cycle has become active. Activation, source-of-truth,
shared-runtime, repair and freshness checks remain in force.

This resolves the observed refusal of a post-closure promotion by the three
implementation-focus checks. It does not waive pre-write, mark the cycle active,
perform baseline writes or complete the standard workflow. The dedicated
read-only files/dual/db-only cases and existing wrapper/canonical cases are
run by the required promotion admission suite. No native or installed-package
proof follows from these checks.

### Baseline recording library and host-binding qualification

The private standard-baseline-promotion factory prepares five canonical documents
from a typed request and a completed retained cycle-close. Mandatory trusted host
capabilities must authenticate the accepted request/close and read current product
and process state; successful typed flags alone are not proof. The request-binding tranche below wires those host readers and the authenticated
human inbox. Their use from an actually executed common closure remains unqualified.

One actual selected-target pre-write admission runs per context observation.
Explicit intent, exact plan, fresh source/product and metadata CAS are required.
Permission is checked before fresh preparation, immediately before effects and
after postconditions. The original300000ms deadline is checked after the final
grant before the first write. History is append-only. The bounded version profile
vM.m or vM.m.p with optional prerelease identifiers must increase numerically,
then by prerelease order. Duplicate history/version/cycle and stale approved
baseline material refuse without automatic conversion.

Confirmed writes record baseline, history, snapshot, index and current next
action. They emit baseline_recorded true and promotion completion false; the
actual final hook is pending. Unknown/partial effects, lost projections or
post-effect revocation retain ownership and no completion facts. Physical store
fixtures use actual source installation and fixture human/close authorities.
The initial library proof does not establish the later fixed IR bindings, full
workflow, native execution or exact installed-archive behavior. The binding
tranche and its remaining common-cursor acceptance are described below.

### Remote PR observation prerequisite

SPEC-R08 triage needs remote facts, not only local session PR status. The private
GitHub adapter observes one host-selected repository/PR at an expected head via
fixed read-only GraphQL queries and a host-pinned GitHub CLI executable. IR data
cannot supply queries, executable modules, credentials or result authentication.
Thread and nested-comment pagination is complete within explicit size/request/
time bounds; overflow, duplicates, partial API errors and identity/head drift
refuse the observation. Outdated remains distinct from resolved.

The digest covers normalized remote content and remains stable across polling
time and provider page order. Observation timestamps and request counts remain
separate. Rechecking PR metadata/head does not create an atomic API snapshot or
merge permission. The future host must bind and authenticate delivery to its
waiting occurrence, compare current head/content with accepted triage and require
an explicit merge decision. None of that is supplied by successful typed flags.

GitHub owns the remote facts; local session fields remain workflow metadata.
The observation is ephemeral, with future retained deliveries covered by the
existing process control inbox. Actual source/non-primary public API reads and
fixture pagination/refusal checks qualify this adapter prerequisite. The durable
PR wait, triage/binding and full standard IR remain to be connected. Native and
exact installed-archive acceptance remain separate.

API references: [GitHub CLI API](https://cli.github.com/manual/gh_api) and
[GitHub pull-request GraphQL objects](https://docs.github.com/en/graphql/reference/pulls).

### Terminal metadata recording component

`cycle_close_record` is a separate deterministic, explicitly authorized mutation
for the COMMITTING/VERIFYING component. Its fixed host reader authenticates the
latest accepted human disposition and rereads current audit/check evidence. The
accepted signed inbox proof remains the human provenance; provider disappearance
after acceptance is not a new decision. Fresh write permission is separate.

The writer prepares exactly six canonical preimages: owning cycle status,
traceability, audit-spec and decisions, plus context-snapshot and CURRENT-STATE.
CAS preserves artifact classification metadata and the frozen plan. Partial
writes, lost required projections and uncertain postconditions retain the effect
owner and emit reconciliation with no success facts. Only confirmed postimages
record terminal metadata; `cycle_close_completed` remains false and both hook
and skill completion remain pending.

Component fixtures use real source installation, admissions, Git, canonical
CAS and projections, with an explicit fixture audit/decision authority. The files mixed-host case passed on its exact61/59 snapshot; current-source
DB-only qualification on explicit62/60 pins passed on its frozen snapshot. The full standard route for the actual final hook and conditional drift retry,
earlier-phase exits and other mode paths remains required. This component does not deliver the full standard workflow graph.


The terminal metadata effect checks its grant before rebuilding one fresh
closure plan. That post-grant observation authenticates the decision and audit,
checks admission, canonical context, metadata and projections, and must match
the signed original plan. Repeating a complete audit before the same grant is
not an additional authority. No verdict is cached across calls. The original
300000ms preview deadline is rechecked after all preconditions immediately
before the first canonical write; expiry refuses without business effects.

### Final closure checkpoint component

The fixed finalizer runs the actual cycle-close hook with its supported run
identity, explicit authorization, canonical terminal admission and fresh gating.
The wrapper forwards this identity without adding a new public flag. A wrapper
success alone is insufficient: the nested checkpoint, non-skipped gate and exact
checkpoint-summary event must agree. With the effect owner held, the finalizer
checks the write grant before a fresh exact preparation. That preparation
reads the terminal source, gate, context and preimages. The final objective
and grant checks, process and time fences and event-log check still precede
the hook. Checkpoint and suffix effects retain their own fences.

The terminal recorder captures a bounded reviewed Git-checkpoint manifest using
the existing drift-recovery protocol. An explicit external commit may advance
HEAD only when canonical material, reviewed physical/commit bytes, branch and
allowed changed paths agree with that immutable state. A clean checkout cannot
conceal an unrelated committed path. This observation neither authors a commit
nor re-signs the original closure record. Missing cache, scope growth or R05
requirements remain visible; fixture preparation uses actual Git, reload and
explicit drift completion, not forced gate success.

Only a confirmed actual checkpoint permits the finalizer to update status,
snapshot and current next action. These three CAS writes preserve metadata;
completion facts follow their confirmed postimages. A lost checkpoint event,
revoked suffix authorization, partial canonical suffix or required projection
loss retains ownership, uncertainty and empty success facts. A repeated raw
apply must not execute the checkpoint again.

This is a component protocol under qualification. A fixed common-host binding
and trusted reader now authenticate the latest accepted terminal, human, audit
and physical validation evidence. Their real mixed-host consumption remains to
qualify. Complete standard IR gate/checkpoint/R05/retry routing and actual
native/archive qualification remain required. Earlier-phase exits and
other mode paths are not supplied by this COMMITTING component.


The private finalizer contract preserves a blocked/no-effect preflight result
with empty success facts. Closed gating must remain a durable engine wait,
never a success or a malformed dispatch result. An eventual retry prepares a
new authenticated intent after actual external preconditions; it cannot reuse
a previous effect authorization. Completion document timestamps derive from
the confirmed checkpoint event, keeping their rendering deterministic.

Current actual-hook components pass on files, dual and DB-only, including
non-retained outcomes and uncertain event/suffix/projection/post-grant cases.
The authenticated common-host prefix and retained cold continuation are tied
to their exact earlier snapshot; current component/source checks are separate.
The full standard graph must model Git checkpoint, reload and R05 explicitly.
Interrupted suffix reconciliation, ordinary entrypoints, native and exact
installed-archive acceptance remain required.

### Promotion request bindings under qualification

The fixed human baseline_promotion_decision binding reviews an accepted DONE
cycle-close, current product, canonical baseline/history and actual selected-target
admission. An approved version/summary belongs to the authenticated human source,
not process JSON. not_requested records only a decision and never a baseline
completion, policy waiver or session-close permission. Refusal, deferral and
cancellation retain their distinct outcomes and no success facts.

New decisions use inbox v4. Readers retain v1-v3 without conversion. The signed
capture survives provider disappearance after acceptance; the effect still needs
fresh independent permission and preconditions. A durable wait has no artificial
five-minute decision expiry when its reviewed context remains unchanged.

The private source reader consumes the fixed host's accepted signed journals,
then rechecks original physical validation and the correlated checkpoint event.
The baseline writer now has a fixed binding and shares its canonical observation
with the review. Unknown owners block new review; no second admission algorithm
or model call supplies deterministic/human behavior. Current component tests do
not prove the full common-host closure-to-promotion path. Its execution, replay,
simulation, common routing of the final promotion hook, full standard graph and native/archive proofs
remain required. No integration completion follows from the new registry entries.

### Final promotion checkpoint component

The deterministic baseline_promotion_finalize binding consumes the accepted signed
baseline record and its authenticated human/close material. It shares the real
selected-target admission/checkpoint application port with the ordinary wrapper;
process data supplies only a record identity. Target and completion-cycle scope
must agree. A fresh effect grant, unchanged product/target/spec/classification,
exact recorded postimages and open R05 gates precede the actual checkpoint.

The record retains a completion boundary witness. The final checkpoint may
refresh derived RUNTIME-STATE; it does not gain permission to change the owning
cycle, normative authorities, product, active focus or baseline postimages.
Current artifact reads and required projections stay canonical. Completed output
requires a unique correlated physical checkpoint event and five metadata-preserving
completion CAS. The completion renderer preflights its bounds before effects.

History is append-only, including its pending entry; confirmation is a separate
append. Only confirmed actual checkpoint and postimages emit completed promotion.
Partial metadata, lost event/projection or post-effect grant loss retain ownership
and empty success facts. They cannot trigger another checkpoint. Reconciliation,
full standard IR wait/retry routes and common/native/archive qualification remain
separate acceptance work. First actual files component passed on its exact
prototype snapshot. All seven current source-installed mode/fault cases passed
on their frozen65/63 snapshot. These component authorities do not qualify the
full authenticated common-cursor chain or distributed standard model.


## Addendum: explicitly partial common standard composition

The versioned [standard IR](../../package/catalogs/process-models/aidn-standard.v1.json)
is loaded through `standard-workflow-composition.mjs`, using the existing
operation host and common reducer. Its `standard-workflow-catalog.v1` pins the
actual operation identities and the SPEC/skill bytes. Native activity rows
also declare their typed output contracts; the standard process authority
rejects missing, changed or extra native output mappings. The catalog is a
closed partial-component contract and cannot label this revision as the
complete standard workflow. Ordinary entrypoints are not redirected to it.

IR v2 permits an empty structural sequence for an explicitly selected optional
branch. It produces no business receipt, fact, resource allocation or model
call. Other structured nodes retain nonempty children, and v1 retains the
previous restriction. Unknown routing facts still wait; explicit refusal,
defer/cancel and unresolved-effect semantics are unchanged. No XML is required.

The source graph currently composes startup and one new COMMITTING cycle through
its task loop, validation, audit, closure and optional promotion. Structural
loading and a startup-prefix exercise are different from qualifying this whole
business path. R05 and incident routing, existing work/resume, THINKING/EXPLORING
work, session closure, PR review/merge, post-merge synchronization and ordinary
mixed resume remain open in the [plan](../PLAN_STANDARD_WORKFLOW_PROCESS_IR_2026-11-01.md).
Native and exact installed-archive proofs remain mandatory for final acceptance.


## Addendum: startup R05 ordering and governed Git checkpoint gap

The composed standard model now branches on authenticated mode facts before
its startup checkpoint. COMMITTING runs a typed native R05 diagnostic, its
application evaluation and the existing real finalizer. The macro remains
subject to its actual gate and strict observed postconditions; a gate warning
is not a successful finalization. THINKING/EXPLORING require no diagnostic model
call on this branch. Cycle/closure/promotion R05 nodes are also declared, with
their integrated business qualification still outstanding.

The internal `createStandardWorkflowExecution` composes the published model
through the common mixed host and its source authority. The operation code
fingerprint now includes the composed loader and its catalog schema. Native
output mappings remain exact, and the closed catalog still requires partial
scope. No ordinary workflow entrypoint is switched to this partial model.

Real-port probes identified a required governed Git checkpoint before cycle
creation. The [plan](../PLAN_STANDARD_WORKFLOW_PROCESS_IR_2026-11-01.md) adds this
as an explicit missing L2 deliverable. Its future host-derived scope and effect
authorization must preserve Git admission, canonical/projection distinctions,
result authentication and durable no-repeat recovery. Existing run-owned Git
resources must not be relabeled as project-owned resources. Probe failures,
the bounded fake-wire success, native evidence and installed-archive evidence
are kept distinct in the recorded qualification; full standard acceptance
remains open.


## Addendum: fixed session metadata Git checkpoint

`session_git_checkpoint` is a deterministic, explicitly authorized operation
between cycle-context refresh and cycle admission. Its input identifies an
accepted refresh, not Git commands or paths. The host authenticates that refresh
and startup result in the same instance, then binds CURRENT-STATE, RUNTIME-STATE
and the owning session to their canonical postimages. Only present dirty
projections matching those postimages may enter the Git plan; no DB-only export
or canonical-source substitution is performed.

The local port writes Git objects and the approved session ref with expected
parent CAS. A private index builds the exact metadata tree; the worktree index
is replaced under an owned Git index lock after ref/postimage checks. This
bounded plumbing operation does not invoke repository hooks, filters, a shell,
or a remote action. It preserves repository configuration and honors configured
commit signing. This contract is distinct from a general-purpose `git commit`
or the separate run-owned integration/worktree port.

Foreign changes/index/locks, changed postimages or lost authorization refuse or
retain uncertainty. An observed commit whose index has not been reconciled is
reported as `commit_observed`, not a confirmed checkpoint. Retained dispatch
must not create another commit. The recorded files prefix now qualifies actual
startup/cycle admission and checkpoints up to `plan` with a fake native wire,
including exact replay/simulation. A cold resumed divergent-objective case
retains WAITING without repeating prior effects. Full crash/index reconciliation,
the rest of the standard route, the native host and installed archive remain
open; the prefix does not qualify them.


## Addendum: captured terminal Git scope and streamed simulation

The standard component inserts deterministic `cycle_terminal_checkpoint` after
the authenticated terminal writer and before closure R05/final hook. Its input
identifies the accepted record. The host derives a closed finite set of physical
postimages from that record, reobserves terminal ownership/admission, Git parent,
index and files after the explicit grant, and invokes the bounded local port.
The terminal profile requires trusted approved paths, honors literal path names
and existing tracked modes, and does not widen the default session metadata
profile. Completion reload uses the real terminal-cycle path. Canonical DB state
is not replaced with visible Markdown and no DB-only export is introduced.

The original terminal writer already performs pre-write admission before its
first write. This continuation uses the existing specialized terminal admission,
as the final hook does; it does not reactivate a cycle to satisfy an unrelated
active-cycle gate. The generic admission policy remains unchanged. The checkpoint
leaves `cycle_close_completed` false until the actual final hook confirms.
Promotion eligibility derives from the authenticated retained outcome; non-retained
states do not require a promotion question or invent baseline success.

Known effects dominate later no-effect errors: if Git confirmed before a grant
or cache failure, the combined operation retains unknown, no success facts and
its owner. Recovery of that uncertainty remains a separate explicit deliverable.
Real port and component checks cover the bounded scope and this error boundary.
Full model, native and installed-archive proofs are distinct from those checks.

A composed execution reached the final cycle-close hook after deferred human
choice and a new process, then its aggregate synthetic trace exceeded 4 MiB.
The internal `iterateAgenticProcessSimulation` API now provides immutable trace
rows through the same reducer with the same 512-event limit and a 4 MiB bound per
snapshot; discarding rows bounds trace retention. It snapshots validated caller
input before yielding. The aggregate v1 API and JSON shape keep their existing
4 MiB total refusal. This introduces no model executor, time source, persistence
or write authority. Streamed replay of the retained 86-event case reproduced its
exact instance hash without business dispatch. Public CLI streaming, all standard
paths, uncertainty reconciliation and long-wait reauthorization remain open.


The corrected revision-15 files run passes through actual cycle-close completion
after explicit human deferral and cold process restart. It preserves prior journal
bytes/event prefix and reproduces the final hash with 87 streamed snapshots.
It stops before promotion admission, with a partial component and workflow RUNNING.
Both process exits and owned cleanup completed. Native/grant/human/boundary
capabilities remain fixtures; no real-native or installed-archive claim follows.


## Addendum: canonical planned traceability matrix

The standard plan renderer now emits planned REQ/TEST table links derived from
its validated requirement and test references. Existing canonical promotion
admission requires those matrix headers. The earlier lists and JSON verification
sections preserved evidence but did not satisfy that reader. The admission is
unchanged; the table keeps `planned` and the explicit absence of execution or
acceptance at planning time. Verification, independent audit, human retention and
confirmed final hooks remain distinct later evidence. No requirement is invented
for a spike lacking production REQs. Historical records are not rewritten.

A producer-to-admission fixture uses a real disposable Git root and the actual
read-only promotion use case to test this representation boundary. It keeps the
unsupported lists and requirement-free spike refusals. Its DONE state is fixture
setup, not a cycle execution or composed promotion qualification. The native and
installed-archive evidence and promotion Git/reload path remain open.


## Addendum: terminal schema identifier consistency

Terminal checkpoint input, plan and output metadata now name their own existing
contract identifiers, including the inline plan input. Earlier copied descriptive
labels named session/closure contracts despite correct terminal `$id` and value
constraints. Payload shapes and validators are unchanged; historical payloads
remain readable. The contract fixtures now compare these identifiers explicitly.
The reviewed binding refresh records new source revisions rather than silently
repairing stored process instances. This metadata correction is separate from
business-path, real-native and installed-archive qualification.


## Addendum: promotion checkpoint from three authenticated predecessors

The composed component now places deterministic `baseline_promotion_checkpoint`
after the pending promotion record and before promotion R05/final hook. Its three
input IDs identify the accepted promotion, completed cycle-close hook and prior
terminal Git checkpoint. A fixed host reader authenticates their same-instance
membership and source links. The latest five promotion postimages overlay the
three cycle-close postimages, yielding exactly six canonical paths: baseline,
history, index, snapshot, CURRENT-STATE and the terminal cycle status.

The application binds the original recorded context, metadata, prior Git parent,
index and projections in a closed leased plan with explicit write/hash/grant.
It reuses the finite approved terminal profile; the default session profile is
unchanged. Foreign paths/parents refuse. Confirmed Git and cache readback use
the actual local port and reload, including bounded terminal-cycle completion
when on its branch. DB-only does not export detailed canonical projections.
The checkpoint leaves baseline promotion incomplete until the actual final hook.
Confirmed Git dominates later no-effect permission errors: unknown keeps empty
facts and the owner. General reconciliation remains a separate deliverable.

Files, dual and DB-only components pass with fixture closure authority; denied
writes, foreign parent/path and lost permission after Git are checked separately.
The published-model qualification is still distinct. Its new targeted scenario
continues the existing deferred/cold-resumed cycle through an explicit promotion
choice and these actual ports. A completed component still has a closed catalog
requiring `complete_standard_workflow: false`; session closure, PR/review/merge,
synchronization, other paths, real native and installed archive remain required.

### Frozen composed promotion proof (2026-11-03)

The files selector now passes on snapshot `c18320d`: the same published partial
revision-18 IR drives actual application ports through promotion's governed Git
checkpoint, R05 and real final hook. There are 100 events, 43 operation records
(42 completed, one deferred) and seven fake-wire activities, five before cold
continuation and two after it. Prior journals/event prefix and the original
authorization/budget remain unchanged. Execution, replay and 101 streamed
simulation states agree exactly; both processes and cleanup are terminal.

This qualifies the bounded component with fixture human/effect/native authority,
not a full standard workflow or real native/installed-archive delivery. The
catalog's incomplete scope and ordinary selection are unchanged. The exact
source/model/final hashes and negative component cases remain in the evidence.

### Session artifact projection consistency (2026-11-03)

The actual canonical session-close admission requires both the session artifact
and its normalized session row from one database snapshot. A freshly initialized
standard session exposed a SQLite producer gap: the artifact CAS updated artifacts,
blobs and runtime heads, but left `sessions` empty. The existing admission correctly
refused that state; this is not a reason to fall back to visible Markdown.

SQLite session artifact writes now update the normalized session projection in the
same CAS transaction, matching the PostgreSQL producer. Both producers preserve an
explicit lifecycle `state` when present and otherwise project the declared mode;
they do not infer closure. Contradictory session path/metadata identity is refused.
A late projection failure rolls back the artifact and the normalized row together.
Read-only admission performs no repair, migration, projection import or conversion
of historical workflow instances. Previously incomplete canonical stores still
require an explicit authorized reconciliation rather than a reader-side repair.

The focused artifact-store fixtures exercise actual SQLite creation, revision,
identity conflict and rollback, plus the existing PostgreSQL double. They do not
qualify a live PostgreSQL backend, native model execution, an installed archive or
completion of the standard workflow.

### Read-only session-close admission in the partial IR (2026-11-03)

The COMMITTING component continues after optional promotion with the real
`session_close_admit` binding (SPEC-R07/R11), using the selected session identity
from initialization. Admission and completion remain separate. The host dispatches
the actual existing admission; its typed output has only an admission fact and
no business effect. A blocked receipt remains WAITING in the common reducer.

The source component has 43 operation occurrences, 35 referenced binding IDs and
42 registered bindings, with seven native declarations. Focused actual-host
fixtures cover signed retained outcomes and common replay/simulation in all local
state modes; they are not a full execution of this published model. No model or
business-effect grant is needed for the admission. The complete R07 decision,
report/CAS/checkpoint/final-hook chain, branch integration, PR review and post-merge
sync remain explicit work. Ordinary standard-workflow selection stays unchanged.

### Canonical baseline completion in later R05 scope (2026-11-03)

A later session-close drift check must observe baseline completion's canonical
history and audit index as well as current baseline/snapshot/current-state.
`readStandardDriftContext` now includes those two optional canonical artifacts
under the existing path checks and 196608-byte bound. It does not create a missing
canonical document or import visible Markdown; unrelated changes remain outside
coverage. This corrects a reproducible two-path context gap, not drift policy.

The versioned model graph, policies and data bindings remain unchanged; current
implementation pins are refreshed explicitly. Actual-reader fixtures cover all
local modes, including missing canonical INDEX, while the terminal-cycle selector
covers an authenticated report and real drift hook without reopening the cycle.
Native transport is a fixture and session closure is not executed by these tests.
Full published-model, real native and exact archive qualification remain separate.

### Session closure decision authority (2026-11-03)

A session-close decision uses the explicit v5 inbox reader; v1-v4 remain separate.
The fixed host authenticates accepted admission/evaluation/finalization journals
from the same instance and scope. It freshly reevaluates the native R05 evidence,
checks the retained canonical report and verifies the exact physical event line
at its signed offset. The model supplies operation identities only. A claimed
boolean, schema-valid object, CLOSED artifact or admission alone is insufficient.

The canonical subject includes session/current/snapshot, optional baseline
history/index and owned cycle statuses, with content and metadata hashes. Reads
do not repair or import projections. The provider authenticates close/refused/
deferred/cancelled against that exact question; an accepted close carries a
bounded report and only requests closure. Freshness is rechecked around capture
and receipt acceptance. Missing authority or changed evidence refuses.

The partial COMMITTING model declares a common R05 after optional promotion and
read-only admission, then this human decision. Its catalog remains incomplete.
Session report/CAS/checkpoint/final hook and branch integration, other paths,
long-wait reauthorization, unknown-effect reconciliation, PR/review/sync and
native/exact-archive qualification remain required. The physical-proof component
uses injected source authorities; actual-chain qualification must be reported
separately. No new shared table, default selection or historical conversion occurs.

#### R07 report, finite checkpoint and actual final hook — candidate

The candidate now also registers `session_close_record`,
`session_close_checkpoint` and `session_close_finalize` in the same partial IR.
The record writes exactly session/snapshot/current through canonical content and
metadata CAS, keeping OPEN, the selected owner and unchecked completion fields.
The checkpoint derives a finite latest postimage set from accepted deterministic
business writers. It uses the existing trusted terminal allow-list Git port; the
ordinary three-file session profile is unchanged. Foreign paths refuse. The
actual commit and cache reload precede the final hook.

The finalizer authenticates the original accepted start output and physical
start event/run file. The actual close-session hook consumes that same run; no
caller-selected run ID is supplied. Overall result, nested checkpoint/gate and
required constraint artifacts must succeed. DB modes additionally execute the
selective sync with full fallback disabled; no projection is imported as a
canonical substitute. Only confirmed hook evidence permits the three final CAS
writes of CLOSED, checked gate and snapshot. The closed owner remains selected
for explicit PR orchestration. Unknown effects retain ownership and empty facts,
with no blind hook retry after run consumption.

The focused `verify-standard-session-close-record-fixtures.mjs` takes
`--mode=files|dual|db-only`, `--checkpoint`, `--final-hook`, and the separate
`--checkpoint-fault=grant_after_git` injection. Files components passed 15 checks
through the actual start/close hooks and local Git; their decision/R05 source
capabilities are fixture injections. This is separate from a composed-model
proof with authenticated native R05. The schema metadata fingerprints now allow
null in files and remain required strings when returned by a DB-backed subject.
DB modes, failures, published-model execution/replay/simulation and broader gates
are still pending for this candidate. Other R07 resolution/integration paths,
PR/review/sync, general waits/reconciliation, A1–A10, real native and exact archive
remain required. The standard catalog and ordinary selection remain incomplete.

The first DB-mode component attempts retained unknown effects after the actual
close event. The candidate had added `--constraint-loop-strict` beyond the
existing skill route, promoting canonical warning targets to blockers. The
TARGETED governance check distinguished runtime strictness from warning/error
threshold policy; the adapter now preserves the existing threshold policy and
explicitly rejects blocking, missing or invalid threshold checks. No normative
rule or target is relaxed. Those failed attempts remain retained.

The subsequent complete chain exposed eleven unignored runtime constraint
outputs. The scope matrix already classifies `.aidn/runtime/perf/*` as ephemeral.
The scaffold now ignores exactly those generated telemetry names, and finalizer
preparation verifies that all are untracked and ignored before consuming the
start run. This does not enlarge the Git business allow-list or modify an
existing client's ignore rules implicitly. A db-only checkpoint with no physical
changes correctly preserves HEAD; the component fixture no longer requires an
invented commit or a visible canonical export. These corrections require fresh
DB-mode component proof; they do not retroactively turn the failed runs into PASS.

The DB attempts after telemetry-policy correction reached actual CLOSED CAS
but failed the process-output guard when embedding the raw hook/sync telemetry.
The process IR intentionally admits only safe integer numbers. The finalizer now
retains verified hook/sync summaries and SHA-256 of their complete JSON payloads,
plus the actual event/document/constraint evidence references, rather than
embedding runtime measurements. This preserves the IR vocabulary. The failed
output attempts remain failures, with their local owner retained.

The focused fixture also has `--constraint-policy-fault` (DB mode),
`--final-hook-fault=grant_after_hook`, `--final-hook-fault=suffix` (DB mode) and
`--final-hook-fault=constraints` (DB mode). These inject policy absence, lost
permission, actual SQLite suffix failure or a blocking project-local threshold.
No failure may emit a completion fact, consume the run twice, or release an
uncertain owner. A partial CLOSED artifact is not successful process completion.
The positive path also rejects a changed physical start run before executing
the final hook.

### Local branch integration port, without standard selection (2026-11-03)

The internal `WorkflowBranchIntegration` port is a separate Git effect, requiring
an exact observed source/target plan, explicit write intent and a revalidated host
grant. Its local adapter only fast-forwards a target to the already checked-out
source tip. It preserves source, index and worktree bytes; it runs no checkout,
merge driver, repository hook, configured clean/smudge/process filter or remote
operation. Effective filter configuration is pinned before disabling execution
overrides, and any later configuration change refuses.

One native Git reference transaction compares the old target OID and old HEAD
referent and updates target plus symbolic HEAD. The source ref and index remain
locked while the transaction runs. Other-worktree ownership, clean status,
ancestry, direct refs and unchanged preimages are required. An unavailable Git
symbolic-reference transaction has no sequential fallback. Concurrent external
Git changes still require observation; this port does not claim a universal
transaction over independent worktrees or filesystem writers.

A distinct source/target pair can be read together at the symbolic-ref fence.
The adapter falls back to the individual Git probes when enumeration fails,
warns or omits either exact ref. When the source and target coincide, the HEAD
observation may include the single branch in the same enumeration. A detached
HEAD or incomplete, unavailable or warned enumeration uses the original
commands in their order. Each authority boundary acquires its own observation.

Confirmation requires the exact appended target/HEAD reflog records bound to
the operation and plan, preserved reflog prefixes, source tip, index and worktree
registration. Matching refs alone are insufficient. Lost confirmation or a
revoked grant after the effect remains unknown. Cold inspection may observe the
effect but neither retries it nor grants workflow success or authorization.

Fifteen real-Git fixture checks cover positive/no-op/equal-head paths, linked
worktrees, filter overrides, dirty/staged/untracked changes, divergent/stale refs,
foreign locks, source locking, concurrent target/HEAD movement, lost grant and
reflog mismatch. This adapter is not yet a standard-model operation. Its tests
authenticate no human integration decision, canonical session resolution, PR,
native provider or installed archive. A retained cycle and a closed session do
not implicitly authorize its integration.

### Finite checkpoint before the session R05 (2026-11-03)

`session_preclose_checkpoint` is a separate deterministic mutating operation
between optional promotion and session-close admission. Final cycle/promotion
CAS writes occur after their preceding Git checkpoints. Their legitimate tracked
postimages can still trigger the existing R05 scope-growth refusal. The signal
policy remains unchanged.

The host authenticates accepted terminal closure, its physical checkpoint event,
the canonical OPEN owner and terminal attached cycles. It derives the latest
postimages only from accepted deterministic business writers of this instance and
scope. Parent HEAD comes from the accepted terminal/promotion Git checkpoint.
A fresh grant and exact content/metadata are required; foreign, untracked, staged
or changed postimages refuse. The finite terminal Git port commits and reloads;
the ordinary three-file session profile is unchanged. DB-only with no physical
postimages refreshes its cache without inventing a commit or exporting canonical
state. Unknown outcomes retain ownership and empty facts. Success records
`session_preclose_checkpoint_completed`, keeping `session_close_completed: false`.
It authorizes neither branch integration nor PR and allocates no native activity.

Index readers and writer scopes use the actual producer/installer path `index.md`.
The earlier uppercase reference aliased it on Windows in files mode but missed
the canonical DB row. Tests now preserve the existing canonical index instead of
creating a second uppercase row. No historical-instance conversion or
case-insensitive DB fallback is introduced.

Component proof uses real stores, projections, Git and gating with an injected
source-authority capability: 8 checks per mode and 7 for grant loss after a real
commit. Authenticated host/model composition, native provider and exact archive
are separate evidence; complete standard selection remains outstanding.

### Checkpoint Git hook and filter isolation (2026-11-03)

A configured, executable `reference-transaction` hook exposed a gap in the
checkpoint adapter's no-repository-code guarantee. The regression first proves
that ordinary Git executes the fixture hook and clean filter, then requires
observation, checkpoint and cold confirmation to leave their markers absent.
Every adapter Git call now disables repository hooks; configured clean, smudge
and process filters are disabled before status or diff can execute them.
Configured commit signing remains applicable as previously documented.

The effective filter configuration is observed before execution overrides and
pinned in newly prepared checkpoint plans. Live and cold changes refuse before
dispatch; a cold observation cannot confirm against a different context. The
six existing private v1 plan schemas retain their historical reader shape and
accept the additional filter digest. An old plan without the digest is not
converted or granted fresh execution. This change grants no integration, remote
effect, process completion or installed-package qualification.

### Checkpoint of confirmed session completion for delivery (2026-11-03)

`session_delivery_checkpoint` follows the actual final R07 hook and its three
confirmed completion CAS writes. The host authenticates that accepted result,
the original close event at its retained offset, its preceding checkpoint HEAD,
the selected CLOSED owner and the exact final session/snapshot/current postimages
and preserved metadata. A CLOSED marker alone is insufficient.

The deterministic operation accepts exactly those three paths and an explicit
fresh grant, then uses the finite Git port without replaying a hook, changing
canonical data, integrating a branch or invoking a provider. It makes no cache
freshness claim. DB-only with no physical changes returns completed/no_effect,
keeps HEAD and does not export. Refusals and unknown effects remain distinct;
lost grant after a real commit retains unknown ownership and empty facts.

The component fixture performs the actual start and final close hooks before
this new checkpoint. Its decision/R05 capability remains injected. Twenty checks
per selected configuration include the prior sixteen R07 assertions and four
delivery assertions; they are overlapping coverage, not independent acceptance
criteria. The authenticated model composition and integration/PR tail remain open.

### Explicit local integration after confirmed delivery (2026-11-03)

The partial standard IR now places a separate human
`session_branch_integration_decision` and deterministic `session_branch_integrate`
after confirmed session completion and its delivery checkpoint. Both bindings
are COMMITTING-only and trace to the PR orchestration skill and R03/R07/R08.
The close-session skill still never auto-merges. Retention, promotion and a
CLOSED marker grant no integration authority.

The host authenticates the accepted cycle closure, retained decision, physical
checkpoint event and session delivery chain. It reads the canonical CLOSED
session, its single attached retained DONE cycle, the latest accepted cycle
postimage and metadata. The target is the session artifact's branch, never an
IR-selected ref. The question pins these documents and the actual source/target
refs/tips, delivery HEAD, index, filters, reflog prefixes and other worktrees.
Changed state invalidates the answer. This bounded binding explicitly refuses
additional attached cycles; their resolution remains a required follow-up.

Within a synchronous branch-integration observation, Git resolves the ref OIDs
and lock and reflog path names together. The observation validates each
physical path and reads lock presence and reflog bytes separately. Local push
uses the ref already validated by that observation. Each side of the remote
read and each authorization or transaction fence observes the current state
again.

The new human source and v6 inbox preserve refusal, deferral and cancellation.
Existing inbox readers v1-v5 remain unchanged and no historical record is
converted. Consent emits only a request with no effect. Integration additionally
requires an exact prepared plan, fresh grant, current instance and local effect
owner, then invokes the previously separate actual Git port. Confirmation
requires the operation/plan-bound transaction and unchanged canonical data,
index and worktree bytes. Lost grant after Git remains unknown with empty facts
and retained ownership; neither an observable ref nor cold reopening retries it.

Component evidence separates eleven human/store checks across files/dual/DB-only,
seven authority checks with injected accepted-journal/R07 capabilities, and six
application/Git checks with injected accepted human/closure sources. It retains
the failed output-schema attempts in the qualification record. These components
do not establish the authenticated published-model path, PR admission, native
human/provider identity or installed-archive qualification. Branch-context
re-anchoring, PR/push/review/merge/sync and the remaining standard paths are still
required. Ordinary standard selection and complete_standard_workflow stay off.

### Read-only re-anchor and real PR admission (2026-11-03)

`session_pr_admit` follows the separately confirmed local integration. Its fixed
host reader authenticates that accepted operation and rechecks the canonical
delivery/closure subject. The local Git port must still confirm the original
operation/plan-bound ref transaction, index, filters and worktree registration.
Unknown effects or matching refs without the retained proof cannot admit PR work.

The operation runs the actual reload check without writing its cache, verifies
the session branch and HEAD, then invokes the existing PR admission use case.
Its optional Git dependency defaults to the existing adapter for current callers.
This new host supplies isolated status observation while ordinary ref/upstream
reads stay local; configured clean/process filters cannot execute through a
legacy status call. The final observation rechecks Git and canonical source.

The result only distinguishes an admitted push requirement from an admitted PR
opening requirement. An open/merged/synced metadata marker supplies no external
success proof. The private read-only result allocates no model, updates no
canonical artifact, writes no cache and performs no remote operation. No public
CLI flag, old default admission behavior or historical process reader changes.
Actual push, PR creation, checks/review/events, explicit merge and post-merge
reconciliation remain separate required ports and effects.

## Local session push component

The explicit partial model can continue its accepted PR admission through a
separate session_push operation. The trusted host supplies the transport
capability; authored IR selects neither a destination nor executable commands.
The current transport qualifies a local bare Git remote only. Its plan binds
session, admission source, local head/material and observed remote tip to the
exact grant. It requires a proven fast-forward and exact remote-tip CAS, then
observes the actual remote ref. Equal head is a read-confirmed no-effect path.
No upstream metadata or PR marker substitutes for that observation.

The existing process operation journal owns this intent/result and the existing
local effect owner fences cooperative callers. Timeout, lost permission or an
unconfirmed postcondition after attempted push stays unknown with the owner
retained. It grants no retry or remote merge. This is the existing L2/L4 effect
protocol, not a new durable concept or a claim of general effect reconciliation.
The production GitHub transport and complete composed/native/archive evidence
remain separate work.

## Explicit PR creation and recovery

session_pr_open consumes a signed, accepted session_push result and revalidates
its canonical admission/integration chain and actual remote head. A host-supplied
provider capability fixes the repository, executable and authenticated transport;
the IR supplies no endpoint, command, credential or self-authorized result. The
exact grant binds the source, both branches, remote tips and provider plan.

The GitHub adapter enumerates matching PRs completely within fixed bounds. An
exact open non-draft PR is recovered without POST. Closed, merged, ambiguous and
draft results require separate decisions. New creation is re-observed against the
same repository/head/base. GitHub creation has no expected-head CAS; a race,
timeout or lost authority after attempted creation remains unknown, with the
existing owner and journal retained. No automatic retry is supplied. The open
fact establishes neither review/check admission nor merge consent. The REST
transport double is distinct from real GitHub and archive/native qualification.


## Canonical PR lifecycle successor postimages

session_pr_record is separate from remote PR creation. Its trusted authority
follows accepted PR/push/admission/integration/delivery/closure receipts, checks
physical closure events and re-observes the exact open PR. Original delivery
hashes remain historical evidence. Before its own effect the writer requires
those exact canonical content and metadata preimages. It then CAS-writes the
session, CURRENT-STATE and snapshot, retains CLOSED, records review pending and
returns its own successor postimages. It changes no Git ref/index or remote.

The original closure reader is not relaxed to accept changed bytes. Later
checkpoint/push/review must consume the explicit successor receipt. A failed
second write, failed projection or lost authority is unknown, with the owner
retained and no lifecycle completion fact. DB-only changes no physical export.
This is a transition within the existing session and operation-journal concepts,
not a new independent authority, merge permission or completed PR skill.

## Checkpoint and push of the canonical PR successor

session_pr_checkpoint consumes the accepted session_pr_record receipt, its three
new content/metadata hashes and the authenticated historical closure chain. It
uses the bounded Git checkpoint port on the session branch. The original
readSessionDeliverySource remains strict. The successor is a separate authority
path; CLOSED/open markers and predecessor hashes cannot substitute for it.
DB-only preserves physical files and HEAD when no physical postimage changed.

The common operation disposition can adopt a confirmed original checkpoint
return from a signed dispatch v2 capsule after the owner has terminated and its
matching local lease is recorded as released. It rechecks the accepted PR
successor, exact commit parent, operation/plan trailers, changed blob bytes and
modes, and the reconciled index and worktree. Multi-path mode reads share one observation
per immutable commit tree within that boundary. Ambiguous samples use the
original per-path Git reads, and each blob and mode still has an exact
postcondition. The return and its evidence hashes must match that proof. A commit by itself, an absent return, an active owner or
an unconfirmed output remains UNKNOWN. The disposition and receipt acceptance
require their own current scoped authorizations and fenced CAS. They reuse the
original output and do not authorize another checkpoint or a Native allocation.
The scaffold excludes the two private disposition record directories from Git
status, just as it does for the dispatch journal and the local resource fence.
Existing projects need the corresponding scaffold rules before they can
dispose a checkpoint while preserving the clean Git postimage.

session_pr_update_push consumes the accepted successor checkpoint and freshly
observes the exact existing PR and remote tip. It uses the host-owned push port,
then observes the same PR at the new HEAD. Repository, PR, head/base branch,
base SHA, title/body and destination identity stay bound. Review and checks are
pending for the confirmed delivery SHA; no approval or check on the prior SHA
is inherited as acceptance. Loss of authority after an attempted effect remains
unknown with the owner retained. Production GitHub push and review/merge/sync
ports require their own later qualification.

The source author now emits required contract_version literals from the registered
input contracts into the authored IR. The interpreter still resolves exactly the
stored expressions and rejects missing or wrong versions before dispatch. It does
not repair historical models or insert a version while reading. The pure boundary
fixture exercises the published expressions through the actual reducer and input
resolver; its predecessor receipts are synthetic and prove no service effect.

## Host-pinned authenticated GitHub push transport

The host may supply github-https-git.v1 separately from local-bare-remote.v1.
Both private push plan schemas add this profile without converting retained
plans or changing the local profile's meaning. A production capability pins
Git and gh executables, repository node ID/name and authenticated actor node
ID/login. It obtains a credential via [gh auth token](https://cli.github.com/manual/gh_auth_token),
uses fixed read-only identity/ref endpoints and requires the repository's push
permission before a network effect. The IR supplies none of these capabilities.

The adapter keeps credentials out of arguments, files, plans, receipts and
errors. Git receives the HTTPS header through its child environment using
[--config-env](https://git-scm.com/docs/git). Redirects and credential helpers
are disabled. Preview observations run outside any checkout. The granted push
creates a dedicated bare transport repository with only an alternate object
store pointing to the observed local objects. It cannot read checkout URL,
credential or scoped HTTP configuration during transport. This preparation is
an explicit local resource of the already journaled push, not a new authority.
Its closed github-push-preparation.v1 manifest records bounded execution
metadata only. The resource path is deterministically correlated to the host,
branch and target HEAD. Confirmed completion removes that exact resource;
an unknown effect retains it and blocks another dispatch for the same head.
General reconciliation remains a separate requirement.

The adapter proves local ancestry, uses an exact remote tip lease, then
re-observes Git and authenticated API refs and identities. A changed actor,
repository, tip, local context or grant cannot become a confirmed delivery.
Transport errors after dispatch remain unknown. Neither the transport factory
nor its offline doubles qualifies actual GitHub execution, a complete standard
workflow or an installed archive. Real remote use still requires an explicit
authorization for its actual destination and revision.

### Exact-head PR review evidence, 2026-11-03

The private `session_pr_review_observe` binding consumes the accepted
`session_pr_update_push` receipt and reauthenticates its causal checkpoint,
canonical successor postimages and current local/remote Git head. Its host-only
review capability observes the expected repository/PR/head/base identities,
review authors and revisions, check app identities and legacy status creators.
Two complete identical collections are required, since PR metadata alone does
not fence same-head check reruns or review dismissal. Fresh thread observations
are retained separately and reread around the review/check collection.

This deterministic operation performs no model call or business write. Its
signed output establishes only evidence availability and pending triage. It
does not approve checks, finish the pr-orchestrate skill, accept unresolved
threads, authorize merge or infer a human decision. Stale snapshots, changed
collections and unavailable providers remain blocked with no facts. The common
IR groups PR delivery in a sequence to preserve the existing children bound;
no engine limit or historical reader is widened. External inbox authentication,
actual triage, explicit merge and post-merge synchronization remain required.

The direct native launch fingerprint also enumerates both review readers, their
schemas, the review authority/operation and the common standard-operation
contract registry. Binding hashes continue to cover their implementation bytes;
the direct pins separately reject a changed distributed reader at launch. The
model49 observation run retains its original314-file launch fingerprint. Its
explicit successor uses325 direct files and a new model/source revision, without
converting the running or retained instances.

### Cancellable observation transport prerequisite, 2026-11-03

The explicit asynchronous GitHub reader interfaces consume the same fixed
query, pagination and validation protocol as their retained synchronous v1
interfaces. Their host transport uses asynchronous direct subprocess I/O,
without a shell or model, and propagates an AbortSignal to each request. Abort,
deadline and output overflow discard buffered output and wait for the direct
child's close before returning. Per-observation deadlines are not renewed by
page boundaries. An inbox timeout cancels the source; the inbox neither captures
a late response nor emits a successful event. Caller cancellation also reaches
capture and source verification.

This transport capability is host code, never authored IR or credentials in
JSON. It is covered by binding implementation hashes and direct launch pins.
No durable concept or contract version changes here. The existing signed
control inbox remains the retention authority. Its timeout return does not
itself certify subprocess closure: the transport's close is tested separately.
Direct observation subprocess closure does not qualify the general native
process-tree reconciliation or long-wait reauthorization protocol. Provider
authentication, durable PR-specific event delivery and actual triage remain
separate requirements.

### Complete PR review content prerequisite, 2026-11-03

The explicit `github-review-evidence.v2` content reader retains complete review
bodies in bounded Unicode chunks and checks their digests. Body bytes participate
in the two identical complete collections, including when HEAD and provider
timestamps stay unchanged. A body above64KiB, aggregate bodies above1MiB or a
missing body refuses; evidence is never shortened to fit. The separate
`github-pr-observation.v2` reader requires exact head/base/branch identities and
retains comment actor node IDs alongside login/type, complete bodies and
revisions. Deleted actors remain null. Historical v1 request/output schemas and
reader envelopes retain their original shape and meaning.

The new `session_pr_review_content_observe` deterministic binding reuses the
accepted successor-push/checkpoint authority and the shared observation
implementation. Its closed output embeds the explicit v2 reader contracts.
The candidate common IR selects this binding at its existing observation leaf;
the historical observation binding remains registered. The host supplies the
content capabilities; IR data cannot substitute a reader or downgrade content
to headers. No provider call occurs during preview. Complete text availability
still establishes only evidence availability and pending triage. It neither
accepts checks, classifies findings, replies to/resolves threads, finishes the
skill nor grants merge authority. Durable PR-specific delivery and actual triage
remain required before those outcomes can be claimed.


Query-field reference: [GitHub GraphQL pull requests](https://docs.github.com/en/graphql/reference/pulls#pullrequestreview)
for review body/author/revisions and PR base OID; this documentation lookup is
not a live-provider qualification.

### Application observation cancellation, 2026-11-03

The application PR observer forwards its caller's AbortSignal to all four
provider collections and both confirmed-head reads. It checks cancellation
before and after those reads, so a source that returns after cancellation
cannot publish evidence availability. The review authority also forwards the
signal to its checkpoint and push inspectors. The operation host exposes this
signal for review dispatch and human capture. A blocked observation retains no
success facts. No historical contract or reader is converted.

Human decision capture combines its internal five-second timeout with the caller
signal for both read and verification. Caller abort and timeout retain distinct
reason codes; neither can persist a late decision. These callbacks remain host
capabilities, not authored executable data. Synchronous Git/checkpoint readers
cannot be interrupted while they occupy the JavaScript thread. Propagation is
therefore not proof of an end-to-end inbox deadline or general process-tree
closure. The subprocess transport's independent close evidence stays separate.

### Explicit durable PR content capture, 2026-11-03

`process-control-inbox.v2` retains a `process-pr-review-payload.v1` containing
the authenticated provider event and complete v2 review/check/thread observation.
The event binds repository, PR number/node ID, head/base OIDs and branches,
provider revision, time and actor node ID/login/type. The source claim binds
that entire payload to the exact request, scope, instance and occurrence. A
trusted event port must authenticate the actor and current event revision;
JSON or a content digest cannot do that. A trusted canonical context port binds
the current request and accepted update operation. The application observer
collects complete content through its host provider capability. Verification
rereads the event around a fresh complete collection and compares content
digests, so same-head edits or a changed event cannot wake the occurrence.

Capture uses the explicit `pr-review-content` kind and `readReview`/`verifyReview`
ports. Generic claim capture retains its v1 protocol. Existing v1 records and
human inbox v1-v6 remain unchanged and acquire no inferred payload. V2 source,
event and full content are signed and CAS-persisted before reducer delivery;
acknowledgement follows the canonical event. A conflicting duplicate cannot
replace a captured payload. A missing acknowledgement is repaired against the
authenticated canonical event without another provider read or repeated event.
New captures refuse events older than five minutes. A retained signed capture
may outlive that window only with fresh current-event authentication and complete
content reobservation. This delivery grants no new native budget or effect right.

This is a version of the existing `process_control_inbox` concept under its
trusted delivery host, physical-project/occurrence scope, no-purge retention,
canonical files/configured-runtime authority and required dual projection rules.
There is no new shared table, implicit migration, replacement of v1, automatic
db-only export or source event polling. The source factory composes host ports;
its fixture event authentication does not qualify a live webhook/provider or
native human identity. The candidate standard graph still needs its PR wait and
triage route. Persisted content alone neither resolves findings nor accepts
checks, finishes the skill or authorizes merge.

### Standard PR wait and signed-content consumption, 2026-11-03

The next candidate standard revision explicitly selects an external event after
the accepted full-content observation. The host composes its review control
source from provider event capabilities and its own accepted operation lookup,
current request, successor authority and application observer. A supplied IR or
event port cannot provide canonical context, an update receipt or an observer.
Claim-only capture cannot wake this standard occurrence. Other historical
control models retain their version-specific readers and explicit capture kind.

After canonical delivery, a deterministic read-only consumer identifies the
unique accepted event for the exact accepted update operation. It verifies the
signed v2 inbox and its retained delivery checkpoint, authenticates the current
event around a fresh complete application observation, then retains the exact
payload as the input to triage. A changed head, base, content or event revision
blocks consumption with empty facts. The existing operation journal authenticates
the resulting output; no new governed concept, table, implicit projection or
migration is introduced. Cancellation is propagated through mixed dispatch too.
Synchronous Git readers retain the previously documented preemption limitation.

This consumer does not classify findings, accept checks, reply, resolve a thread,
complete a skill or authorize merge. The partial catalog remains incomplete and
ordinary standard selection is still outstanding. Fixture grants and event
principals remain fixture evidence, separately from live provider identities.

### Authenticated source selection for native PR triage, 2026-11-03

The candidate JSON now selects `session_pr_triage_select`, an independent
read-only `session_pr_triage` activity and `session_pr_triage_evaluate` after
signed-content consumption. Selection authenticates the latest accepted receive
operation, reauthenticates its event around a fresh complete provider observation,
then binds that exact retained payload and current product hash in its signed
operation output. No caller or authored IR can supply a source body or provider
capability. Deterministic selection/evaluation and external waiting allocate no
model session themselves.

The worker reconstructs its standard authority without a provider. It resolves
the exact accepted selection from the common IR input binding, verifies the
accepted receive output and current physical head/branch/product, and retains a
complete typed context. The native result includes the report, context and
observed post-turn product as authenticated owned evidence. Evaluation resolves
the same input against the actual pre-assignment journal prefix with the common
reducer, verifies native producer/configuration and exact context/product, then
reexecutes source selection through the host's actual provider/event capabilities.
Same-head content edits, changed event revision/base/head, foreign source and
product changes refuse successful classification. Old instances retain their
original model and pins; there is no pin repair or implicit conversion.

Every supplied review and thread comment is covered exactly once, including
outdated comments. An empty thread, missing actor or empty body remains uncertain.
Each classified finding retains technical rationale, its exact body reference
and supplied product evidence. Valid findings retain a required correction;
invalid findings retain a proposed technical response. Review-level findings
also retain response obligations. Uncertain results block with empty routing
facts while preserving all dispositions and pending obligations. Successful
classification records only findings/correction/response routing facts. It never
confirms a reply, resolution, physical correction, fresh checks, skill completion
or explicit human merge consent. Those subsequent operations and full R08
qualification remain outstanding. This uses existing operation/native records
and their concept policies, with no new table or shared coordination surface.

### Candidate canonical correction reopening through the operation host, 2026-11-03

The fixed operation host now composes the correction-source authority from its
authenticated accepted-operation reader, triage reevaluator, signed delivered
control inbox, current event verifier, product observer, complete provider reader
and local/remote Git inspector. Authored IR supplies only the accepted triage
operation identity. The host dispatches the exact reviewed three-postimage plan
under its normal signed preview/intent/grant/result protocol and the existing
local owner, metadata-preserving CAS and projection fences. The input, plan and
output dispatchers and both direct implementation closures include this route.

After a completed triage with corrections required, the candidate IR selects
`session_pr_correction_reopen`. This explicitly reopens the same CLOSED session
owner, preserves the full closure report and completion bodies as history and
resets the closure gates. Active cycle stays none. An uncertain classification
still blocks at triage. The alternate branch records no reply, resolution,
merge consent or completed PR skill. The next admitted correction cycle, frozen
plan, readiness, IMPLEMENTING branch, fresh checks and causal delivery are
separate required work. Reopening itself grants no product-write permission.

The actual SPEC R03/R04/R07/R08 requirements and packaged `pr-orchestrate`,
`start-session` and `cycle-create` procedures govern that continuation. The
explicit correction procedure belongs to PR orchestration; the diagnostic
session-start hook still cannot reopen a session. No existing admission is
weakened. Component tests and synthetic routing do not qualify the composed
host path; the versioned correction driver must establish signed producer and
canonical writer composition separately. Ordinary entry remains unchanged and
`complete_standard_workflow` stays false.

### Read-only observation of an interrupted corrective reopening

The internal STANDARD host can observe a returned UNKNOWN reopening after
expiry when the signed dispatch reports all three planned postimages. The
instance prefix, original operation, terminated process, signed owner,
physical lock and held canonical fence must agree. The writer's existing Git,
canonical metadata and projection checks apply to the three postimages.
Fresh provider observations must agree with the original correction source.
The observation preserves the UNKNOWN receipt and the resource owner. It
provides evidence for a separate disposition under current authority.

### Retaining a retired corrective-reopening lock

The resource primitive archives the original lock by an operation-scoped name
under the same private runtime directory. It requires the transferred local
artifact fence and a synchronous permit from the owning disposition. The
archived witness binds the original bytes and stable file identity. The move
may change the filesystem's change timestamp. The original signed dispatch
retains its exact pre-move identity, original fence and UNKNOWN outcome.
Cold retries require a known transfer and refuse missing, foreign or duplicate
witnesses. The operation disposition profile uses the existing canonical
control and audit stores. It binds the original UNKNOWN result and the
three postimages to a distinct confirmation. A new owner can resume an exact
transfer recorded in a signed control intent. A pre-archive audit preserves
the selected receipt across a process exit after the move.

The current provider must authenticate the same subject before transfer,
archival and receipt admission. The plan preserves its selected provider
observation, including its temporal digest. Later authenticated collections
must confirm the same stable subject. The host obtains a separate current
grant for the disposition and its acceptance. Provider requests for receipt
admission run under the fence outside the bounded reducer callback. That
callback checks the retained admission, current fence and exact local
witness. The original UNKNOWN and dispatch remain immutable. The new receipt
opens the existing corrective checkpoint after acceptance.

The ordinary entry issues two exact actions. A protected local operator
grant binds each explicit execution to its action kind, instance, scope,
subject and current host trust. The disposition action can write a second
receipt while the process remains waiting. A later acceptance action binds
that receipt and current journal and advances the reducer under its own
grant. Neither preview starts Native or writes canonical state.

### Missing checkpoint acknowledgement, released local owner, 2026-11-04

The checkpoint component has a retrospective observation path selected by the
fixed host's `reconcileCorrectionCheckpoint` method. The caller selects only an
operation identity and explicit receipt write. The host authenticates the saved
dispatch and preview, requires its unchanged canonical waiting intent, verifies
the original grant again and uses CAS to fill a missing signed receipt. It
preserves the original preview, intent, grant and dispatch owner. A competing
receipt wins through CAS; the observer never invokes commit or repairs an index.

The witness is the existing exact metadata commit: original parent, operation
and plan trailers, finite changed paths, exact blob hashes and file modes, clean current
index/tree and unchanged accepted reopening postimages/metadata. A fresh
provider observation still binds the original remote head. Current process,
dispatch and source are checked around asynchronous authority observations.
The effect preview's age is historical evidence, not permission to dispatch an
expired plan. The original grant must still be authorized; no grant, native
budget or TTL is renewed. A zero-effect/db-only plan has no operation-specific
commit witness and is not recoverable through this path.

This first case requires no pending local effect owner. It cannot clear an
uncertain owner's lock or replace a receipted unknown/refused result. General
unknown-effect recovery remains required, including authenticated proof that
the prior owner and resources closed before any finalization; missing proof
retains waiting/refusal. Component fixture HMAC/Git observation and negative
generic-host tests do not prove positive recovery through the full correction
producer/host chain. Ordinary entry and complete-workflow status stay unchanged.


### Public corrective-checkpoint observation, 2026-11-17

The ordinary entry routes an already-dispatched corrective checkpoint through
the existing exact `dispatch` action and fixed retrospective observer. Before
offering a new confirmation it freshly obtains the signed two-sample original
process observation. An active or unresolved original remains a read-only wait.
Explicit application reobserves the owner and current journal before obtaining
the existing operation grant; elapsed age supplies no ownership evidence.

The observer retains its exact commit/provider/postimage checks and common
journal CAS. It neither commits Git nor rewrites the original dispatch capsule.
An earlier UNKNOWN result remains immutable. Ordinary receipt acceptance follows
the new confirmation; an already-retained confirmation needs only acceptance,
without another result append. A staged checkpoint keeps its first normal
dispatch. Refused permission or an unconfirmed witness never falls back to that
business dispatch. Cancellation stops before a new owner observation or writer.

This adds no action version, JSON capability, persistence store or Native grant.
Constructor-port fixtures establish the entry routing and refusal behavior only;
actual process death, Git witnesses and public composed recovery require their
separate runtime evidence. The historical 2026-11-04 component scope stays intact.

### Owned canonical correction observation

Push admission remains a clean-checkout observation. During correction reopening,
the fixed host instead supplies a distinct read-only `observeOwned` capability.
It accepts a trusted component callback, never a JSON cleanliness assertion or
caller-authored path allowance. The component proves the exact plan, current
instance/accepted prefix, active owner and canonical metadata/physical prefix
before and after remote/provider reads. The writer rechecks authorization after
those asynchronous reads before each synchronous CAS. Lost freshness after a
partial write retains UNKNOWN and its owner. Each intermediate Git sample reads
and validates the canonical instance through the reducer for prefix equality.
The surrounding component checks authenticate the full history before and after
the provider read. The final check still authenticates receipts and enforces
authorization, ownership and exact postimages before a CAS.

The correction checkpoint derives its observation scope from the authenticated
accepted reopen plan/output/postimages, including read-only cold preparation.
Its explicit Git effect and retrospective commit witness remain separate.
DB-only creates no physical projection or Git witness. Existing grants, receipts,
instances and unknown outcomes are retained; no historical instance is converted.
The source-installed real-port fixture preflight uses a synthetic authenticated
triage and fixture provider transport, and cannot establish the production native
producer/dispatcher or whole standard workflow. See the current plan and testing
guide for its required three-mode matrix and remaining qualification.

### Correction business-plan validity

The 2026-11-11 decision supersedes the earlier reopen and correction-checkpoint
preparation-age restriction: it had no established justification and added
complexity to project progress. An original old plan may apply when its current
accepted source, protected provider observation, process prefix, grant,
canonical metadata and exact product/Git preimages still match. These checks
remain before effects and after awaited observations. Missing intent or
authorization callbacks, bad hashes and malformed timestamps still refuse
before ownership. Timestamp validation is independent of elapsed age.

A real lost grant or confirmation after partial canonical or Git effects keeps
UNKNOWN, the exact owner and the prohibition on replay. Historical expiry
receipts and their explicit same-subject recovery reader remain readable; they
do not require a new effect to expire. Direct application-port proof remains
separate from signed dispatcher/mixed-host continuation, genuine actors and
the installed archive.


### Accepted correction-cycle continuation

The accepted human correction request can enter the ordinary cycle initializer.
A fixed private input selects only the decision and a new corrective cycle.
The host authenticates the decision/checkpoint/source and proves the current
checkpoint, ordinary admission and continuity before changing its branch.
Provider, signed event, product and actual remote-ref observations remain fresh
through the transition. The initializer passes a lexical capability to verify
its own held owner; JSON cannot supply this capability. The remote-only reader
retains configured transport/authentication/ref validation and never pushes.
Local branch changes require separate exact HEAD/index/postimage checks.
UNKNOWN preserves its owner and has no positive fact. The final metadata fence
runs after awaited provider/authorization guards, compared
against the hashes returned by the actual CAS writes. Context refresh uses the
same final fence. Competing classification changes cannot confirm an effect
merely because artifact content is unchanged. Initialization leaves
DoR NOT_READY and scope unfrozen; the published subsequent planning, readiness
and IMPLEMENTING entries retain their original authorities. Their source
connection does not qualify the whole journey, authentic human/native execution,
correction work, new-HEAD validation/reclosure or causal delivery.

The correction branch now continues from its own IMPLEMENTING entry through
ordinary task selection, work, actual validation, progress, final verification,
independent audit, human cycle closure, terminal checkpoint, R05 and finalization.
Every operation/activity has its own correction occurrence and consumes the new
cycle's accepted authorities. Source composition is not execution evidence.
Session reclosure must preserve prior closure bodies and establish a fresh
causal delivery; those adapters and their whole-journey qualification remain due.

### Corrective PR redelivery source continuation, 2026-11-04

The candidate correction branch continues after its fresh session integration
through a distinct `session_pr_redelivery_push` binding. Its closed private
input selects the accepted integration and admitted correction-cycle operations.
The host authenticates their current canonical closure, physical integration,
original PR request and previous accepted PR HEAD. It uses the same exact-plan,
explicit-grant, local-owner push algorithm as the initial update, with separate
contracts and unchanged legacy readers. Old checkpoint postimages are historical.

Fresh content observation, provider-event waiting/receipt and native triage have
separate correction occurrences bound to this new update. Review and checks stay
pending; no previous approval or merge consent transfers. The source route ends
at pending effects after fresh triage. Repeated correction choice, technical
responses/resolutions or explicit exception, fresh genuine merge consent and
post-merge synchronization still require completion and qualification.

Source wiring and injected component checks are separate from an executed new-C2
journey and the production-dispatcher UNKNOWN chain. The entire L1-L8/A1-A10
acceptance remains incomplete, ordinary entry unchanged and
`complete_standard_workflow=false`. Genuine human/provider/native/OS, configured
PostgreSQL and the exact installed package remain separate NOT_RUN evidence.

### External merge observation at the pending PR effects boundary

Both STANDARD delivery paths now bind a deterministic read-only observation
to their own accepted triage operation. The host authenticates the latest
update or redelivery, selected and received review content, and delivered event.
The fixed GitHub query rechecks repository and PR identity, HEAD and refs. A
merge proof requires a consistent commit and parent inventory, with the
accepted pre-merge base as the first parent and the accepted HEAD as the second
when present. The observed base-branch tip is separate from both the pre-merge
base and the merge commit. The query alone supplies no ancestry proof for that tip.

An open PR produces a deferred receipt. Closed without merge, ambiguous or
changed evidence, and invalid authority produce blocked receipts. A matching
merged PR yields a deferred receipt carrying the factual observation and no
routing facts. It can be observed again through the same occurrence with a
new receipt. A fresh required correction defers before calling GitHub. This
route needs a separate accepted R08 effects-and-verification result for the
current HEAD, including replies/resolutions or documented exceptions and
impacted validations, before it can advance. Explicit consent and AIDN merge
effects are separate, as are R09 fetch, divergence and reconciliation.

### GitHub capabilities in the shared STANDARD entry

The ordinary CLI and console use the same STANDARD host. An operator opts in
by provisioning `<identity>.github.json` and a physical `<identity>.github/`
gh configuration directory under the existing protected
`AIDN_STANDARD_HOST_HOME`. The identity is the same hash as the host key file,
over the physical target path (lowercase on Windows) and instance ID. The
closed `standard-host-github.v1` manifest contains `contract_version`,
`target_root`, `instance_id`, `repository` (`host: github.com`, `owner`, `name`,
`node_id`), `actor` (`login`, `node_id`), and the `git` and `gh` executable
pins (absolute physical `path` and `sha256`). The worktree must have exactly
one effective HTTPS `origin` URL for that repository, with optional `.git`
suffix. A push URL or URL rewrite is ambiguous and refuses. The manifest and
profile are provisioned independently of the checkout and native writable roots.

The entry binds the host selection into the exact action digest. The existing
push and PR-open plans also bind it, including the actor, executables, Git
binding and transport profile. An exact initialization authenticates the
configured actor and repository before creating an instance. Subsequent reads
use the fixed REST or GraphQL adapters with the same verified credential for the
provider operation. The GitHub push adapter retains its own identity, push
permission, ancestry and exact remote-ref lease checks. Transport rechecks the
protected configuration, binary pins and repository binding. Ambient Git and
GitHub credentials, proxy and executable selection are excluded from the child
environment. Credentials are kept out of the action and operation evidence.
Provider initialization and reads grant no push or PR creation. Existing effect
admission and authorization still apply.

The identity handshake checks the manifest, credential files, executables and
checkout before the token request and after each transport response. Each
response check also fences construction of the next fixed identity request in
the same synchronous continuation. Other observations and the mutation send
retain their own fresh transport checks.

An absent manifest preserves local STANDARD behavior with unavailable provider
ports. Replay and simulation need only retained history. They skip the provider
configuration and contact neither provider nor credential source. An external
merge read is available to the operation host. An optional exact `reviewer`
object in `standard-host-github.v1` pins `login`, `node_id` and `type` (`User`
or `Bot`) independently of the transport actor. An unconfigured reviewer
leaves both review waits without a dedicated event source. With the pin,
`--control-source` supplies the opaque GitHub review node ID for a fixed
authenticated GraphQL query. Both `sessionReviewEventPort.readEvent` and
`verifyEvent` read GitHub. The source checks a submitted, visible review and
its author, commit, repository, PR and branches against the latest accepted
update and review-content receipts. It verifies the review revision against the
complete captured collection before signing or delivering the v2 inbox entry.
The existing five-minute capture window is measured from submission.
Each capture or verification groups its fixed read queries under one
authenticated credential, with the checkout binding checked before and after
the group. Profile, credential and executable checks still fence transport.
Formal review events retain their five-minute submission admission window.
The separate v2 Codex summary event accepts only a visible, versioned
completed/no-findings IssueComment on the exact full head commit. Its configured
Bot node ID and type are mandatory; the REST `[bot]` suffix is normalized only
when comparing the Bot login to GraphQL. A prose receipt, abbreviated commit,
pending result, code finding or nonempty security finding is not sufficient.
An edited summary must also name that same Bot as its latest editor; missing
edit metadata or a human edit of a bot-authored comment refuses.
The original comment body and times are preserved in the signed payload, with
no synthetic PullRequestReview or approval. This completion evidence reaches
Native triage alongside the independently collected formal reviews and threads.
Summary event identity includes its node, head and revision: a later result on
the same provider comment cannot overwrite an earlier capture or alias its event.

The summary can predate a cold receiver. Its currentness is established by a
fresh authenticated provider reread and exact revision equality, including
reverification after content collection and on retained delivery. Publication
times are never renewed. Review and external-merge capture and verification each have a fixed
60-second aggregate I/O bound, including cancellation; other control claims
retain the five-second bound. Existing transport, content-size, scope, CAS and
business authorization checks remain. The summary alone grants no merge.

Reverification of a delivered capture uses the signed original subject and
content. A merged PR requires a complete provider merge proof, the original
base as first parent and a merge at or after the captured observation. The
current base tip stays a separate provider value. Missing or ambiguous proof
refuses. Both named waits continue to require the dedicated channel. R08
reply/resolution or documented exception, separate human consent and merge, and
R09 fetch/divergence/sync remain outstanding.
`complete_standard_workflow` remains false.
The observer uses the existing operation journal and establishes no new
canonical PR lifecycle state. Historical readers and scope remain versioned.

The shared initial/corrective push port rechecks its source and current instance
after the final awaited authorization. A changed context after an actual
push retains UNKNOWN, empty positive facts and the effect owner. This component
refusal is separate from the production dispatcher acknowledgement-loss chain.

The correction reopening and local push adapters may retain a scope-bound Git
capability while repeating its fresh inspection at every existing guard. They
retain no observed ref, status, metadata or authorization across an await. An
effective filter change is refused against the original capability context,
including before an effect. Equal source/target references may share a read
inside a single synchronous inspection. The five-minute plan TTL and all effect
ownership, postimage, grant and UNKNOWN semantics remain unchanged. This cost
reduction requires separate qualification; a timed fixture is not the composed
production-dispatcher recovery or entire standard acceptance.

A separate disposable Git counterexample exposed the first retained-port
candidate's stale physical binding after gitfile redirection. A retained port
now resolves the checkout, physical gitdir and index again at each inspection,
compares the original binding, and refuses a change without rebasing it.
`verify-retained-workflow-git-binding-fixtures.mjs` covers same-HEAD/content
redirection to a different index for both checkpoint and branch ports, repeated
refusal and a separately constructed fresh port. Earlier component/timing
results on `2c3171de` do not qualify this correction. Its retained projects and
any terminal PASS remain scoped to that earlier source.

### Human-reviewed corrective cycle candidate, 2026-11-04

Private correction review input/plan/question, human decision and decision output
v2 bind the proposed cycle ID, title and objective to the current checkpoint
subject. The signed decision inbox v8 retains the explicit v2 source. The
initializer refuses substituted fields before ordinary admission or effects;
the published IR derives them from the accepted human operation output.
Historical v1/v7 readers remain explicit, without conversion. A proposal grants
no product permission, DoR, IMPLEMENTING phase or success. Refusal, defer and
cancellation retain empty positive facts. General mode/cycle/topology choices,
repeated corrections and the complete C2 journey remain unqualified.

The targeted decision/inbox and composition suites cover these boundaries. The
real-port correction-cycle suite selects `--decision-v2` separately in each
`--mode=files|dual|db-only` run. Its accepted-operation/provider/human capabilities
remain doubles. Component evidence cannot establish the production dispatcher
UNKNOWN chain, genuine human/native/provider/OS, configured PostgreSQL or exact
installed archive. Exact-source results remain pending at this source change.

### Human-selected new corrective cycle, 2026-11-04

Correction review v3 carries the current checkpoint subject and a digest of the
canonical cycle inventory, including metadata in database modes. It offers no
caller-supplied candidate. The authenticated v3 human source selects the new cycle
ID, title and objective; signed inbox v9 retains those values and their hash.
The published IR obtains initializer fields only from that accepted output.
An existing cycle number, field substitution, stale inventory or legacy answer
cannot authorize the new occurrence. Refusal, deferral and cancellation carry
no selected cycle or positive facts. V1/v2 and inbox v7/v8 remain readable without
conversion. Ordinary admission, continuity, plan freeze, DoR and IMPLEMENTING
remain mandatory. The PR correction authority requires a new corrective cycle;
startup selection of an existing cycle is a separate outstanding route.

The decision/inbox suite covers v3 subject/selection and cold FILES/DUAL/DB-only
reads. The real initializer suite selects `--decision-v3` separately per mode,
with accepted-operation/provider/human fixture capabilities. Source wiring and
these components do not establish repeated correction, the full C2 journey,
genuine human/native/provider/OS, configured PostgreSQL or exact installed
archive behavior. The qualification record separates terminal component results
from pending business journeys.

Qualification with an injected fixture clock is offline expiry evidence only.
Actual wall-clock expiry and genuine Native/Human/resource closure remain unproved.


### Provider read-back for R08 review effects

The protected STANDARD GitHub host exposes a dedicated read-only port for
current review threads. Its fixed query retains each comment's reply target,
publication timestamp and state, visibility, immutable author identity and body
digest alongside the thread resolution state. It reuses the existing bounded
pagination, exact PR/head/base/ref fences and pinned authentication. This view
requires an open non-draft PR whose head repository matches the protected
repository. The private github-pr-observation.v3 envelope leaves both historical
observation versions and the delivered review inbox payload intact.

Both published STANDARD paths now verify the accepted triage before merge
observation. The verifier authenticates the delivery, accepted triage and
current update receipts, then compares two thread observations and a fresh
review inventory for the exact open PR, HEAD and base. It checks unchanged
original comment material. Each invalid inline finding requires a unique
visible submitted reply to that comment, from the configured GitHub actor and
with the accepted response body, published after the review and triage fence.
Every observed thread must be resolved. A successful receipt binds the exact
subject, time interval and proof digests to the accepted triage and update.

With no accepted review threads and no triage dispositions, each of reply
selection, resolution selection and effect verification may authenticate the
GitHub actor and repository once for its own read sequence. Each sequence
still brackets a fresh review inventory with two thread observations. The
protected host checks its manifest, profile, credentials, executables and
repository at each transport boundary. The reader expires when that sequence
ends. A later operation, write or merge cannot reuse this authentication.
A change to the review still stops progression before merge.

An outstanding correction, missing provider, absent reply, unresolved thread,
unsupported top-level reply or changed review keeps the occurrence waiting.
A provider or local authority refusal yields a blocked receipt. The existing
merge observation follows accepted verification and still cannot advance past
the merge boundary. The deterministic verifier performs provider reads only
and issues neither consent nor check acceptance. Provider writes, documented
exceptions, refreshed triage routing, consent, merge and post-merge
reconciliation remain separate work.

### Shared PR review continuation

The shared post-merge suffix owns a separate local source-checkout operation
before the remote transfer. Its exact grant binds the accepted merge receipt,
repository, session and source references, their observed tips and clean index.
It can return only from that delivered session branch or verify an already
prepared source checkout. It preserves both branch tips; the later R09 strategy
still governs any source-branch advance. Dirty state, foreign branch context,
symbolic references, a conflicting worktree, changed observations and unsupported
checkout filters are refused before the Git effect.

The host uses the installed Git with hooks disabled. An operation-bound HEAD
reflog marker, unchanged branch tips and a clean postimage establish the returned
checkout. Recovery observes that witness without executing another checkout.
The operation host compares the authenticated checkout postimage rather than
its original branch/HEAD. Canonical documents and Native configuration stay
pinned while the clean checkout supplies its changed product observation.
A missing or foreign witness leaves the operation unresolved. The composed
fixture exercises the public action at this boundary instead of switching
branches in its driver. These fixture results do not qualify a Native nominal
or an installed end-to-end replay.

The initial and corrective deliveries call the same embedded
aidn-standard-pr-review-completion target. Its model identity and operation
bindings are pinned in the published catalog. Each call passes its own
accepted triage operation ID through a closed string parameter. The verification and merge observation
resolve the parameter in the child scope. The host still
authenticates the accepted triage, delivery and review at execution.

The parent remains waiting while a child receipt is deferred or blocked.
The common engine retains call entry and child occurrence identity in the
instance so a restart resumes the same child. The target has an empty return
interface. A call transition carries no authorization or successful review
outcome. Historical diagnostics validate a signed child input against the bindings of
its pinned call model. Historical direct operations retain their root binding.

### Protected publication of an inline review reply

The protected GitHub host exposes a dedicated single-reply capability. Its
private request and plan bind the operation, pinned host, current repository
and PR, HEAD and base, exact thread root and body. Preview and recovery use
the bounded v3 observation. Dispatch requires explicit write intent and the
exact plan grant. The host reauthenticates the provider actor and checks the
grant immediately before the fixed GraphQL mutation. A successful
acknowledgement is followed by a fresh observation matching the reply ID,
parent, author and exact body.

GitHub accepts the thread identifier without a conditional HEAD. A changed
subject or uncertain response after dispatch yields an unknown result for
reconciliation. Recovery reads the same subject and returns an exact visible
published reply when present. An absent reply supplies no evidence that a
prior dispatch failed. The GraphQL nonce correlates an acknowledgement and
supplies no idempotency guarantee. The published child first selects an outstanding invalid inline obligation
from authenticated triage, selection, reception, inbox and latest delivery
records. It compares fresh provider reviews and threads with the delivered
inventory. The IR passes accepted operation IDs. The host derives the body,
target and actor from those records and the protected provider. The exact
preview binds the selection, source, provider plan, repository, PR, HEAD/base
and refs, root comment, actor and body before the operator grants it.

The bounded loop publishes one root reply per granted occurrence. It allows
up to 31 outstanding replies and reserves a final read-only selection to
prove that none are missing. Unsupported targets and lots beyond the bound
keep the call waiting. Previously accepted publication receipts require the
same reply identity to remain observable. Fresh review changes defer or
block progress, with the existing read-only effects verifier still required
for thread resolution before merge observation.

The canonical operation intent and CAS dispatch owner precede the protected
send. The final transport authorization checks the exact original grant,
live source, owner and host snapshot. A dispatching owner or an UNKNOWN
receipt can only enter the protected read-only recovery. A proved postimage
appends a confirmed result under the original intent and owner. This records
the visible reply and cannot establish which request created it after a lost
acknowledgement. An absent postimage leaves the prior journal and occurrence
intact for another observation. The ordinary exact dispatch action reuses the
retained preview and journal digest for this recovery.

[GitHub reply mutation](https://docs.github.com/en/graphql/reference/pulls#addpullrequestreviewthreadreply)

### Protected resolution of an answered review thread

The initial and corrective call sites use the same resolution loop after the
reply loop. A read-only selection authenticates the exact triage, review
delivery and latest confirmed update. It rechecks the complete review inventory
and all required replies. A delivered open thread is eligible when it has a
visible accepted inline response obligation with the exact published reply.
An open thread outside that eligibility can reach the documented exception
gate below. Unsupported response evidence or a changed retained resolution
postimage keeps its separate review or response wait.
Current valid findings and pending corrections still require the correction
path, redelivery and fresh review. An expired or refused grant or changed
review keeps the call waiting.

An executor consumes the accepted selection ID and triage ID. Its exact
preview binds the repository, PR, HEAD, base, both refs, thread, reply proof,
provider actor, protected host and complete observed review thread basis.
The signed intent and durable CAS owner precede transport. The protected
GitHub host reauthenticates and checks the fresh grant, current review and
owner before invoking the fixed `resolveReviewThread` mutation. GitHub
accepts the thread ID without a conditional HEAD. The host independently
re-reads the subject and verifies that only the selected resolution bit
changed in the retained basis. The nonce correlates the acknowledgement.

An ambiguous acknowledgement, an absent postimage after a possible send, or
an interrupted owner requires reconciliation. The original action resumes via
provider reads. A fresh exact postimage can append a confirmed receipt under
the original intent, grant and owner. This proves the resolved state. Causal
attribution of that state is unavailable after a lost acknowledgement. An
absent or changed postimage leaves the original dispatch in place. The loop
admits up to 31 selected resolutions and reserves the 32nd iteration for the
read-only completion check. The independent effects verifier then rechecks
all replies and resolved threads. Separate operations govern merge consent,
the merge effect and R09. Historical records retain their original contracts
and bindings.

[GitHub thread resolution mutation](https://docs.github.com/en/graphql/reference/pulls#resolvereviewthread)

### Documented exception to the R08 resolution gate

When the resolution selector observes an open thread outside the automatic
resolution route, it retains a digest of the exact exception subject. Both
published call sites then use the same read-only human operation. The question
binds that accepted selection to the triage, latest confirmed delivery, exact
repository, PR number and identity, HEAD, base, refs, sorted open thread IDs,
and provider thread, review and reply evidence digests. The question expires
after five minutes. A fresh signed decision must carry an explicit choice and a
nonblank rationale. The host re-reads the protected provider at delivery and
receipt acceptance, and compares the full subject to the accepted selection.

The existing signed inbox reserves the source and acknowledges the receipt.
Approval emits a typed no-effect receipt for the resolution gate. Missing
source, refusal, deferral, cancellation and stale authority retain their own
outcomes. A changed HEAD, thread set, provider evidence or delivery prevents
acceptance of the old decision. The exact source can be acknowledged again
after resume without a provider write. An uncertain provider dispatch must be
reconciled at its original occurrence before this branch can be reached.

The existing correction, reply, retained resolution and iteration checks
apply before the question. The exception leaves the outstanding provider
threads open. Check acceptance, merge consent, merge effects and R09 have their own gates. The
read-only merge observer remains a separate operation. V1 selection and
historical inbox records remain readable.

### Required checks and explicit merge consent

Both call sites use the same published sequence. A separate preflight observer
records an already merged PR on a deferred no-effect receipt. The open case
advances with empty routing facts. The historical direct merge observer
retains its read-only contract.

The protected per-project and per-instance GitHub manifest accepts a
`required_checks` field with `standard-github-required-checks.v1`. A host
operator pins one target ref and a nonempty list of up to 32 unique names.
Each entry supplies `kind` (`check_run` or `commit_status`), `name` and
the immutable GitHub app or status creator node ID as `producer_id`. The
manifest bytes and policy enter the retained digest. A v1 manifest without the
field still loads and the check operation defers. The authenticated GitHub
actor and repository are fenced by the same protected transport used by the
review readers.

Two bounded inventories on the exact HEAD bracket a fresh review effects
read. Each includes a final PR identity and open-state read. When the base is
unchanged and the accepted review has neither threads nor dispositions, the
three reads inside this review may share one fresh provider authentication.
Both CI inventories still authenticate separately. Each new qualification,
including the one immediately before merge, repeats the entire sequence.
A target advance or review with discussion retains separate authentications.
The read scope never authorizes a write.

Full first pages
and ambiguous names, including collisions between the two kinds, are refused.
Check runs must be completed and successful. Commit statuses must be
successful on that exact commit. A rerun with a new identity changes the
qualification evidence. The policy is deliberately conservative when historical check runs
share a required name. Profile admission does not discover or override GitHub
branch protection rules.

The host authenticates the accepted resolution proof, or the precise
documented exception and its still-valid signature, against live thread,
reply and review evidence. Acceptance binds the latest delivery, accepted
triage and resolution receipt, exact repository and PR, HEAD/base/refs,
protected policy, provider actor, and the identities and digests of the check
results. The v2 question separates that qualification from the approved
repository, PR, exact HEAD and target branch. The protected host authenticates
the exact signed authority envelope, checks its validity and observes the
qualification again
before reserving the decision and before accepting its receipt. Missing
source, refusal, deferral, cancellation and stale evidence have distinct
outcomes. A signed approval is a no-effect record. Historical v1 questions
and receipts retain their five-minute window and exception deadline.
The separate provider observer can record a merge fact with empty routing
facts, regardless of consent.

[GitHub check runs](https://docs.github.com/en/rest/checks/runs)
and [GitHub commit statuses](https://docs.github.com/en/rest/commits/statuses).

### Exact authorized GitHub merge and R09 wait

Both sites of the published review continuation use the accepted triage, check
and merge consent operation IDs. The host authenticates their journal receipts,
the latest delivery, signed inbox and applicable R08 resolution proof or
unexpired documented exception. A protected per-instance GitHub manifest opts
into direct merge with `merge_method: "MERGE"` and a required check policy.
The exact reviewed action and separate host grant bind this method, the pinned
actor and repository, the PR number and node ID, HEAD/base/refs, the consent and
check receipt hashes, the freshly observed qualification and a unique commit
body marker. The existing journal CAS claims dispatch before the provider
mutation.

The v2 plan has no automatic consent deadline. A rerun of required checks or
an advance of the same target branch can qualify a new plan for the approved
HEAD. The protected host compares the old and new base commits and requires
the original base as their merge base. At the new tip it verifies the original
delivered review event, then reads live reviews, threads, replies and required
checks. The v2 resolution receipt binds separate review and thread content
digests. The fresh qualification proof records the current observations and
the advance. Historical v1 resolution receipts require the original base and
their exact observation digests. A documented exception binds its own base
and deadline. An advance that makes the exception inapplicable requires new
R08 authority. The host authenticates the exception again before sending.
The exception question and its signed authority envelope must both be current
at the final send check.

Before dispatch, the host revalidates the plan's qualification, the signed
consent and its authority, and the open PR and expected base. A change in
qualification before the provider call produces a no-effect refusal. A fresh
plan requires its own authorization. A queue or active auto-merge blocks
direct execution.
The same protected PR read requires a determinate, mergeable GitHub status
at preparation and dispatch. The manifest pins the required check producers.
GitHub evaluates its branch rules and any pre-receive hooks on the mutation.
The ten-second transport timeout bounds the GitHub request. The historical
v1 plan retains its former deadline and minimum remaining send window.

GraphQL `expectedHeadOid` supplies the provider's atomic HEAD precondition.
The base is checked by observation and then by parentage. Two fresh reads
must agree on the merged PR, actor, marker and ordered parents [planned
base, approved HEAD]. The observed remote tip is retained separately from
the merge OID and may differ. Confirmation also matches the mutation
acknowledgement to the observed merge OID.

An uncertain dispatch retains UNKNOWN and its original owner and grant.
Recovery repeats the protected reads and requires the original plan's exact
correlated postimage. An open PR at the same HEAD leaves the dispatch
uncertain. A recovered receipt records an observation with no effect in the
recovery action. The original marker is mandatory even when an external merge
has the same actor and parents. External observations carry provider facts.
Consent comes from the signed inbox. Historical readers remain available.

A separate deferred R09 operation consumes the accepted merge receipt and
holds the call open. The canonical session remains at the PR gate until local
reconciliation. Direct cycle admission also blocks a closed session with an
open PR and a merged session whose local sync is still outstanding. An
explicitly reopened correction session retains its separate admission path.
R09 owns the local fetch, divergence check and reconciliation proof required
before the call can return.

#### Bounded fetch and divergence adapter

The protected host exposes an R09 fetch capability tied to the provider
repository and pinned Git executable. Preparation observes the configured
source branch and remote tip without a write. Application requires the exact
plan and an authorization callback. It transfers the planned object without
updating the checkout, tracking refs or FETCH_HEAD, checks that the remote tip
still matches and contains the merge, then creates a private proof ref with a
plan-correlated reflog entry under Git compare-and-swap. Git counts ahead and
behind against the fetched OID. The proof ref and reflog remain local to Git.
An interruption without that witness is UNKNOWN. Recovery reads the original
witness and never transfers objects again. A receipt describes the measured
state at fetch time. Final reconciliation requires a fresh check.

Both published R08 call sites reach the deterministic R09 fetch executor
after their accepted merge. The operation binds that receipt and exact
host plan to a separate grant and durable owner. Recovery retains the
original operation and reads its Git witness. The read-only alignment
operation consumes the accepted fetch receipt and verifies the original
witness. It samples the protected remote twice, checks that the remote
commit contains the merge and measures exact ahead/behind against a stable
local source checkout. A remote commit missing from the local object store
requires an explicit fetch. The historical alignment receipt retains its v1
semantics, with a divergent measurement recorded as deferred.

The shared published route uses a separate read-only measurement operation.
A complete sample may carry a divergence fact and exact OIDs/counts. That fact
opens a human operation and leaves continuity blocked. The host derives a five-minute
question from its authenticated journal bound to the process scope and occurrence, the
canonical opening and session, PR and merge, accepted measurement and fetch
receipts, and the current protected Git sample. The host checks the signed
answer, nonblank rationale and fresh subject at capture and at acceptance.
The v15 decision inbox reserves the source before receipting. An absent source
keeps the question pending. Report permits another question through the
ordinary deferred-operation retry. Refusal and cancellation stop the process.
A changed or expired subject cannot be accepted.

An ordinary STANDARD preview may offer an explicit R09 question recovery when
the protected Git port proves a changed subject or the five-minute question
expires. Preview retains the exact instance, intent, journal digest and current
subject. Application requires the saved plan, a separate grant and a fresh Git
sample. A journal CAS records the system disposition with empty facts. It
preserves the original intent and grant. A fresh divergent question identifies
its predecessor and accepted disposition receipt. Its response still uses the
v15 inbox and an independently authenticated source. A current 0/0 proceeds
through the existing alignment and canonical completion operations. If 0/0
already exists when the host prepares a question, the same explicit action
records that observation without issuing a human question.

R09 receipt capture claims the operation journal for one exact source before
the inbox reservation. This uses the same journal CAS as question recovery.
An interrupted capture can resume from the same authenticated source while it
remains fresh. An unresolved claim or a captured result stays on its original
intent, including when freshness prevents acceptance. The journal retains the
claim and any inbox record for reconciliation. Previously accepted receipts and
historical v1 question hashes remain valid for inspection.

The manual strategy is a decision with no effect. The operator controls the
separate Git action, then the process retries the read-only alignment gate.
Git movement after acceptance is evaluated from a new sample. Alignment
still requires equal exact tips and merge ancestry. A zero sample on the
initial measurement goes directly to the same canonical completion binding.
For a fresh 0/N sample with positive N, the published R09 question also
offers a fast-forward of the checked-out source. The signed choice pins the
subject, including both tips, the source ref and the accepted fetch evidence.
A separate executor grant pins the local Git plan and the accepted choice.
The operation journal CAS claims a single dispatch before any Git write.

The local port admits a clean, ordinary single worktree, with a regular index
and a bounded set of regular changed paths. It checks configuration, locks,
operation state, file collisions, both ancestry relations and the exact
remote tip. The port holds the real index lock and prepares a native Git ref
transaction, then uses Git's two-tree checkout with the reserved index.
The transaction compares the source ref with its old OID. The checkout must
produce the planned index and files before the ref transaction commits and
the new index is published. HEAD stays on the source branch.

Recovery reads the checked-out tip, index, files and the two correlated reflog
appends under the retained plan. An interrupted or ambiguous postimage keeps
the operation in reconciliation, with any owned incomplete index lock
retained. A confirmed local postimage leads to fresh alignment and canonical
completion before admission. Historical R09 readers retain their contracts.
#### External merge during R08

The initial and corrective deliveries share the same two eligible operations.
The pre-merge observer can report the external merge after authenticated triage.
The checks operation can report it on a retry before accepting required checks.
Both reuse the protected observer and reauthenticate the exact delivered review.
The route requires two matching fresh reads of the repository, PR, refs, HEAD
and merge. This revision accepts a two-parent merge with the exact delivered
base and HEAD as ordered parents and the merge commit at the observed base tip.
An advanced or ambiguous tip, a one-parent result, closure without a merge,
a stale event, or a changed subject leaves the operation blocked.

A distinct no-effect observation routes to an R08 incident disposition under
SPEC-R10. The question retains the triage, observation receipt, external
postimage and incident reason. A signed severity assessment, rationale and
evidence are required to acknowledge that exact incident for R09. L1/L2 may
acknowledge it. L3/L4 require separate incident handling. An absent response waits.
Defer permits another question, refusal fails the route and cancellation stops
it. The protected host repeats the observation at capture and before acceptance.
Journal CAS claims the exact decision source before inbox reservation. A cold
retry uses that same source. An expired or conflicting reservation retains its
original owner and evidence for reconciliation.

The common selector binds the accepted disposition or the accepted nominal
merge receipt in the current call. The existing R09 fetch, measurement,
divergence decision, alignment and completion consume that selected basis. On
the external path the fetch plan must still target the observed base tip and
Git must prove merge ancestry. Admissions remain locked until the canonical
completion is accepted. The external path records the missing pre-merge
assurance in the incident and creates no checks, merge-consent or merge-effect
receipt. The disposition supplies no permission to edit a workflow rule or
resolve an incident requiring further remediation.

The pre-triage review event wait, reply/resolution and correction waits,
pending exception or consent, and an owned dispatch or UNKNOWN keep their
current routes. A separate observation may inform reconciliation there, but
the published model has no adoption transition at those states. Historical
pre-merge, checks, consent, merge and decision inbox readers retain their
contracts. The fixtures distinguish a real disposable Git remote and FILES application
execution from the doubled GitHub transport and signed upstream inputs.

STANDARD completion prepares an exact plan from the accepted opening, merge,
fetch and alignment journals. The plan binds the session, project scope,
source ref and exact OIDs. The protected Git port rechecks the clean source
checkout, original fetch witness, merge ancestry and live remote tip before
the signed result and again before acceptance. The explicit grant authorizes
recording the completion in the existing journal and accepted process
history. A cold retry can reuse a retained receipt or reobserve Git after an
interrupted claim. Replay uses the accepted events without a Git or provider
call.

Session and cycle admission use the canonical session's Process PR opening
block to locate the origin instance. They authenticate its journals with
the protected origin key and require the exact completion in the accepted
history of that instance. They also check the local witness and source
ancestry. The session document can retain its open PR metadata while the
accepted proof supplies continuity. Existing sessions without this marker
still use their recorded lifecycle. For cycle creation on the source branch,
pre-write rechecks the protected remote and the current HEAD. That check
supersedes the cached origin tracking ref, while the clean-worktree and
other admission controls still apply. Routing an externally observed merge
and deciding an ambiguous divergence remain separate.

[GitHub GraphQL pull requests](https://docs.github.com/en/graphql/reference/pulls)
and [GitHub GraphQL commits](https://docs.github.com/en/graphql/reference/commits).

### SOURCE48 shared SPIKE COMMITTING work path, 2026-11-04

The authored IR routes an accepted COMMITTING SPIKE plan into the same existing
DoR, scope freeze, task work, machine validation, audit and fresh human closure
ports as ordinary COMMITTING work. A deterministic read-only cycle_plan_select
authenticates the latest accepted canonical plan of the actual active cycle;
it supplies the record ID, not permission or a successful business outcome.
Private experiment admission output v2 permits this read-only execution
admission while v1 remains readable with its original blocked semantics.
EXPLORING execution still needs dedicated conformant ports or an authenticated
mode transition. Conversion grants neither a product write nor retention or a
new Native budget. Exact-source qualification remains separate from wiring.

The operation host owns immutable local SPIKE evidence blobs in every storage
mode. Hook evidence serializes the port result; sync evidence retains stdout
bytes. Exclusive creation, fsync, byte length and SHA256 bind their references.
They are retained without automatic purge or overwrite. Missing blobs remain
unavailable in DB-only too, with no reconstruction or file/DB authority fallback.
The reducer's JSON number/depth/size limits remain unchanged. Nominal DUAL and
late tampering must each prove their own canonical postimage semantics.

## SPIKE canonical projection finalization, 2026-11-04

A new real SQLite DUAL diagnostic observed unchanged content and metadata across
the conversion hook, followed by metadata reclassification during selective
file import. Finalization therefore projects only the accepted canonical CAS
postimages through the existing artifact port. It checks their exact content
and metadata before and after projection, verifies DUAL projection bytes, and
requests no visible export in db-only. No changed metadata is whitelisted.
After-hook authorization and postimage fences still apply; uncertain effects
retain UNKNOWN and no positive facts. Serialized projection evidence identifies
its source; historical raw import stdout and failed arenas stay immutable.
This is source wiring pending exact-source nominal and tamper qualification,
not full SPIKE, ordinary-entry, installed or L1-L8/A1-A10 acceptance.

### External merge before triage

The initial and corrective review sites pass through the same pinned capture
component. The local-tree depth limit remains 16. The expanded pinned-call
depth limit is 20 so the corrective review and R09 continuations fit. The
expanded occurrence and occurrence-ID bounds still apply. Embedded event
admission is limited to the structured STANDARD review-capture component.

At the review event, an exact control action can adopt a protected observation
of the already completed provider merge. Its material digest binds the accepted
delivery, repository, PR, refs, expected HEAD and base, and the exact
two-parent merge at the base tip. The preview is read-only. The apply path
reobserves the postimage, checks the current process and outstanding local
effect owner, and uses a signed reservation keyed to the occurrence.
Both capture types compete for that reservation, then retain their
source-keyed inbox record. A different source cannot replace a reservation.
An expired or changed reserved proof requires reconciliation.

The selected external event retains its own provider payload and proceeds to
a signed incident disposition bound to the accepted delivery and control
event. Nominal delivery continues to the existing review receiver. The
external branch skips review receipt, triage, checks and merge execution,
then selects the accepted disposition as the basis for the common R09 fetch,
measurement, decision and completion sequence. The R09 lock releases on
canonical completion. Other human waits and uncertain effect owners remain
separate recovery boundaries.

### Corrective R05 evaluation and finalizer return

Every corrective R05 boundary (entry, cycle closure, promotion and session closure) uses the pinned corrective-drift call with that boundary's accepted evaluation. A prior human alignment cannot authorize another evaluation. The call retains one ordinary current-subject review and the physical finalizer; unresolved drift and other gate signals still block. The next checkpoint authenticates that accepted evidence with its own effect grant. Historical models with an explicit linked completion review retain their original readers and identities.

The confirmed finalizer adds its own operation identity to `observations.operation_id`. The call exports that signed output as the typed `finalization_operation_id` return. Corrective session closure consumes this return through the existing `call_output` data binding and still authenticates the original accepted finalizer and physical evidence. No engine, Native activity, elapsed-time gate or authorization ceiling is added. Historical outputs without the additive observation remain readable under their original model pins.

### Canonical carryover decision record, 2026-11-13

The authenticated cycle-choice H receipt remains an opinion. A separate
`cycle_entry_choice_record` D operation requires its own exact mutation grant
and records all reported-cycle dispositions in existing canonical session,
cycle, snapshot and current-state artifacts. Import/integrate intent attaches
the active cycle while preserving its phase, work and prior-owner provenance;
it does not claim Git integration. Defer preserves the cycle and pending report.
An explicit NO_GO/DROPPED outcome retains its owner and rationale without
claiming a cycle-close hook. A foreign acted-upon cycle requires a canonically
closed owner and satisfied close gate. Current focus becomes absent until
separate branch activation and fresh phase/DoR admission.

The deterministic port binds the accepted source, canonical content/metadata,
complete relevant inventory, process CAS and branch tips. It checks permission
and current material across awaits and every write under the existing owner
and resource fence. DUAL projects exact canonical postimages; DB-only does not
export visible files. Partial writes retain UNKNOWN, empty facts and ownership;
neither retry nor rollback is inferred. Closed private v1 contracts and existing
operation journals carry the record without a new engine, store, inbox version
or elapsed preparation guard.

The published root remains incomplete. Physical activation, continuity rules,
imported work admission and phase continuation still require their own wiring
and evidence. Actual FILES/DUAL/DB-only component fixtures use a controlled H
source, staged phase metadata and no Native session; they establish neither
genuine actors nor real PostgreSQL or installed full-workflow qualification.

### Canonical cycle-choice Git checkpoint, 2026-11-13

The accepted carryover record changes canonical metadata before any physical
branch activation. A separately granted `cycle_entry_choice_checkpoint` D
operation now checkpoints its exact approved visible postimages on the current
branch through the existing Git objects/ref/index port. Its private cycle-choice
profile accepts only fixed canonical session, cycle-status, snapshot and current
state paths, bounded to 131. Public/process JSON supplies only the accepted
record identity. DB-only performs no export and produces a no-change result.

The host authenticates the original H source and accepted D record, reobserves
canonical content/metadata, unchanged inventory and relevant branch tips, and
rechecks current permission around protected awaits. An own proved commit may
advance HEAD; a selected current branch follows that exact tip. Product bytes,
configuration and physical branch remain preserved. Lost acknowledgement after
a real Git/index effect retains UNKNOWN, empty facts and the existing owner;
a physical commit observation cannot turn that receipt into success.

Closed private v1 contracts use the existing journal and effect owner without
a new engine, store, inbox version or preparation-age guard. Actual component
fixtures cover FILES, DUAL, DB-only, current selection and index-ACK loss with
cold acceptance/replay. H sources and phase metadata are controlled fixtures.
Physical activation, creation continuity, imported work/phase admission and the
published choice route remain unfinished and require their own evidence.

### Protected R05 completion at baseline promotion, 2026-11-13

A full corrective fixture reached an actual DONE cycle and a fresh physical
R05 completion, then the promotion finalizer still refused its sole objective
delta. The finalizer had not received the protected completion reader already
used by cycle closure. The operation host now supplies that reader through the
baseline promotion hook and its checkpoint application wrapper to the existing
gating evaluator. Its eligibility, other signals and canonical authorities
remain unchanged. Current effect permission and process CAS are rechecked
after protected reads and immediately before effects.

This is an application capability, never a JSON-supplied approval or completion.
Existing closed plan and output versions retain their shapes and readers. The
ordinary wrapper omits the capability. Observed effects with lost confirmation
remain UNKNOWN. Component fixtures use a controlled completion reader and
staged terminal/closure provenance, so they do not establish authenticated R05
history or a complete common-host corrective workflow. The original full A5
failure remains retained; a new fixed-source full execution is separate.


### Private physical selected-cycle activation, 2026-11-13

The local activation port is separate from the existing fast-forward integration port. It prepares a private target index and raw product blobs, then uses a native symbolic-HEAD transaction that verifies the target tip while retaining both branch tips. Current canonical audit bytes survive as an explicit overlay; tracked project/runtime/Native configuration differences are refused, including protected namespace case variants. Project skills under `.agents/` are protected. No authored JSON selects executable commands, protected namespaces or permission sources.

The caller must supply explicit write intent and a live authorization capability. Repository binding, refs, index, worktree registrations, filter context and material preimages are reobserved at the effect boundaries. Git hooks, filters, lazy fetching and credential prompting are disabled. Physical partial effects and acknowledgement loss retain an uncertain outcome without rollback or old-plan replay. Read-only causal reconciliation reports physical material only; it cannot upgrade a signed UNKNOWN outcome.

Actual Git fixtures cover a different HEAD/product tree, canonical and configuration preservation, read-only cold confirmation, refusals and partial or completed effects with lost acknowledgement. This initial qualification covers the private physical component. The standalone accepted-source operation is described below; canonical adoption on the selected branch, continuity and imported-work/phase admission, and the published root choice route remain unfinished. No new public CLI/JSON surface, store, Native grant or preparation-age guard is introduced.


### Accepted-source physical activation operation, 2026-11-13

The standalone deterministic `cycle_entry_choice_activate` binding consumes the accepted choice checkpoint. Its protected reader authenticates the checkpoint receipt, canonical record and original H capture in the current process, without renewing the old H subject. A closed plan binds exact canonical content/metadata, the unchanged cycle inventory, backend/project identity and the physical source/target Git observation. JSON supplies only the checkpoint ID.

The operation has its own mutation grant and effect owner. It repeats current permission after awaited source authentication, reconstructs the plan under its owner and checks canonical material around the physical effect. Only its planned source/target Git scope is admitted. The adapter requires the files reference backend because its source-ref fence is a path lock; unsupported layouts refuse read-only before resource allocation. Preparation time remains provenance without an elapsed-age ceiling.

Confirmed activation and already-selected no-change establish physical branch readiness only. The canonical focus remains suspended. Partial product replacement, HEAD/index acknowledgement loss or permission loss after effect retains UNKNOWN, empty facts and ownership, even if a later physical read confirms the material. The existing signed journal and owner retain the evidence; no new store, inbox, Native allocation, phase permission or automatic replay is added. Canonical history adoption, imported work admission, DoR/phase continuation and the published root route remain separate unfinished work.


### Selected-context physical checkpoint profile, 2026-11-13

The private Git checkpoint adapter has a distinct trusted `cycle-context` profile for canonical audit overlays after physical cycle activation. Its fixed path capability excludes product/configuration and private workflow namespaces. Its 10,000-path bound matches the activation observation contract; existing session, terminal and 131-path cycle-choice profiles retain their limits and postimage rules. The eventual application must bind the exact accepted activation overlay, current canonical content/metadata and its own effect grant. This physical profile alone supplies none of those authorities.

Only this profile accepts an explicit absent postimage. It removes that path from a private index and the resulting commit, without deleting a checkout file or exporting canonical database rows. Additions, changes and absence use the same exact-parent, trailer, changed-path, blob, mode, ref and index checks. The current grant is checked after the awaited post-ref boundary before index installation. Lost acknowledgement or revoked permission after effect remains UNKNOWN; cold physical confirmation grants no replay or business adoption.

This port does not adopt canonical focus, continuity, imported completed work, DoR or an implementation/verification phase. Its fixture demonstrates physical absence only, not actual DB-only canonical behavior. Protected activation consumption, application ownership, published routing and full workflow qualification remain separate work.


### Accepted activation context checkpoint, 2026-11-13

The standalone deterministic `cycle_entry_selected_checkpoint` binding consumes only an accepted physical activation. The owning host authenticates its retained checkpoint, canonical record and original H capture through shared protected readers, with current process and source checks. It does not renew the old choice subject. A selected-candidate read uses actual session/branch admissions while canonical focus remains suspended; reading under its own effect owner requires the exact current owner marker. No request JSON provides that capability.

The separately granted plan binds canonical content/metadata, inventory, backend/project scope, physical canonical fingerprints and the accepted activation overlay. The cycle-context port commits only actual changed overlay paths, including existing absence, on the selected branch. Its own exact ref postimage can be authenticated during the live transition before index installation. Grant revocation during the final source await refuses before Git effects; permission or acknowledgement loss after effect retains signed UNKNOWN, empty facts and the owner. Cold reads and exact receipt replay do not repeat an effect or upgrade UNKNOWN. DB-only detailed projections remain absent.

Successful/no-change checkpoints establish physical context readiness. They grant no canonical focus/adoption, imported task acceptance, DoR or phase permission. The original phase/lifecycle setup in the controlled choice fixture remains staged, rather than evidence of prior work or session closure. Current imported-work admission, the published root route, genuine actors and installed final qualification remain separate work. The operation adds no store, inbox version, metadata authority or elapsed-age guard.


## Accepted selected-context checkpoint to canonical focus


Private selected-focus restoration consumes only an accepted selected-context checkpoint identity, authenticated through its original activation/CP/record/H chain. The closed input accepts no selected cycle, phase, paths or approval. Its prepared plan pins the current scope, clean Git checkpoint, canonical document content/metadata, cycle inventory and exactly three focus postimages: current session, context snapshot and CURRENT-STATE.

The separate exact mutation grant is rechecked after awaited source reads and before every metadata-preserving CAS. OPEN/IMPLEMENTING/VERIFYING select a later phase route as canonical data; cycle status, plan/progress, audit/validation history and deferred dispositions remain unchanged. Focus restoration supplies no current phase/DoR admission, progress adoption, implementation or resume permission. Ordinary entry choice rules remain intact. DB-only creates no detailed projection; dual verifies required projection. Lost CAS acknowledgement retains UNKNOWN, empty facts and the existing owner; replay returns the retained result. No store, migration, shared synchronization or preparation-age ceiling is added. Published routing and imported work qualification remain separate.


For an accepted selected checkpoint with no_change, the source attests its HEAD and absence of a Git effect; its historical pre-operation index byte hash is not an index-write postimage. Selected-focus preparation requires the same current clean HEAD, index semantics and filter context, then captures and fences its own current index bytes before CAS. A byte-only index representation refresh before this preparation is admissible. Foreign work, staged changes, moved HEAD, changed filters, current-plan/index drift and revoked current permission retain their existing refusal or UNKNOWN behavior.

## Accepted canonical focus Git checkpoint, 2026-11-13

A private deterministic cycle_entry_focus_checkpoint operation consumes only the identity of an accepted selected-focus write. The host authenticates that focus and its original selected checkpoint, activation, choice checkpoint, record and H capture in the current process; it does not renew the original choice subject. JSON supplies no cycle, phase, path set or approval.

Its closed preparation binds the current canonical focus postimages and metadata, unchanged cycle inventory and backend/project scope, the three physical focus paths and a fresh current Git observation. The existing trusted cycle-context port receives exactly the current session, context snapshot and CURRENT-STATE paths. No new Git profile or wider path capability is added. FILES/DUAL checkpoint their visible focus changes; DB-only requires a clean checkout and creates no detailed projection. The prior focus write did not write the Git index, so its historical index preimage is not an index postimage; the new checkpoint fences its own current index bytes.

A separate exact effect grant is rechecked after awaited source authentication and across the owned ref/index transition. Canonical content, metadata, selected phase, task progress and deferred dispositions remain unchanged. A confirmed/no-change result establishes physical focus readiness and grants no phase/DoR admission, imported-progress acceptance, implementation or resume permission. A lost acknowledgement or revoked permission after an effect retains signed UNKNOWN, empty facts and the existing owner; cold physical observation and exact receipt replay cannot repeat or promote that effect. Ordinary pending/multiple-cycle choice rules remain unchanged. Published selected routing and imported-work qualification remain separate. No store, migration, shared synchronization or preparation-age ceiling is added.


### Typed canonical phase and progress continuation, 2026-11-13

A separate private read-only admission consumes an accepted focus checkpoint identity and authenticates the original H/record/checkpoint/activation/focus chain in the current process. Current canonical phase, backend, metadata, ordered completed prefix and DoR are observed rather than authored. Historical planning/progress/verification data remain distinct from current Native work and machine validation. The existing strict zero-based APIs remain available unchanged.

Partial canonical continuation reuses the existing readiness and implementation-entry effect for OPEN and IMPLEMENTING sources. IMPLEMENTING retains that phase; a fresh exact mutation grant updates current DoR and its pending task pointer in the existing status/CURRENT-STATE CAS. Read-only admission alone cannot initiate unfinished work. Ordinary OPEN planning, specific Native write admission, original integration-only refusal and all source/owner fences retain their rules. This completes current-instance entry without adding a new binding, schema, lifecycle mode or approval.

Imported task IDs form the baseline of current cursor derivation and stay separate from authenticated current Native-observed IDs. Completed progress uses a distinct trusted product snapshot, then actual registered checks and the existing verification/audit bridge. The Native worker audit reader obtains product bytes through a protected construction capability. Own validation/verification leases use private owner assertions; foreign or uncertain owners remain blocking. New current verification evidence is appended without replacing the retained historical trace.

Read-only Git observation disables porcelain diff stat-cache refresh per invocation. Current index bytes stay a fenced preimage. The private route adds no store, migration, shared synchronization, Native consent or elapsed-age guard and does not itself connect published STANDARD choice routing. Controlled fixtures, genuine Native, installed archives and the complete workflow remain separate qualifications.


### Owned canonical source alongside selected focus

The ordinary owned entry and selected-focus checkpoint are distinct authenticated origins. A private `cycle_owned_resume_admit` adapter consumes an accepted current-process `cycle_entry_admit` and emits its own closed entry-identity output. It shares the canonical progress/DoR/cursor consumers with selected resume; it neither fabricates a focus checkpoint nor weakens the original H/checkpoint chain. This additional read-only binding supplies an origin adapter, not a new approval, phase effect or information authority.

The existing ordinary canonical adoption path does not require a globally clean working tree. The owned continuation therefore captures the existing controlled current Git/context observation, including uncommitted progress, and rechecks its exact current material around awaited reads. It retains current canonical/metadata/owner/process fences and all later effect grants and CAS. It does not transfer the selected physical-checkpoint clean-context precondition to an operation that performs no Git mutation.

Known canonical Process cycle choice sections can constrain the owned work intent to integration-only; they remain historical DATA and authenticate no human or current work. The registered private adapter remains separate from published root choice/phase wiring and genuine Native/installed/full-workflow qualification.


### Published active-cycle routing and catalog v6, 2026-11-13

Catalog v6 explicitly declares fresh/owned/selected active-cycle entry while v1-v5 retain their closed historical readers. The IR remains v2, with the existing 256-node bound and root Native activities. The ordinary owned source uses its actual entry adapter; the selected source keeps the original H and physical/canonical checkpoint chain. Existing R01 context refresh is reused without another owned-entry digest mutation.

Plan selection revision 2 has a versioned closed output for accepted Native planning, canonical plan and typed progress origins. A deterministic preparation call keeps its route facts local and returns the original planning identity. A separate read-only root selector authenticates the linked implementation entry or complete canonical admission through the existing task cursor and context readers. It returns a real phase source and root routing facts, without an implementation grant or fabricated phase/work receipt.

Pending work uses the current task loop; complete DATA uses current product observation, registered checks and verification before the ordinary audit/closure path. Corrective task/audit inputs retain their own implementation source. H wait/refusal/cancellation, finite Native budgets, specific patch admission, ownership, CAS, historical readers and metadata remain unchanged. There is no new store, shared coordination or preparation-age ceiling. This decision connects source routing; it does not qualify genuine actors, an installed archive or the complete STANDARD journey.


### Cycle-choice receipt acceptance within the existing observation bound

The local operation authority reads an authenticated retained receipt as data. Its verifier still authenticates the current grant and H source, then fully reconstructs the canonical cycle-choice subject after that asynchronous H verification and before accepting an event. The redundant complete reconstruction before H verification is removed for this operation. Current instance/owner, scope/ref/metadata, signature, policy and CAS checks remain, with no observation cached across an await. The existing five-second authority maximum, cancellation behavior and finite Native grants are unchanged.

The composed-root timeout that exposed the duplicate work remains a failed attempt; a captured H receipt is not an accepted workflow event. Current-source negative controls must reject a branch mutation during H verification and a changed H source without advancing the instance. Genuine actors, installed execution and the whole original plan keep their separate qualification.


### Choice checkpoint after the published startup context

The published startup can leave its confirmed RUNTIME-STATE postimage before the choice checkpoint. The fixed host can authenticate the last accepted same-instance cycle-context refresh preceding the original H intent, with the same session and original scope. Checkpoint plan v2 binds that context operation, its authenticated journal hash and the exact runtime content/metadata. Its closed output v2 admits that one additional metadata path. V1 plan/output schemas and readers retain their original closed shapes.

The existing cycle-choice Git profile receives RUNTIME-STATE only from this protected composition, together with the choice-record postimages. The original 131-file bound remains. Arbitrary product, SPEC, configuration and unrelated changes still refuse; DB-only exports no canonical detail. Activation reauthenticates the same historical context source without pretending it is a new refresh or H opinion. Current grants, owner, source/context equality and CAS are rechecked around awaits. A refused preparation fails before effect-owner acquisition with no_effect; the original composed attempt retains its recorded UNKNOWN rather than being relabelled.


### Initial intent and architecture judgements: typed data boundary

ACT-10 and the mandatory cycle pipeline require actual judgements before implementation. Rendering the plan scope under Intent audit and architecture notes under Architecture audit supplies planned material; it does not establish a completed audit or verdict. Closed prework subject/report v1 schemas distinguish a current fresh-plan proposal with both judgements from a current assessment of an unchanged canonical plan. The subject binds the actual origin, declared rules, scope, canonical metadata, product revision and current HEAD. Historical v1 proposals remain readable as DATA.

Compatible initial judgements may share an eligible Native planning response; this does not claim independence and never replaces the mandatory independent final review. An unfinished canonical source without an authenticated current producer requires a real current assessment, without replacing its approved plan. A complete canonical DATA source keeps its separate present-product verification route. Existing Native grants and every original attempt keep their original limits.

The pure validator requires separate intent/architecture verdicts and registered evidence, rejects missing, contradictory, stale or foreign material and preserves failed versus information-needed outcomes. It authenticates no Native or human source and grants no phase, work or validation authority. The fixed application host, current readiness/effect fences, durable producer linkage and published IR integration are required follow-up implementation; this data component alone does not close ACT-10 or full STANDARD qualification. No new store, shared table, authority principal or preparation-age rule is added.

The Native producer receives the validator's existing mandatory rule mapping:
intent cites `SPEC-R03`, architecture cites `SPEC-R04`, and additional subject
rules remain admissible. Its instructions require actual assessment before a
verdict and explain the existing verdict, uniqueness and prose constraints.
A missing mandatory reference remains a refusal and is identified by field
path in bounded private evidence; the original answer remains unchanged.
Guidance and validator share the mapping, with no new approval, automatic
repair or relaxed acceptance criterion. Controlled regressions do not prove
that a genuine Native actor will satisfy the contract on a new candidate.

Fresh planning guidance also names the proposal's own mandatory `audit:SPEC.md`
reference. The Native answer boundary and the deterministic plan evaluator use
the same required-reference guard; the latter retains its independent current
name-and-digest membership check. An audit's reference is not copied into the
proposal. An invalid producer answer is retained with the original typed code
and a bounded field diagnostic before completion. This moves an existing
fresh-plan refusal earlier without changing historical plan readers, canonical
audit-only assessment, grants or effect admission. Instructions also state the
existing task, traceability, usage and adaptive-plan constraints.


The Native answer registry supports these closed reports with current context,
subject and origin bindings. Fresh planning preserves a distinct business
context digest in its unchanged proposal while the report binds the richer
Native context; canonical assessment carries no replacement proposal. The
source-selected mode is emitted as a closed object, without changing legacy
plan answers. This registry component creates no allocation or accepted
judgement and supplies no readiness, phase or effect authority. Existing
initial-audit host integration and genuine backend qualification remain open.


The fixed prework authority observes an actual accepted initialization or canonical admission through existing signed readers. It checks current permission, instance/owner, scope/backend, product and canonical content/metadata after awaits. Separate closed selection/evaluation outputs retain the actual Native context/result provenance; the readiness witness pins the exact evaluation and judgement. Legacy proposals remain DATA. Fresh recording links the earlier judgement to its own signed canonical postimages; canonical audit-only evaluation never permits replacement. Compatible correction/SPIKE preparation can use its actual accepted initialization directly, while the common selector determines whether a canonical assessment is required. These host changes are work in progress until actual mixed-host, current published-root, backend and Native qualification; controlled port fixtures alone do not close ACT-10.


The composed fresh-cycle subtree contains a Native R05 absent from the base
creation asset. Current source therefore groups only its five preceding D/H
operations and two following checkpoint/context operations into typed common
calls. The real R05 and its evaluation/finalization stay in the root. This
preserves every operation and Native activity while retaining the existing
256-node and 32-child limits; delivery/correction sequences are not flattened.
Current v7 source construction has 256 root nodes, 205 operation rows and
14 declared call targets. Its execution still requires separate qualification.


The existing effect ports re-enter preparation after acquiring their exact plan
owner. Their protected evaluation reader therefore carries the existing owner
assertion as an internal capability, checked around awaits and before CAS. It
is absent from process/Native JSON and supplies no extra grant. Read-only Native
preparation separately requires the actual current reserved allocation through
the fixed active reader. Its existing allocator owns the common resource across
the worker, and its ordinary closure keeps unconfirmed owners for reconciliation.
Subsequent audit evaluation and business admission continue to refuse pending
owners; no caller flag, extra permission or Native budget is introduced.

The Native binding boundary validates complete source-owned context under its
existing aggregate byte ceiling rather than the smaller DTO string default.
The generic checker's default remains unchanged; context-specific selection
preserves descriptor/count/depth safety and validates aggregate UTF-8 size.
Canonical documents and hashes remain complete, and all allocation limits stay
unchanged. Actual call fixtures authenticate their declared D/H inputs and
returns instead of interpreting every call as final verification.

## Native owner provenance prerequisite, 2026-11-14

Mixed Native execution and epoch activation reuse the private standard dispatch
context to retain their real owner/fence intentions before acquisition and
their opened lock identity before callback. ADR-0026 specifies the closed signed
Native dispatch subrecord within the existing allocation-journal concept.
Its canonical record is discoverable in read-only reconciliation inventory;
no original failed allocation is converted or owner retired. The allocation
journal CAS, original budgets and business admissions keep their boundaries.
Actual source/owner/crash and composed qualification remain required; this
prerequisite alone does not close general R10, handoff or STANDARD acceptance.


## Known-partial PR incident continuation contracts, 2026-11-15

A known canonical prefix is not a no-effect original operation. Its original
UNKNOWN receipt and dispatch capsule remain historical authorities. A closed
v2 disposition plan separates that captured digest from a proposed, separately
authorized confirmation. A v2 disposition record retains actual follow-on
outputs and receipts before their journal append, with earlier result bytes
unchanged and control attempts kept distinct. The existing32-result operation
journal admits at most31 such follow-on results. V1 definitions stay readable.

These records reuse the operation-journal concept and local canonical CAS; no
store, shared table, Native grant, issuer-expiry change or age ceiling is added.
The structural pre-intent view excludes only this operation’s exact final
intent/result suffix; unrelated progress refuses. It is never persisted or
accepted as a new current instance. Contract and reader qualification alone
supplies no current source authentication, fence or effect permission. Runtime
continuation qualification must still cover the original intent/effect/result/
acceptance boundaries through the common host and ordinary entry.

The candidate common-host implementation reserves its authenticated control
intention before acquiring the local resource fence, then lends that exact lease
to the unchanged original private closure plan. Current consent is verified
again before each remaining CAS; only the three owned business artifacts may
advance. Every captured follow-on result is retained before journal append. A
cold adoption of that result performs no business replay. Ambiguous effects
retain the fence; a live owner cannot be transferred. The ordinary exact-action
route prepares application and receipt acceptance separately. These properties
require runtime qualification and do not inherit proof from the data contracts.

## Current resource observation for general handoff, 2026-11-15

The mixed host composes a private read-only handoff resource observer from the
existing authenticated reconciliation inventory, retained Native history reader
and local owner/fence. Its closed request binds their complete current material;
provenance timestamps and MAC containers are excluded only from the repeated
inventory material comparison. All retained content and subject boundaries stay.

An independent constructor-owned source must discover all seven reconciliation
domains, authenticate the exact observation and synchronously reobserve current
closure and permission after the final local capture. Missing discovery, held
ownership, unresolved Native history or a changed subject refuses. A host key
and authored closure booleans never provide independent discovery. No elapsed
preparation limit is added; original issuer expiry stays effective.

The signed result preserves business UNKNOWN and original accounting. Its
complete-resource assertion applies only to the observed subject at that read.
It grants no handoff/effect permission, creates no journal, packet, store,
projection, shared method or Native allocation, and changes no cursor. These
private observations are inputs to the existing handoff digest concept.
Production discovery, canonical packet publication/receipt and ordinary handoff
composition still require their own implementation and qualification.

## Canonical context for general handoff, 2026-11-16

The mixed host exposes a private canonical handoff context read. The existing
artifact port supplies current/runtime/rule/snapshot/packet observations and
session/cycle topology from its configured authority. Content, metadata,
selected paths, backend and authenticated process prefix are compared across
two independent captures. Optional absence remains data; required missing
documents, ambiguous owners or changed subject refuse. The legacy visible-file
projector and its writer are not invoked by this path.

The existing bound canonical structured parser handles spaced labels and quoted
owner values. The fixed diagnostic process reader permits context observation
on an authenticated unresolved Native prefix without admitting effects, retiring
an owner or changing its retained failure/accounting. Ordinary Native inspection
continues to refuse that unresolved allocation.

The closed context and its hash remain inputs to the existing handoff digest
concept. They supply no resource closure, admission, write or relay permission;
they create no store, packet, projection or shared method. No preparation-age
limit is introduced. Canonical publication, writer ownership, result/receipt,
ordinary IR routing and actual independent discovery remain separate work.

## Canonical handoff packet publication candidate, 2026-11-16

The candidate preserves the existing packet format and projection policies while
supplying a fixed canonical artifact resolver. Explicit next role, action and
goal remain data; they do not admit an effect. The preimage binds process and
canonical document identities, the prior packet's content/metadata and the
authenticated resource request. A live observation capability rechecks the exact
resource/source subject before acquisition; current operator permission, the
physical owner/fence and canonical CAS remain separate. No JSON exemption or
preparation-age ceiling is added.

The artifact write and complete handoff are separate stages. Confirmed packet
persistence closes its local owner; uncertainty after CAS retains ownership.
The common signed operation receipt, resource closure after release, normal IR
handoff route and production independent-discovery wiring still require their
own integration. The private output therefore grants no handoff/effect
permission or complete-resource-closure verdict. Controlled component fixtures
do not qualify those remaining product gates.

The publication observer also retains a private synchronous source-permission
capability. The writer invokes it after acquiring its own owner and immediately
before packet CAS, including after the last test boundary. This checks the
original issuer and current independent source permission; it does not assert
resource closure for the changed owner subject. The full observation still
rejects any active owner. Post-release closure remains a separate obligation.

## Common packet-publication receipt candidate, 2026-11-16

A fixed business binding adapts the existing canonical packet writer to the
normal operation intent, current grant, signed journal/dispatch and receipt.
The original packet plan/request survives staging; no fresh random preparation
replaces it after the intent. A minimal canonical process-row witness and an
authenticated own-intent comparison account for precisely four own additions,
one process-row change and the causal instance/accounting delta. The original
inventory material digest must match; other resource, Native debit, authority or
context changes refuse. This ephemeral comparison adds no persisted store,
source authority, active-owner waiver, shared sync or historical conversion.

A synchronous check invokes the trusted current operator source at physical CAS
and validates the exact grant. Async-only grant sources cannot supply that
capability. Common owner reservation binds the inner packet plan digest. The
receipt confirms packet persistence only; post-release full closure, published
IR handoff entry and cold UNKNOWN recovery require their own integration.

The mixed-host deterministic preview retains the caller cancellation signal.
Packet preparation uses the existing publisher/resource cancellation checks
before source observation and after awaited reads; dispatch retains its existing
signal. This fixes signal forwarding without a new deadline, authority, store,
public contract or automatic historical transition.

## Captured packet-publication receipt recovery, 2026-11-16

The fixed completed-return profile joins the original signed dispatch, exact
released owner/intention/fence and terminated producer to the authenticated
outer/inner packet plans and current canonical context/content/metadata. Required
visible postimages must still match. It reuses the existing v1 disposition
records, fresh consent and common receipt/acceptance mechanism. No store, JSON
field, shared synchronization, historical rewrite or preparation-age ceiling is
added. Its read-only observer supplies no permission or global resource closure.

Recovery appends the captured output once without invoking the publisher or
independent discovery again. A live producer, changed postimage/context, held
owner, incomplete capture or UNKNOWN output refuses confirmation. Actual child
termination and canonical stores are distinct from controlled operator/discovery
fixtures. Full handoff routing, post-release closure and held-UNKNOWN recovery
remain separate work under the original complete plan.

The common operation implementation digest also covers its handoff adapter,
writer, context/resource readers, canonical projection and closed contracts.
Those dependency bytes are checked independently of the Native global digest.
This fills the existing source-pin coverage; it adds no new permission or age
condition. Historical records retain their original implementation identities.

### Explicit analysis handoff routing candidate

The published THINKING/EXPLORING waiting-report path calls an operation/H-only
component. A v2 current-context decision chooses continue or explicit handoff,
with refusal, defer and cancel preserved. Handoff publishes the actual canonical
packet, obtains an independent post-release resource snapshot, then reloads
context and runs existing session-entry admission before asking a new decision.
The original Native report remains historical and is never rewritten as fresh.
A continue decision permits another analysis occurrence only under its separate
Native authorization. The 256-node root limit and existing finite loop bounds
remain; call-local facts isolate successive waiting reports.

The resource observer waits with an unclaimed staged journal when its fixed
trusted source is absent. It writes no business resource and retains no source
permission as serialized action data. An authenticated snapshot supplies neither
global handoff permission nor an automatic business-UNKNOWN recovery. The default
production entry still has no independent seven-domain discovery source;
fixture, real-actor and installed qualification remain separate obligations.

Session initialization plan v2 includes the canonical snapshot entry pointer
alongside the new session and CURRENT. It binds the snapshot content and metadata
preimages and uses the existing owner and metadata-preserving CAS. The rest of
the snapshot remains verbatim. V1 preparation readers and their original two
changes remain supported. This repairs the observed S001/none snapshot mismatch
before handoff; canonical consistency admission remains unchanged.

Session Git checkpoint plan v2 adds the snapshot to its closed four-document
scope only from an authenticated accepted v2 initializer and its completed output.
Current snapshot bytes and metadata must still match that receipt. The existing
foreign-change rule remains; no general snapshot path exemption is added. V1
three-document plans remain readable when that initializer witness is absent.
The trusted session adapter uses the fixed session-metadata-snapshot Git profile
(four metadata paths maximum). The default legacy port keeps its original
three-path scope, and process JSON cannot select or extend either profile.
Read-only mode context now includes canonical handoff packet bytes/metadata or
explicit absence, so re-entry material changes in DB-only even without a Git
export. Packet text remains informational and renews no permission.

### Analysis handoff preparation ports candidate

After the explicit H handoff choice, the shared call target records a short
CURRENT relay intent through canonical metadata CAS, checkpoints the exact four
session metadata documents, executes the strict handoff hook and hydration,
then verifies synchronization without importing projections or applying repairs.
The actual runtime projector supplies the canonical digest, and the packet goes
through existing publication/resource observation and real handoff admission
before R11/session-entry re-admission. Current H material is checked before the
summary; an accepted old report remains informational. Current permission is
rechecked after awaited preparation, before summary or checkpoint effects. A
revocation at that boundary refuses with no effect and releases the owner. The
Git source still
requires the accepted v2 initializer and its exact snapshot content/metadata.

Operation-scoped diagnostic paths retain distinct hook/hydration evidence. The
internal synchronization profile forbids imports and full fallback rather than
letting an unexpected visible projection overwrite canonical rows. Public CLI
defaults stay intact. Canonical postimages use the selected artifact backend,
metadata CAS and the existing owner/fence. Partial effects remain UNKNOWN with
no success fact. No preparation-age threshold is added. FILES reports optional
prerequisites as skipped and omits their absent diagnostic files from prioritized
reads. Shared-planning and active-cycle variants, general
UNKNOWN recovery, independent resource closure, genuine actors, exact installed
archive and full STANDARD acceptance remain separate unfinished obligations.

### Current OS process evidence primitive

The fixed local reader samples configured target/control path markers and their
descendant process graph twice. Native app-server arguments contain scoped
`log_dir` and `sqlite_home` values through the existing startup builder. The
reader can therefore observe a live marked process even without a workflow
journal. Process creation identities and parent relations are retained; command/image data
are returned as hashes. Opaque native-image candidates remain unavailable.

The Windows implementation reads
[Win32_Process](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-process)
and process start times; the Linux implementation reads
[procfs](https://www.kernel.org/doc/html/latest/filesystems/proc.html).
The helper receives data through stdin and executes fixed protected package
code. It changes no execution policy and writes no project or control artifact.
The current observer is omitted from output while its marked ancestry still
allows discovery of its work children. The fixed query helper is excluded.

This is a process-evidence primitive. Its private contract always denies effect,
handoff and complete-resource permission. It has no default-source composition
yet. Stable or empty process samples do not establish the six other domains,
opaque/unmarked executions, provider effects or general resource closure.
The seven-domain rule and original issuer permissions remain unchanged.

### Confined asynchronous provider commands

The protected Windows provider host composes the existing pinned Job controller
for its default asynchronous reads/reply/resolution/merge transports. Prepared
workers remain suspended until current host checks pass; mutation checks repeat
their original authorization and send-freshness guards at this new boundary.
The original caller timeout includes preparation and asynchronous permission
checks, with no renewed budget or additional age threshold. A configured helper
failure fails before effects; no unconfined fallback is selected.

A private per-host resource capability observes active commands and confirmed
Job closures, denies global effect/handoff/closure permission, and rechecks
source, executable, implementation and helper pins. Source/credential changes
invalidate the capability. This observes only that fixed transport, not every
provider port or an old host. Synchronous transports and injected overrides are
explicitly outside its coverage; legacy/non-Windows direct-child behavior keeps
its prior limited claims. Seven-domain discovery/default composition, general
UNKNOWN recovery, actual GitHub/Native actors and installed qualification remain
unfinished. All historical results and original Native limits remain unchanged.

## Fixed-host remote command confinement and executable aliases, 2026-11-16

The Windows provider host reuses the existing Job controller for default push
GH/remote Git and post-merge Git commands. The two pinned executable transports
retain their separate current observations and constructor-fixed directories;
local synchronous Git and explicitly injected transports remain outside this
coverage. Existing state/call budgets, permission checks, conservative UNKNOWN
and Native allocation boundaries remain unchanged.

The installed Git launcher can legitimately have multiple physical hard links.
The provider constructor therefore opts in to reading and launching that exact
hash-pinned executable. Stable file identity/bytes and pre-resume hash checks
remain; the helper holds the binary read-only while checking and creating its
suspended process. Authored requests cannot select this policy. Protected
authority files, controller helpers and default Native controllers retain the
single-link rule. This introduces no alternate executable, implicit copy,
credential source, helper protocol, authority, store or effect permission.

## Retained owner identities in current process discovery, 2026-11-16

The fixed OS reader can receive retained owner identities through its private
constructor. It checks their host, platform, PID and exact current creation
identity before adding the matching process and its descendants to discovery.
An opaque retained candidate remains unavailable; a different creation identity
is not adopted. Journal provenance alone neither authenticates a constructor
claim nor proves a tree closed. V2 records the owner-set digest and the distinct
retained-owner basis; v1 remains the unchanged path-only observation.

This supplies a required input for the independent default handoff source when
an old host has no project path in its command line. It introduces no authority,
store, expiry, budget, Native grant or effect, and does not itself implement
seven-domain source composition or claim resource closure.

## Independent default fixed-host handoff resource source, 2026-11-16

The ordinary entry composes a private resource source from actual independent
OS/physical observations and the current fixed actor capabilities. Authenticated
retained owners seed cold discovery; the private host namespace covers provider
helpers. Actual Git locks/preparation data, verified Native closure history,
live Native calls and parent verification ports, current operation dispatches,
synchronous signed-file actors and separate GH/Git Job observations remain
distinct evidence. The source authenticates its own exact captured observation
and current protected policy. A host journal key alone mints no closure.

The observer and its intrinsic console are measurement support. A fresh Windows
NtQueryInformationProcess(ProcessConsoleHostProcess,49) read binds the console
PID to this observer, with exact process creation identity. The low two flag
bits are masked according to the native information structure. Failure or an
unavailable kernel query refuses; no name-based exception or discarded work
descendant is permitted. Process-observation v1/v2 data remains unchanged.
The existing Windows console APIs can report no window for the headless case;
see [GetConsoleWindow](https://learn.microsoft.com/en-us/windows/console/getconsolewindow)
and the primary [native console-host information definition](https://github.com/winsiderss/systeminformer/blob/master/phnt/include/ntpsapi.h#L764).

Initial reads also observe the current actual effect owner/fence. Subsequent
source-currentness checks reobserve independent resources and permission while
allowing the publisher own exact owner, which the write port separately verifies.
Only the current handoff observer dispatch, bound to its actual async call,
instance and scope, is a measurement operation; concurrent handoffs stay active.
A closed journal does not replace live parent resource counters. No authority,
store, schema, Native grant, helper protocol, deadline, cap, refund or automatic
reconciliation is added. UNKNOWN business state stays retained; all effect and
handoff permission remains with the existing admission, grant, owner and CAS.


## Common workflow CLI observer process

The same fixed resource source serves packet preparation through
`standard-handoff` and the existing post-release observation through
`standard-handoff-post-release`. These are two closed implementation-owned
consumer references, with the same exact signed scope and independent discovery.
Their private captures are not interchangeable. The post-release port separately
authenticates the accepted publication and exact packet before observation;
recognizing its consumer does not grant publication, admission or global closure.

A synchronous CLI launcher that forwards --target to another Node process
remains a live marked process during the child observer. Independent discovery
correctly counts that launcher and its console host, so a complete resource
observation cannot be obtained through that launch shape. The common workflow
frontends therefore load their registered CLI adapter in the invoking process.
The adapter retains its exact parser, JSON envelope, help/effect precedence and
explicit action consent. The registry remains the routing authority. Generic
script dispatch remains available to the other commands.

This changes no discovery rule, current permission, original issuer deadline,
Native grant, finite worker bound, canonical contract or historical record.
Actual foreign marked work remains observable and prevents resource closure.
Source-level direct composition alone cannot qualify the public launcher;
CLI/console and installed-package evidence must exercise their real frontends.


## Unreturned original handoff publisher candidate

A producer may die after canonical packet CAS before returning its first common
result. The original signed capsule then remains running with no output, and
the journal has no original receipt. Returned-UNKNOWN v3 cannot describe that
state without inventing history. A separate closed v4 disposition profile
therefore retains explicit null original output/receipt digests and records
only genuine current-controller confirmations. Historical definitions and
capsule bytes are not converted.

The current controller authenticates the original intent, actual dead producer,
held lease, exact lock witness and canonical packet postimage. It obtains new
exact consent and a new control fence before retiring that original lock. The
existing fixed private port can finish only the packet projection; it has no
canonical CAS. Capture/receipt/acceptance interruptions adopt the retained
confirmation before another business completion. The original capsule remains
unreturned even when the new confirmation is accepted. Unknown controller
effects keep their actual owner.

This profile reuses the operation journal and existing FILES/DUAL/DB-only ports.
It adds no canonical concept, shared-coordination capability, native grant,
preparation-age ceiling or historical deadline renewal. At most31 controller
results remain within the unchanged32-result common journal. Before-effect or
foreign/missing postimages remain UNKNOWN/refused; this profile does not infer
original producer completion from matching bytes. Full normal-entry, installed,
genuine actor and broader A6 qualification remain separate evidence.


## Private beforeimage observation candidate

A separate private read-only capability observes the original packet beforeimage
and canonical metadata on an authenticated unreturned dispatch prefix. It rechecks
the unchanged instance, journal, signed plan and non-packet context, and exposes
a retained currentness check. FILES/DUAL visible bytes are observed separately;
DB-only reads no projection. The snapshot grants no effect, closure or handoff
permission and creates no output or receipt for the original publisher.

This is evidence preparation for before-effect reconciliation. A product
controller must still authenticate the capsule, actual termination, exact held
owner/fence and lock, source guarantees and current consent before any distinct
no-effect confirmation or fresh operation intention. The existing v3/v4
postimage/projection profiles remain separate; before-effect recovery is not
implemented by this observation capability.


## Before-effect handoff controller candidate

A separate closed v5 profile binds the authenticated unreturned held-owner
prefix to the original packet beforeimage. The fixed original implementation
has one packet CAS and no rollback; the controller must prove actual producer
termination, exact exclusive owner/fence and lock, unchanged canonical metadata
and non-packet sources, and fresh consent before retiring that old lock under
a new fence. A matching image by itself remains insufficient. Equal before/after
images use postcondition confirmation instead of attributing original execution.

The private before-effect port publishes nothing. It supplies one genuine
current-controller blocked/no-effect confirmation, followed by separate common
acceptance. The existing blocked-frame rule then admits a new operation identity
and fresh current grant. The original capsule stays running without output.
Signed control history locks the selected before/postimage profile so later
bytes cannot erase an earlier observation. No new store, shared authority,
Native grant, age ceiling or historical timeout renewal is introduced.


### Reserved corrective checkpoint recovery

The fixed host distinguishes a signed `process-dispatch-record.v2` reservation
from a running callback. Its durable `reserved` revision precedes the CAS to
`running`, which precedes calling the business port. A reservation alone grants
no recovery: the host verifies the original producer's kernel termination,
matching owner/intent/preview/root/backend and current authority/context, empty
owner-intention/lease/output fields and absence of a pending owner or held fence.
The checkpoint port separately reobserves canonical accepted source/postimages,
exact Git preimage, provider source and current operation permission before and
after awaits. A missing commit or an unchanged HEAD alone proves nothing.

The current observer may append only the existing checkpoint `blocked/no_effect`
output, with empty positive facts and a digest of the unchanged reservation.
This is a new authenticated observation, not an invented original return or a
completed checkpoint. Journal CAS and canonical acceptance retain one result
under concurrent receivers. Original intent, preview, grant, owner, capsule and
previous results are not replaced. The reducer's existing blocked-result path
requires a fresh ordinary intent and current grant for the subsequent Git port.
No public action kind, JSON shape, store, shared coordination surface, Native
allocation or preparation-age ceiling is added. Running/returned capsules retain
their separate reconciliation requirements. Component observations do not close
the full A6 boundary/concurrency, installed or genuine-actor qualification.

## Fresh-cycle diagnosis continuation

The fresh COMMITTING cycle's objective review can return `request_diagnosis`.
That accepted choice must lead to a new Native occurrence, not to an attempted
alignment finalization. Creation stays outside the bounded loop. Its evaluation,
follow-up selection, human choice, conditional finalizer and checkpoint remain
inside one iteration; only `drift_route_ready` permits the latter two effects.
Each retry selects its own report and evaluation. The existing authority still
refuses to finalize an unconfirmed alignment, and a new occurrence remains
subject to the original cumulative Native authorization.

Routing facts are local to a call. Moving the human choice into a child call
would hide its result from the parent loop. The fresh route therefore keeps
these nodes in the root instead of exporting implicit facts or weakening the
call/source selection contracts. The terminal and corrective routes keep their
existing structure. This decision supersedes the previous 256-node v2 capacity:
the schema and loader now admit 288 nodes per component, while the published
root uses 266. V1 stays at 128. Depth 16, 32 children/iterations, expanded and
runtime occurrence bounds, and the 256-character occurrence identity bound are
unchanged. Boundary tests admit 288 and reject 289; no execution budget is raised.

Synthetic published-model planning and a FILES mixed-host regression separately
cover diagnosis, cold reopening, the subsequent alignment and one physical
checkpoint. Their Native and human ports are fixtures. Genuine actors, the
installed archive, corrective diagnosis branches and full STANDARD completion
remain independently qualified; this change does not close those requirements.

## Bounded historical validation launch recovery

The public workflow runner accepts a separate
`standard-validation-launch-recovery.v1` request. The resolved historical
execution and validation profile are pinned inputs, not executable historical
package code. The reader authenticates the original instance, UNKNOWN operation,
accepted work, closed Native allocations, dispatch, project/backend authority,
Git/document/product context and unchanged snapshot. It reconstructs the bounded
single-check countdown only when both complete request and launcher hashes match.

Recognition is restricted to the existing reviewed Windows client registry and
the exact bounded logon error emitted before command startup. Supervisor journal
witnesses must remain outside the product, within the original Native denied
roots. These local observations are distinct from the original signed operation
receipt; the new recovery record seals their current interpretation. The retained
outer Job proof must report closure. Two fresh complete OS observations must find no matching
runner or trampoline; any matching process, opaque observation or changed witness
refuses. Process absence alone grants no closure. The fixed reviewed source is
Codex commit `0d9c7cbfa6cf1489f55a8a9542b75ddd2c061807`, specifically the CLI
`debug_sandbox.rs` error path and `runner_client.rs` logon-before-send path.
No other error code, unreviewed client or arbitrary operator assertion qualifies.

Explicit execution binds the fresh preview hash and appends a separate signed
`standard-validation-launch-recovery-record.v1` under the existing operation
journal authority, in the selected canonical backend. The durable attempt names
its proposed fence before CAS. The writer transfers only the exact authenticated
fence after retaining both complete empty process observations in the signed
attempt; these observations remain evidence, never permission. It transfers the
fence of a terminated owner, archives the exact physical lock with its witness,
records retirement, releases its fence and records completion. Every boundary
is restartable from the retained attempt and exact current fence; a live or
unresolved recovery owner refuses. Previous attempts, operation results and the
original instance remain intact. Completed replay only returns historical proof.

This disposition establishes that the sandbox check did not start and that its
local owner has been retired. It neither passes product validation nor resumes
the old model. A compatible continuation must consume this proof explicitly and
run current validation. No global pin relaxation, implicit receipt migration,
manual key ceremony or synthetic successful operation result is introduced.
Native allocation budgets and accepted business decisions remain unchanged.

### Retained work after a recovered validation launch

The recovery observer identifies the first check by the authenticated plan
digest and test reference. A protected supervisor directory can retain results
from earlier plans. It admits at most 64 distinct earlier Native result
manifests of up to 64 checks each. Each must have passed and match the journal
one to one by invocation, request, controller proof and child termination.
All earlier checks must have closed before the current intent. Time alone
cannot establish identity. The observer refuses a second current launch,
incomplete history or unexplained evidence. The startup evidence digest binds
the ordered witnesses and prior manifest hashes when history exists. The
observer rereads directory membership and file hashes at every write fence.
The original single-launch evidence digest is preserved for an empty history.
Historical results establish attribution only. Continuation uses a fresh
qualified evidence directory and runs current validation.

`parameters.entry_point.kind=retained_validation` names the completed launch
recovery operation and the pinned original resolved configuration. It starts a
new technical instance for the same owned COMMITTING session/cycle. The original
instance, UNKNOWN receipt and recovery record remain immutable. This bounded
transition supports the first implemented task with no task advance intent, an
IMPLEMENTING cycle and an unchanged product/plan/branch. Later task recovery,
integration-only intent, foreign ownership, missing recovery, active owners and
changed criteria, provider/model or controller refuse before validation.

The historical reader uses the private diagnostic authentication path and the
original signing key, model, bindings and closed Native checkpoints. It rechecks
the original task work with the current pure evaluator. Historical configuration
is data; no old package module is loaded. Normal execution of the historical model
continues to require current implementation pins. The source configuration and
historical evidence roots must be protected from the new Native actors.

The current entry receipt retains the proof digest. Three deterministic bindings
admit that exact source, select the phase and observe retained task work. Their
closed contracts distinguish the original Native producer from a current activity;
they grant no implementation or validation success. Current validation, task
advance and verification receive current operation receipts. After a legitimate
progress transition, its existing causal chain governs the new context; the
historical records and first product snapshot remain pinned. No facts or Native events
are imported into the new instance.

For a longer plan, validate the first task's ordered test references. A confirmed
first advance bound to the retained work, its evaluation and its current validation
returns control to ordinary task selection at ordinal two. Only that first receipt
allows later work to change the live product while retaining the first snapshot
as historical evidence. The final task still requires the full test set before
verification. A one-task plan validates the full set and verifies immediately.

The execution host receives prior contributor identities through a private reader
before opening a Native session. They supplement the current review exclusion
set, without importing old resources or falsely assigning them the new scope.
Independent review still requires its separate fresh read-only session. Native
budgets are not renewed by this entry, and accepted mode/alignment decisions are
not asked again. This targeted continuation is not a full single-candidate P0 run.

### Retained verification before independent audit

`retained_verification` is a second bounded entry for a completed single-task
`retained_validation` origin whose audit selection is accepted while its cycle
is VERIFYING. It names that selection and a protected, hash-bound original
configuration. It does not generalize arbitrary version migration or recursively
import another retained-verification instance.

The private reader authenticates the original history with its own model,
bindings and signing key. It requires settled operations and closed or explicitly
reconciled Native allocations, then rechecks the task-progress/verification
bridge, original audit selection and exact current product and context. The
current audit selection reads the genuine validator evidence through the
current qualified profile. Any changed source, unsettled effect, foreign owner,
changed provider/model/controller or stale verification refuses before an audit
session opens. Diagnostic authentication is selected only by this private reader;
normal execution of an old model still requires current binding pins.

A new technical instance retains the proof in an ordinary operation journal,
skips mode, planning, implementation and validation, and requests a fresh
independent auditor. Prior contributor identities supplement current exclusions.
The auditor's result and subsequent decisions belong to the new instance; the
original validation and verification receipts stay attributed to their origin.
Closure rechecks that same historical machine evidence. No original record,
UNKNOWN, budget or deadline is rewritten. This adds no storage concept or
backend requirement and does not establish final P0 completion.

During the retained audit's trusted-worker preparation, the current Native
dispatch already owns the effect fence. Historical reads accept that owner only
through a private synchronous assertion of its exact authenticated reservation,
running signed dispatch, live parent, physical lock and canonical fence. The
assertion runs again after awaited historical reads. Generic entry/diagnostic
reads still refuse any pending owner. Foreign, returned, stale or substituted
owners cannot use this path; it grants no effect, ownership transfer, closure,
allocation or budget renewal. Read-only preparation without the owner held does
not qualify this boundary.

After confirmed Native owner retirement, historical admission authenticates the
original lease, disposition receipt and archived owner bytes. The archived file
must retain its device, inode, size, link count, mode and modification time.
Its change time is an observation of metadata updates, including Windows sandbox
ACL refreshes; it is not a persistent identity pin. The signed retirement digest
remains immutable historical evidence. This comparison applies only to completed
retirement history. Live ownership, in-flight retirement, read races, replaced
files, changed bytes and resource fences retain their existing strict checks.
The observer proves current retained evidence, not the absence of every past
metadata or content-write event. It grants no resumption, write or Native budget.

### Retained independent audit after a blocked evaluation

`retained_audit` is bounded to a `retained_verification` origin whose latest
accepted operation is `cycle_audit_evaluate`, blocked without effect by the
archived-owner witness check. It names that operation and the protected original
configuration. Every Native allocation must be closed, every operation settled,
the original audit independent and non-contributing, and the same owned cycle
still VERIFYING with unchanged product, plan and machine evidence. No original
instance, failed receipt, checkpoint, consumption or decision is rewritten.

The private historical reader authenticates original model/binding signatures,
the completed Native result and its exact context, artifact snapshot and prior
verification chain. Current entry binds the resulting proof to a new technical
instance for the same session/cycle. Current `cycle_audit_evaluate` v2 input is
empty: the fixed host selects the latest authenticated audit activity, or this
explicitly admitted retained audit when no current activity exists. V1 remains
readable as historical data. The current evaluator and qualified validation
reader recheck the report before issuing a new receipt; the producer remains
attributed to its original instance. Ordinary model implementation pins still
apply and cannot be bypassed by a JSON option.

This route skips mode, work, validation and the Native auditor. It grants no
closure or risk acceptance; the next actual closure question still requires
the human decision. Later corrective work follows its ordinary fresh audit
route. Budgets are not transferred or renewed by this deterministic entry.

### Closure receipt authentication and commit

Receipt source authentication retains the common five-second authority bound.
Reconstructing the current closure subject can require several canonical reads
through a retained audit and verification chain. The fixed STANDARD host performs
that reconstruction after authentication, in a local pre-commit guard, rather
than inside the external authority callback. The guard cannot supply or replace
a receipt, facts, permissions or an authorization.

Before the ordinary reducer/CAS, closure admission rechecks the exact signed
review, operation journal, instance and current authority. Cancellation, changed
source material or a concurrent receipt acceptance refuses the write. The guard
is a host-composed function, never a capability selected by serialized process
data. This separates source liveness from local domain validation without
increasing the authority timeout or weakening closure freshness. Historical
model pins and decisions are not migrated by this change.

Session closure uses this same guard for its complete admission, R05 physical
proof and canonical session subject. Source authentication keeps its five-second
bound; the two former reconstructions inside that callback are removed. The
local guard still rejects a changed subject, journal or instance before the
receipt event can be accepted. A timed-out, already receipted Human choice is
retained; this change alone grants no cross-version execution of its old model.

Session-branch integration uses the same local commit guard. The current Git,
canonical session/cycle and retained closure/delivery chain are reconstructed
after bounded Human authentication, then the journal and instance are rechecked
before CAS. The two previous reconstructions inside the five-second callback
are removed. This changes neither consent scope nor the integration effect
preconditions. A receipted decision remains immutable on timeout; resumption
across implementation versions still requires an explicit compatible entry.

### Retained closure decision before terminal effects

`retained_closure` names a completed, acknowledged Human retention receipt that
has not yet been accepted by its original `retained_audit` instance. The original
configuration is protected data, pinned both by the locator and by every signed
operation snapshot. The original model and journal signatures authenticate the
history; they cannot authorize execution of that old model with new code.

The fixed reader requires one final closure intention, a single completed
no-effect retention result, no active Native allocation and settled earlier
operations. It verifies the original inbox and question, rechecks the original
independent audit, qualified machine evidence and exact current owned VERIFYING
cycle. A changed configuration, product, subject, decision or pending owner
refuses. No new answer, signature, inbox claim or synthetic Human receipt is
created. The original instance and every old result remain unchanged.

The current entry records a proof digest under its ordinary operation journal.
The root skips audit evaluation and Human capture only for this admitted entry.
The ordinary review pair is a pinned call; its deterministic/Human order remains
unchanged. Inlining the sequential delivery group preserves the 288-node root
bound. `cycle_close_record` v2 has empty input: the host selects the latest
accepted current decision, or this explicitly retained source if no current
decision exists. V1 remains readable as historical data and as the internal
close-plan subject. Current closure still requires its own grant, owner, CAS and
postconditions; entry proof is neither a terminal result nor skill completion.

During the close writer's fresh pre-effect observation, the private reader may
receive that writer's exact synchronous owner assertion. It propagates only
through the retained verification chain and is rechecked across awaits. JSON
cannot assert ownership; ordinary inspection still refuses a pending owner.
This adds no canonical concept, store, backend requirement or budget renewal.

After an accepted confirmed terminal writer, the fixed host uses a separate
historical evidence reader. It authenticates the unchanged original instances,
journals, inbox, independent Native report and qualified validation files, and
matches the entry proof and exact decision material carried by that writer.
It does not require the former VERIFYING documents to remain current after
their authorized terminal transition. The terminal checkpoint and completion
hook still verify the actual owning session, cycle, product and canonical
postimages, current admission, owner and CAS. This historical reader admits no
new closure, imports no receipt and cannot be selected through operation JSON.

The terminal reader returns the original closure question only after this
writer/material verification, for both ordinary and retained decisions. The
promotion authority consumes that private verified result rather than opening
the historical Human journal under the successor instance's key. It still
requires the accepted current final closure, the matching question/decision and
cycle identities, and the correlated physical checkpoint event. This supplies
closure provenance, not a promotion choice or permission. Baseline promotion
continues to require its own explicit Human decision and current admission.

### Retained completed cycle at the promotion boundary

`retained_completion` names one confirmed final closure in a settled
`retained_closure` origin. Its last accepted operation must select that exact
completion, before any promotion question. A new technical instance preserves
the original project, session, cycle and product. The protected original
configuration, complete accepted journal prefix, closed Native allocations,
original retention proof, qualified validation, physical final-hook event and
terminal Git receipt are authenticated under their original authorities.

Entry additionally requires the current owned DONE cycle, its OPEN session and
explicit `attached_cycles` membership, COMMITTING mode, unchanged branch/HEAD,
clean checkout, exact latest canonical writer postimages and no pending owner.
The signed entry retains a digest of this finite source. Subsequent historical
reads authenticate that same immutable source; current promotion and session
ports independently check their own subjects and postimages after permitted
effects. They do not require pre-effect documents to remain unchanged forever.
The reader never executes an old model with new bindings or imports old receipt
events. A changed history, binding, product, owner or source refuses.

The published route skips terminal writes and the already completed R05, then
selects the historical closure and checkpoint for the current promotion review.
Selection v2 retains both identities; v1 stays readable. Entry-selection v6 adds
this completed-cycle branch separately from active-cycle work resumption.
The corrective sequence is regrouped without changing its leaf order, keeping
the existing node and child bounds. Promotion acceptance rechecks its complete
current subject in the fixed local commit guard after bounded Human-source
authentication. No new signature ceremony, Native allocation, budget reset,
canonical concept or persistence backend is introduced. Source probes, public
entry, Human capture and later effects must be qualified separately.
Current pre-effect closure inspection retains all its VERIFYING checks.

### Retained objective agreement after completion

A clean promotion diagnosis can still encounter the lexical `objective_delta`
signal for the same session and cycle goals. The retained-completion host may
reuse the original Human alignment opinion only when there is no newer local
drift decision. Its owning reader authenticates the original protected
configuration, signed journals, accepted Human inbox, source authority, saved
Native context, canonical report and exact physical R05 event. It does not
rebuild the old question using current documents or search behind a later
nominal finalizer for a more convenient opinion.

The projection requires the same OPEN session and attached owned DONE cycle,
exact objectives, COMMITTING mode, branch, HEAD and product, plus the current
complete clean Native diagnosis. Disposition v2 explicitly separates that new
evaluation from the unchanged original opinion, completion anchor and scope.
Finalize-plan v4 reauthenticates this proof at the effect boundary and retains
the existing owner, CAS, current grant, other-signal and physical-event checks.
The completion reader also requires the fixed retained-source capability.
Revocation, changed objectives, foreign ownership, product/HEAD changes, new
drift, missing witnesses and malformed source data refuse.

This is a bounded authority extension of `retained_completion`; it creates no
Human receipt, renewed timestamp, Native allocation or canonical concept.
Existing historical plans and receipts remain unchanged. A new technical
instance after a refusal later in promotion needs a separately authenticated
continuation for its already recorded promotion; this change does not import
that history or make the old refused occurrence executable with new bindings.

### Recorded promotion continuation

`retained_promotion` supports one additional boundary: a retained-completion
instance with an accepted promotion, confirmed record and Git checkpoint, a
closed Native diagnosis, and a settled `STANDARD_DRIFT_GATE_BLOCKED` refusal
with no effect. The exact seven-operation prefix remains immutable. Dispatching,
UNKNOWN, later operations, foreign bindings and unclosed actors refuse entry.

The fixed reader authenticates the original configuration, Human source, signed
prefix, completion chain and Native report. Entry verifies canonical ownership,
product, branch/HEAD, clean Git and the promotion postimages. Historical drift
reading re-evaluates the saved authenticated answer against current documents;
it cannot execute historical bindings. A changed report subject refuses reuse.

Entry selection v7 records a finite proof digest and original operation IDs.
The published call resumes R05 finalization and the promotion hook, then joins
session preclosure. Hook plan v2 retains the original record request unchanged
and names its source proof; the fixed reader reauthenticates it at the effect
boundary. Preclosure reads the original promotion checkpoint and latest
authenticated postimages before the older closure history. No old receipt,
Human answer, timestamp, Native allocation or budget is migrated or renewed.

The existing work-preparation sequence is an explicit pinned call with the same
leaves and no added input or return. Root capacity remains at most 288 nodes.
Full source and installed continuation, later business effects and same-candidate
STANDARD completion remain separately qualified evidence.

### Receipted session closure continuation

`retained_session_closure` supports a retained-promotion instance at its first
session-close decision: its nine-operation prefix must be settled, with exactly
one completed/no-effect close response that was recorded but not accepted. The
source configuration, signed journals, Human inbox and closed Native history
remain immutable. The original session-start execution is separately pinned and
authenticated. Its run file and unique start event must still identify the open
run before the close writer can be prepared.

The fixed source re-evaluates the retained R05 against current canonical state,
verifies its physical report/event and reconstructs the exact original question.
Changed HEAD, scope, documents, decision, authority, model provider, execution
binding, unprotected evidence and unsettled Native history refuse. The source
is checked again before the ordinary writer acquires its effect owner. Subsequent
checkpoint/finalizer readers authenticate the retained decision material against
the accepted writer and exact canonical postimages; they do not apply the old
preimage check after their own confirmed effect.

Entry selection v8 records this derived proof and skips the settled prefix.
Session-close input v2 is empty: the fixed host selects the latest own decision
or this exact retained decision. The original v1 input in writer plans remains
unchanged. No old result is adopted or migrated. The existing close writer,
Git checkpoint, final hook and delivery checkpoint keep their grants and fences.
A separate completion selector precedes branch integration. Delivery, integration,
provider review and full STANDARD completion still require their own evidence.

Revision 2 of the pinned retained-validation call obtains its implementation ID
from local admission. The advance fact selects final verification or return to
the root. Root phase selection checks the confirmed chain before proceeding.
The root remains within 288 nodes and all Native activities remain at the root.

## Historical session-hook checkpoint-only recovery

The separate `standard-session-close-recovery.v1` route recognizes a returned
UNKNOWN at a retained session's final hook only when the signed prefix, old
configuration, original Human receipt and Native history authenticate; current
canonical documents and metadata are still the hook preimages; the original
start run is present; and the event suffix is exactly gating/reload/checkpoint
without a session-close event. Current process discovery must report two empty,
stable samples over configured target/control markers, retained owners and their
descendants. This is scoped observation, not global process closure.

Explicit execute/expect-plan retains a separately authenticated recovery record
under the operation-journal authority, acquires a new resource fence and archives
the exact abandoned lock. Attempts survive interruption. Old receipts, instance,
telemetry and business state are immutable. The result is
`reconciled_checkpoint_only`, never `no_effect`, a closed session or permission
to repeat the old operation. Finishing the session requires a separately admitted
continuation; this bounded recovery route allocates no model and asks no new
Human decision. Any close event, partial canonical write, unknown suffix, changed
subject or active/unavailable scoped process refuses recovery.

## Retained session checkpoint continuation

A completed `standard-session-close-recovery.v1` disposition permits a bounded
`retained_session_checkpoint` entry in a new technical instance. Its source is
the four-operation retained-session-closure history: accepted entry, confirmed
writer, confirmed checkpoint and returned UNKNOWN hook. The fixed reader pins
and authenticates that history, the dispatch, Native journal and signed recovery,
then authenticates the original Human choice, start run and R05 chain. It admits
only unchanged checkpoint-only events, run identity and canonical preimages with
no unsettled owner. It never edits the original instance or receipt.

The new route skips the Human, writer and checkpoint and prepares the corrected
hook under its ordinary current authority. The host selects the historical IDs;
public finalizer input v2 is empty. Nominal routes likewise select their latest
accepted checkpoint. The ordinary writer/checkpoint pair becomes a pinned call
without changing effect order or increasing the 288-node root limit. Entry
selection v9 declares the new route; historical v1-v8 outputs remain readable.
After admission, immutable historical reads remain available to verify the close
and delivery without requiring preimages that the accepted hook has changed.
The existing operation journal and recovery record remain the authorities; no
new persisted business concept, permission or migration is introduced. This
bounded continuation is not a general cross-version resume or a full-run proof.

## Session-close post-write metadata proof

The final session CAS preserves classification and ownership while advancing
`updated_at`. Its pre-write metadata hash therefore cannot authenticate the
post-write row. The confirmed v2 hook receipt retains exactly three ordered
content/metadata postimages, checked by the writer after CAS. The fixed delivery
reader verifies these against canonical rows and the content evidence before
preparing its own exact checkpoint. No current row is silently substituted for
a missing historical hash. Metadata-only changes after completion refuse.

V1 receipts remain immutable and readable. FILES v1 receipts retain their null
metadata semantics. A database v1 receipt without post-write metadata requires a
separate, explicitly qualified reanchoring path; ordinary delivery refuses with
`STANDARD_SESSION_DELIVERY_METADATA_PROOF_REQUIRED`. This change neither recloses
a session nor introduces such a reanchor, receipt migration, or permission.
The regression uses the actual hook receipt and owning postimage reader; a
fixture that injects fresh metadata at delivery cannot establish this claim.

### Retained confirmed session delivery

A separate `retained_session_delivery` entry handles the exact two-operation
retained-checkpoint instance after its confirmed session finalizer. Historical
configuration, model, instance, accepted journal MACs, recovery and original
Human/R05 chain remain immutable. The fixed reader verifies the single close
event, removed start run, closed canonical focus and current Git/owner state.

For a legacy v1 database finalizer, missing metadata evidence is not synthesized.
A fresh admission accepts only the existing default normative profile for the
session, current state and context snapshot. Content must match the confirmed
close evidence. Its metadata digests and evidence basis enter a new accepted
entry proof; changes across awaits or before the delivery effect refuse. This
read-only observation grants neither a metadata write nor a session reclose.
Other metadata profiles refuse. Current v2 finalizers retain exact post-CAS
metadata checks, without this legacy admission.

The model routes retained delivery directly to the Git checkpoint, while the
ordinary writer/checkpoint/finalizer remain a pinned call and checkpoint-only
recovery still reaches the finalizer. Public delivery input v2 is empty; only
the host supplies the authenticated finalizer ID to the unchanged internal
checkpoint plan. Branch integration, PR review, merge and post-merge guarantees
remain separate qualification boundaries. This entry proves a new technical
continuation, not restart of the original instance or complete P0.

### Integration after retained session delivery

The session integration authority may receive a fixed retained-cycle reader
only for the bounded retained-session-delivery entry. This reader authenticates
the original cycle closure, independent audit/validation, retained Human choice
and promotion chain with their original authorities. It verifies the selected
closure and the promotion finalizer against their recorded plans and outputs.
Current-instance acceptance remains strict for the new delivery checkpoint.
No old event or receipt is copied into the new instance.

The integration subject includes the historical proof digest and latest
authenticated cycle postimages, then checks current canonical session/cycle
ownership, lifecycle and branch. A missing historical capability, foreign
selection or unproved sibling still refuses. The later Human integration
decision and Git effect remain separate; a retained cycle choice is not
consent to integrate, push or merge.

### Retained integration consent before the Git effect

`retained_session_integration` covers one no-effect, acknowledged, durably
receipted Human choice that timed out before acceptance in a retained-delivery
instance. Its exact four-operation boundary has no integration dispatch or
Native journal. The fixed reader authenticates original configuration, model,
HMAC records, Human inbox/source, accepted delivery and selected cycle history.
It reconstructs the canonical subject and compares the exact Git preimage
before entry. Changed history, unsettled effects or a different subject refuse.

The successor records derived journal proof and references the original choice;
it neither accepts the receipt into the old instance nor fabricates a new Human
answer. The same integration port still checks original consent, current Git,
canonical data, grants and CAS around the physical transaction. Original
instances, receipts, first failure and budget accounting remain immutable.
This bounded profile does not admit arbitrary version migration or UNKNOWN
integration. Post-dispatch uncertainty must be reconciled on its occurrence.

Entry selection v11 adds the closed route; earlier versions remain readable.
Public integration input v2 delegates decision selection to the fixed host.
Internal v1 plans remain readable. The ordinary delivery/selection/H sequence
is now a pinned call; close routing stays in the parent fact scope. The root
remains within its existing 288-node limit. This does not establish full P0.

### Recording an already opened PR after retained integration

For a retained session-close, checkpoint or delivery origin, the PR record
authority reads current operations with the current signer and the two close
predecessors through the fixed lineage reader. That reader authenticates each
original configuration and key. Its root must match the instance/version in the
accepted entry proof. No arbitrary binding or caller-provided history lookup
is admitted. Current canonical freshness and provider observations remain duties
of the ordinary PR record authority and writer.

`retained_session_pr_open` v2 admits the separate automatic-delivery boundary:
the exact seven settled entry, delivery-checkpoint, completed-cycle-selection,
integration, admission, push and open operations, with no Native journal or
unanswered Human operation. The request pins the original instance version; the
real reducer must be ready only for PR recording. Initial admission authenticates
the accepted COMMITTING close, retained cycle history, automatic integration's
authorization and physical transaction, unchanged canonical postimages and the
same current GitHub provider/PR. The closed proof records authorization material
instead of a fabricated Human choice. Subsequent historical reads authenticate
immutable lineage while each ordinary successor owns its new current postimages.
The successor enters PR recording directly and repeats none of these effects.
V1 below remains the manual-integration compatibility boundary.

`retained_session_pr_open` admits only the settled five-operation prefix of a
retained-integration instance: entry, integration, admission, push and PR open.
Every receipt must be accepted by its original instance, with the required
confirmed or no-effect status. Extra operations, UNKNOWN, pending owners or a
Native allocation refuse. Admission authenticates the full original close and
integration lineage, conserved Human response, physical integration, canonical
postimages and live provider subject. A new technical instance starts at the
ordinary PR record writer; it never repeats integration, push or opening.

Historical journal readers use each original signing authority and pin the
protected configurations, instances, journals, recovery and allocation history.
The new accepted entry retains their digest. After admission, these immutable
facts remain distinct from current canonical freshness: the PR writer and its
successors own their new postimages. Requiring the old close postimages after
an accepted PR write would reject the authorized progression. The reader is
bounded to seven exact predecessors, not an arbitrary cross-instance lookup.
It recaptures history after provider awaits and refuses any changed evidence.
Delivery's finalizer identity comes from its signed plan and matching output;
an empty public input cannot replace that reference.

Entry selection v12 and closed entry/proof contracts keep older variants
readable. Public PR record input v2 delegates selection to the fixed host;
historical v1 and internal plans remain readable. Four deterministic opening
operations move unchanged into a pinned call, keeping the root within 288 nodes.
No canonical store, receipt migration, permission, Native renewal or complete
qualification claim is introduced.

### Retained external merge from a settled review wait

Entry selection v13 permits `retained_external_merge` only from the settled
five-operation retained-PR prefix: entry, record, checkpoint, update and content
observation. Its fixed reader verifies the signed lineage, accepted integration
decision, provider identity, original transport context, canonical postimages,
local/remote delivery head and current two-parent merge. An outstanding effect
owner, Native journal, control reservation or delivered event refuses admission.
The original instance remains immutable. The successor records a new admission
and captures a fresh external merge event, preserving the original delivery's
timestamp and identity. It follows the existing pretriage incident disposition
and R09 suffix; it establishes neither review approval nor nominal merge proof.

The provider context used to verify the old push is the original context, whose
identity includes its host instance. The successor provider must have the same
manifest apart from that instance ID, and the same protected profile. This
explicit comparison does not discard a changed transport hash in an old receipt.
History is checked again after live provider awaits. No current business
decision is inferred from historical routing facts. A fixed nested call keeps
the root model within its existing limit.

### Provider verification before control delivery

The fixed operation host completes bounded provider verification before calling
the reducer's local control authority. A private invocation-scoped witness binds
the exact signed inbox record and delivery; authored input cannot supply it.
The local authority rechecks that record and the current context under its
unchanged five-second bound. Provider verification keeps its own 60-second bound
for review and merge sources. The host rechecks the capture, context and merge
freshness after the provider await, and the reducer still enforces instance CAS.
Concurrent calls cannot reuse another invocation's witness. Failed verification
retains the reservation and delivers no event; a retained accepted event repairs
acknowledgement without consulting the provider again. This change neither
refreshes expired captures nor authorizes migration of a frozen instance.

### Continuation from an expired reserved merge capture

An explicit `retained_external_merge_capture` entry derives a new proof from a
settled one-entry retained-merge predecessor. Its original signed reservation
and capture must still match that waiting occurrence and remain reserved. The
capture must have expired; live or already delivered evidence is not eligible.
The fixed source authenticates the complete inherited delivery, provider binding
and canonical postimages, observes the same current two-parent merge, and checks
history and effect ownership again after provider reads.

The successor records its own admission and a local routing selection. It does
not consume the old reservation, alter timestamps, manufacture a control event
or reissue a merge. Disposition question v3 names the historical reserved capture
and the accepted successor entry receipt, before the existing R09 suffix. A new
business disposition remains necessary; expired evidence alone grants nothing.
This bounded route adds no general receipt migration or expiry exception.

The published graph preserves root size and call fact isolation. A fixed call
holds the captured-disposition suffix; its generated one-space JSON fits the
unchanged 256 KiB file bound. Historical two-space assets remain readable.

## Retained R09 completion after an accepted captured merge

A technical instance may continue the same session after the captured-merge
instance has accepted its L1 disposition and fetch. Admit only that exact settled
prefix, preserving every predecessor and its original authority. Use the
accepted opening from the authenticated lineage instead of assuming it belongs
to the successor. Preserve cross-instance order by the accepted continuation
entry and exact source IDs; never synthesize reducer events or migrate receipts.

The original provider binding remains necessary to authenticate its fetch
witness. New execution uses the successor's current grant. The independent R09
reader searches the bounded canonical process inventory for one authenticated
completion matching the canonical opening. Missing or ambiguous proof refuses
admission. This is a derived evidence lookup, not a new canonical store.

This bounded route does not qualify arbitrary version migration, L2 incident
continuation, Native execution or an uninterrupted STANDARD nominal journey.

## Recorded R09 choice after capture expiry

A completed no-effect Human receipt can outlive its five-minute question before
the reducer accepts it. A separate retained_post_merge_decision entry admits
only this bounded case: an admitted retained-post-merge prefix, optional accepted
system question dispositions, and one receipted but unaccepted fast-forward
choice. Its acknowledged inbox and original signed source must authenticate
historically; no interrupted claim, UNKNOWN, refusal or accepted choice qualifies.
The original instance, question, receipt, source and timestamps remain immutable.

The successor authenticates the complete original lineage and provider binding,
then observes the same source branch, exact local/remote tips, merge, proof ref
and fetch receipt named in the Human question. A changed subject or revoked
source refuses. The accepted successor entry is the new admission proof; it
does not fabricate acceptance in the original instance. A current executor
grant and exact Git plan govern the effect. Before execution the fixed source
rechecks the historical choice and current subject. Under the Git port's owned
locks it rechecks authority/history while that port independently fences the
exact tips, index and files. No global question-age limit is changed or renewed.

A fixed call contains only fast-forward, then calls the existing R09 measurement,
alignment and completion suffix. This preserves the existing 256-operation
limit. Independent completion lookup recognizes the new entry and authenticates
its retained choice as well as the original opening and fetch. This is a derived
continuation proof, not a canonical store, implicit migration or new merge.
The local pilot observation exception does not establish an authenticated
product chat channel or a complete nominal P0 run.

### R09 return and canonical discovery

An installed recorded-decision continuation confirmed the local fast-forward
and accepted R09 completion, then incorrectly entered ordinary session delivery.
Entry selection v17 clears the work request for retained merge entries while
keeping their explicit merge route. The full composed-return regression must
reach the terminal without another integration, push, merge or Human decision.
Historical v1-v16 entry outputs and original instances remain immutable.

Independent completion discovery exceeded the 32 MiB worker limit because a
path inventory transferred every artifact body. PostgreSQL and SQLite now
provide a separate path-only read capability. It selects the same canonical
scope, retains bounds and refuses unsupported inventory; it does not fall back
to a projection, raise the byte limit or change full-content listing. A worker
output-limit refusal stays distinct from backend unavailability. Existing
accepted completion receipts can be verified without replaying their effects.

### Native response ceilings

Native authorization expresses a numeric response ceiling or `max_responses:
null`. The ordinary Codex app-server execution uses `null` and records every
completed response. Its existing authorization, deadlines, storage and
process supervision apply.

A numeric ceiling still requires enforcement before starting a model
response. The Codex app-server reports completed responses, so this
configuration refuses a numeric ceiling before allocating a worker. Only
an authenticated new epoch can widen an existing ceiling. The journal
retains the observed response and storage debits across epochs.

### Native storage stop evidence

The worker deducts room for the sized Native checkpoint and the next bounded
evidence payload from the working portion of the existing storage budget.
Closure can spend that room on the checkpoint and retains the supervisor and
worker footer reserve. A preventive storage stop keeps its failure and known
debit in the authenticated allocation. If observed storage growth leaves
insufficient room for sealing, the controlled stdout result carries that
failure and the allocation remains subject to reconciliation.

### Owner retirement after a read-only Native storage stop

The existing v1 owner-retirement action also admits a closed read-only storage
interruption without a final checkpoint. Its private diagnostic proof uses the
signed returned dispatch as the exact pre-assignment anchor, validates the final
read-only assignment and reobserves the signed product preimage and terminated
creator. Execution history authentication retains its checkpoint requirements.
The bounded diagnostic supplies no accepted result or known consumption. Exact
operator consent, physical owner/fence checks and a separate retirement receipt
remain required. A later continuation and Native grant have their own admission.

### Windows Native deployment qualification

Windows deployment evidence identifies the exact AIDN archive and the Native
client obtained through its documented publisher distribution channel. The
qualification uses the normal installer or updater and a cold, bounded Native
launch with the environment's ordinary endpoint protection active.
A detection or the need for an exclusion blocks the deployment verdict for
the affected candidate. Local transport prototypes and their build helpers
stay outside the deployment package. Component tests of a prototype supply
evidence for that component.

### Interrupted Native implementation

A matched failed return with one scoped task implementation assignment can
admit resource reconciliation after a response overrun. Its proof binds
the unchanged product preimage, exact canonical prefix, assignment and
independently confirmed resource closure. The prior allocation and assigned
occurrence remain in the signed history with the complete observed debit.
The original occurrence retains its unknown business outcome. The journal
refuses subsequent generations on that interrupted instance and requires
fresh context for a later attempt.

### Read-only Native answer rejection and physical ownership

A separate SQL-only historical recovery entry admits one closed R05 auditor
assignment whose typed answer was rejected. Its fixed diagnostic verifies the
original configuration and model source, signed process and allocation history,
matched failed return, checkpoint delta, worker and OS closure, unchanged product
and terminated creator. Exactly one new resource and assignment, no new result,
and the unchanged inherited history are required. Write-capable actors, other
failures, changed products and unresolved closure refuse.

The existing v1 owner-disposition writer binds this private witness into its
signed subject and reobserves it during physical retirement. An explicit saved
action and exact digest authorize only that retirement. Original process,
allocation, dispatch, rejected report and consumption remain unchanged; a
separate receipt grants neither accounting reconciliation, business completion,
Native renewal nor resumption. Current code cannot execute historical bindings.
The entry supplies no Native or business executor and creates no new store.

### Workflow and PostgreSQL artifact command scope

The artifact command worker and the workflow project authority need only
the scope ID. After checking project activation, the workflow can use the
same shortcut as the worker. Both use the complete environment pair
`AIDN_PROJECT_ID` and `AIDN_WORKSPACE_ID` to build the current scope without
launching a second Git discovery for that ID. Both check the workspace
files and locator on every such request. The worker retains the absolute
target as the legacy scope. A missing or
blank ID requires full workspace resolution. Snapshot readers, activation,
checkout checks and transaction fences keep their own observations.

The command worker loads the persistence selector and PostgreSQL adapter
directly. The ordinary store and administration paths use the same selector.
The worker resolves the configured backend for each request, refuses a
change to SQLite before opening a store, and never imports the SQLite store
or the administration adapters for these commands. Mutation requests retain
a dedicated child process, the original deadline and all transaction fences.

### Reconciliation artifact projection

The PostgreSQL worker imports the shared row conversions directly. Only
`list-reconciliation` loads the projection and journal validators, before
opening its read-only transaction. SQLite keeps its synchronous projection.
Both paths check each new inventory. The separate write process, permissions
and deadlines are unchanged.

Reconciliation retains a complete canonical artifact identity and metadata
inventory while transferring only the bodies its instance reader consumes.
The additive project-artifact port performs this fixed projection inside the
same canonical statement and transaction, before the PostgreSQL worker response.
SQLite applies the same projection to its single statement. All content hashes
and recognized record shapes and paths are checked before foreign bodies are
omitted. Unknown namespaces remain observed artifacts. Decision and control
inboxes keep their bodies for the existing operation and event crosslinks.

This read capability changes no canonical row, schema, owner, receipt or source
authority. The reader still authenticates current records and reobserves the
inventory and context before returning a diagnostic. Content, row and transport
bounds remain in force; an unsupported adapter or truncated inventory refuses
the observation. A successful observation grants neither resource closure nor
business resumption. A failed Native report remains failed.

## Capturing an operator answer

The delivery tool prepares immutable review copies under the protected host home
from the configured canonical artifact port. It verifies content and available
metadata hashes from the exact question; supplementary R05 documents require its
bound, authenticated, accepted evaluation. A second observation and pending-question
check precede presentation. The view labels local Markdown links to the copies
and an index. It never substitutes checkout projections for PostgreSQL or SQLite.
Question/session reads remain free from materialization.

For a nominal COMMITTING session whose owned cycles are DONE, the form displays
the complete proposed session report and next delivery step before the choice.
Closing transmits that displayed report and a rationale derived from the explicit
choice; refusal, defer and cancellation transmit no report. Other contexts keep
the explicit report fields. The Human schema and runtime admission stay unchanged.
A malformed captured reply remains historical evidence, not an accepted decision.
The desktop elicitation message is plain text. It names the principal documents
without Markdown or paths. On first preparation, delivery returns a `review_ready`
packet whose Markdown links must be presented in the chat before calling delivery
again. That notice neither consumes a decision nor proves that anyone read the
documents. The subsequent form still requires only one Human choice. Previously
prepared copies remain verified and reusable; no additional Human confirmation
or signature is introduced by document preparation.

The Codex MCP transport presents a prepared STANDARD question using form
elicitation. The registered operator connection holds its Ed25519 key in
memory. The runtime checks the signed response against the enrolled registry
before durable publication and verifies it again when accepting the operation.
The source and the operation receipt remain available after a host restart.
Chat history records the declared choice. Authenticating a historical message
requires evidence from its issuing interface. A connection public key is
eligible only after independent binding to the project operator.

Historical text recovery uses the existing signed human source and the same
decision inbox and journal. The trusted launcher narrows lookup to a thread
and enrolled principal. The source signature covers the exact question,
choice, thread/turn/message reference and digest of the original UTF-8 text.
Codex history, account status and the lookup arguments grant no authority.
Redelivery identifies the accepted source and message evidence in the signed
operation result and confirms the same receipt on the workflow instance.

### Redelivery of a retained Codex form answer

An issuer delivery lease does not require another UI answer when the original
event was retained but its delivery did not complete. The enrolled issuer may
sign a fresh technical delivery of that event only after authenticating the
original envelope and form evidence against the exact current question, thread,
key and allowed choice. Every business field and the UI request identity remain
the same. A new source reference and evidence digest identify the new delivery;
its protected pending directory retains the original signed envelope unchanged.
Ordinary fresh-source verification and canonical operation acceptance still
govern delivery. An explicitly expired question or revoked authority refuses.
The retry grants no Native renewal and creates no new Human event. A retained
successor resumes after interruption without another form or signature step.

### Project installation and issuer authority

The protected STANDARD host admits an explicit
`standard-project-authorization.v1` revision through the installation
transaction. Admission checks the independent administrator's public key from
the protected host home, the resolved project and runtime scope, the next
revision and the exact previous digest. Atomic publication of each signed
revision makes installation retryable and preserves the previous records.
Projects with a shared database apply an approved revision on each execution
host. Checkout configuration and installation assets supply no signing keys.

The active contract narrows the human source verifier to the enrolled issuer
and the listed question contract and choice. A native Codex form issuer
additionally binds the allowed desktop client and thread. Its protected
private key signs the result correlated with one outstanding request on the
desktop MCP connection. The verifier checks the evidence digest across the
thread, request, operation, full question and normalized claim. Principals
using historical message recovery provide the signed Codex message reference.
The verifier binds the original question using the existing
`standard-host-source.v1` envelope and rechecks the active authority.
An anchored home requires its enrollment and refuses legacy human sources.
Legacy unanchored homes retain their historical rules. An accepted matching
receipt is independently readable from its original journal and process event.
Revocation stops further source verification under the revoked issuer.

The project authority signs policy only. Business acceptance still comes
from the authenticated interface, as a signed exact claim submitted through the
ordinary inbox. Revocation and replacement require another approved revision.
Installation enrollment adds no business acceptance or automatic promotion,
merge, model use, or other execution permission.

A form result establishes origin in the enrolled software channel of the
current Codex session. The launcher checks that the process is a child of
the trusted desktop package before loading its issuer key. The form requires
only the business answer. Its trust boundary is the installed software and
the protected project host, including the workstation administrator.

### Windows platform operator authority

A separate exact-plan installation action opens Windows elevation and creates
an ES256 credential through the native platform WebAuthn API. The plan names
the Windows user, resolved project and runtime scope, Codex thread, loopback
origin and permitted question and choice pairs. Windows protects the private
key. The elevated installer publishes the matching public authority under an
administrator-owned machine registry key. Installation validates the exact
plan and reuses an identical already-enrolled authority.

An opted-in STANDARD request pins that public authority's digest. The fixed
host reads it from the machine registry when it verifies a human source. It
checks a top-level WebAuthn assertion with user presence and user verification
against the enrolled key. The challenge covers the full human claim, exact
question, source reference, random nonce and pinned authority. Evidence refers
to the panel action in the bound chat. A missing or replaced authority refuses
the request. Existing host-source and Codex message recovery contracts remain
readable under their respective authority paths.

The panel publishes a verified answer through the existing protected inbox.
The canonical operation and process journals remain the receipt authority.
Enrollment and an accepted business decision grant no Native execution budget.

### Checkpointed promotion after a rejected read-only diagnosis

A separate `retained_promotion` v2 origin handles an ordinary session stopped
immediately after its accepted promotion checkpoint. All original operation
journals must be signed, receipted and settled. The last Native allocation must
be the single read-only R05 assignment supported by the rejected-answer observer,
with its original configuration and signed assessment pinned under protected
roots and a confirmed owner retirement matching the same dispatch and generation.
The retired physical witness remains required; this entry does not release locks.

The reader authenticates accepted cycle retention and promotion, current product,
SQL session/cycle ownership and COMMITTING focus, Git branch/HEAD, clean worktree,
and promotion postimages/metadata before entry. Original provider, model, host
and binding scope must remain compatible; all protected roots are retained.
Changed or missing evidence, unresolved operation effects or a foreign owner
refuse admission. A distinct technical instance records the source proof. The
old instance, signed receipts, failure and unknown Native accounting stay intact.

The graph skips session initialization, mode choice, implementation, cycle closure,
promotion choice, business record and checkpoint. It requests a fresh read-only
R05 under the current execution grant, then the ordinary objective review,
promotion finalization and session preclosure. A rejected answer cannot be used
as an accepted evaluation. Existing v1 continuation remains finalization-only.

Entry selection v18 and the closed v2 proof are derived journal evidence, not a
new store or effect authority. Catalogue v8 raises only its binding inventory
bound from 256 to 264; previous schemas are unchanged. The current graph has
255 authored bindings after sharing the corrective close call.
Session-delivery routing remains in the root scope that owns the authenticated
entry facts. Calls start with empty local facts; they cannot inherit those facts
or choose a default branch in their absence. Only the selected ordinary or
checkpoint preparation sequence is grouped into a pinned call with an empty
interface. A delivered session goes directly to the integration preparation;
retained integration skips that preparation. Ordinary and corrective close
paths share the same writer/checkpoint/final-hook call. These structures preserve
leaf order, the 288-node root bound and 256 KiB model-file bound, and add no Human
question, Native occurrence or effect grant. Historical instances keep their
own model and receipts; continuation authenticates the retained close decision.

Retained session-closure entry/proof v2 covers the separate accepted-close
boundary: an exact checkpointed-promotion origin, eleven settled operations and
one subsequent call waiting for an inaccessible routing fact. The request pins
the original instance hash; the proof retains its post-decision event digest.
The signed Human choice is authenticated historically and its current subject
is reobserved. The originating checkpointed-promotion retirement is revalidated
against its accepted entry; it supplies neither accounting reconciliation nor
complete closure of the historical Native journal. V1 remains limited to its
unaccepted close boundary. A successor technical instance may continue the same
session and cycle through the separately granted close writer, checkpoint and
final hook without another Human choice, session initialization or Native run.

Source acceptance, fixture routing and installed real execution are reported
separately. Neither source proof nor owner retirement reconciles unknown model
consumption, closes the old Native journal, grants execution, or proves P0.

## PostgreSQL writes during public session initialization

The explicit session initialization action may keep one dedicated writer child
until the action returns. The synchronous artifact port sends one request at a
time. Every request resolves its backend and scope, opens its own PostgreSQL
client and runs its own transaction with the existing locks and CAS. The host
continues to own the grants, signed intent, effect fence, projection and receipt.
Custom launch environments and injected runners retain their individual launches.

A missed reply stops further requests to the writer. After business dispatch
returns, the host waits for observed child closure before recording its outcome
with the ordinary transport. A lost business CAS acknowledgement keeps UNKNOWN;
a refusal before business dispatch retains its original effect classification. The committed artifact is never resubmitted
by the transport. Startup, cancellation and acknowledgment latency consume the
caller's existing timeout. The action closes the child before returning.
