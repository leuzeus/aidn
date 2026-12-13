import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { readAidnProjectConfig, resolveConfigStateMode, validateAidnProjectConfig } from "../../lib/config/aidn-config-lib.mjs";
import { resolveEffectiveRuntimePersistence, resolveRuntimeSqliteFile } from "./runtime-persistence-service.mjs";
import { createProjectArtifactStore } from "./project-artifact-store-service.mjs";
import { assertProjectArtifactPathInventory, assertProjectReconciliationArtifactInventory, assertProjectMarkdownArtifactInventory } from "../../core/ports/project-artifact-store-port.mjs";
import { agentRunPhysicalPath, readAgentRunFile } from "./agent-run-configuration-service.mjs";
import { artifactContentHash, artifactMetadataHash } from "../../core/workflow/artifact-compare-swap.mjs";
import { buildCanonicalFromMarkdown } from "../../lib/workflow/markdown-render-lib.mjs";
import { shadowHash } from "../../core/workflow/shadow-json.mjs";
import { validateJsonSchema } from "../../core/contracts/json-schema-validator.mjs";
import ownerSchema from "../../core/contracts/workflow-definition/process-local-effect-owner.v1.schema.json" with { type: "json" };
import { exactFileIdentity, resolveFileStatDevice } from "../../lib/fs/exact-file-identity.mjs";
import { currentStandardDispatchContext } from "./standard-dispatch-context.mjs";
import { createLocalArtifactResourceFence } from "./local-artifact-resource-fence.mjs";

export const STANDARD_ARTIFACT_MAX_BYTES = 1048576;
export const STANDARD_ARTIFACT_INVENTORY_MAX_BYTES = 16777216;
export const standardFail = code => { throw Object.assign(new Error(code), { code }); };
const fail = standardFail;

// Business artifacts keep their existing authority. This port never imports a
// visible projection to compensate for a missing/unavailable canonical backend.
export function createStandardWorkflowArtifacts({ targetRoot, env = process.env }) {
  const root = agentRunPhysicalPath(path.resolve(targetRoot), { directory: true });
  function describe() {
    const config = readAidnProjectConfig(root).data; validateAidnProjectConfig(config);
    const stateMode = resolveConfigStateMode(config) ?? "dual";
    if (env.AIDN_STATE_MODE && env.AIDN_STATE_MODE.trim().toLowerCase() !== stateMode) fail("STANDARD_STATE_MODE_CONFLICT");
    const persistence = resolveEffectiveRuntimePersistence({ targetRoot: root, env });
    if (config.runtime?.persistence?.backend === "postgres" && persistence.backend !== "postgres") fail("STANDARD_CANONICAL_BACKEND_CONFLICT");
    return { state_mode: stateMode, backend: persistence.backend, source: persistence.source,
      connection_ref: persistence.connectionRef, database: true };
  }
  function relative(value) {
    if (typeof value !== "string" || !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,191}$/.test(value)
      || value.split("/").some(part => [".", "..", ".git", ".aidn", ".codex"].includes(part))) fail("STANDARD_ARTIFACT_PATH_INVALID");
    return value;
  }
  function open(readOnly) {
    const current = describe();
    if (current.backend === "sqlite" && !fs.existsSync(resolveRuntimeSqliteFile({ targetRoot: root }))) fail("STANDARD_CANONICAL_STORE_UNAVAILABLE");
    return createProjectArtifactStore({ targetRoot: root, readOnly, existingOnly: true, env });
  }
  function readRow(name, row, selected, required) {
    if (row && (row.content_format !== "utf8" || typeof row.content !== "string" || artifactContentHash(row.content) !== row.sha256))
      fail("STANDARD_ARTIFACT_INTEGRITY_INVALID");
    if (!row && required) fail("STANDARD_REQUIRED_ARTIFACT_MISSING");
    return { path: name, content: row?.content ?? null, sha256: row?.sha256 ?? null, source: selected.backend };
  }
  function read(name, { required = false } = {}) {
    relative(name); const selected = describe(); let row = null;
    const store = open(true);
    try { row = store.getArtifact(name); } finally { store.close(); }
    return readRow(name, row, selected, required);
  }
  function readMany(names, { required = [], includeMetadata = false } = {}) {
    const requiredNames = new Set(required), selected = describe();
    const paths = names.map(relative), store = open(true);
    try {
      if (store.backend !== selected.backend) fail("STANDARD_CANONICAL_BACKEND_CONFLICT");
      const rows = store.getArtifacts(paths);
      if (shadowHash(describe()) !== shadowHash(selected)) fail("STANDARD_CANONICAL_BACKEND_CONFLICT");
      return paths.map((name, index) => {
        const row = rows[index], observed = readRow(name, row, selected, requiredNames.has(name));
        return includeMetadata ? { ...observed, metadata_sha256: row ? artifactMetadataHash(row) : null } : observed;
      });
    } finally { store.close(); }
  }
  function compareAndSwap(change) {
    if (!activeOwner) fail("STANDARD_EFFECT_OWNER_REQUIRED");
    fence().assert(activeOwner.lease);
    relative(change.path); const selected = describe();
    {
      const store = open(false);
      try {
        if (typeof store.compareAndSwapArtifact !== "function") fail("STANDARD_CANONICAL_CAS_REQUIRED");
        const isSession = /^sessions\/S\d+\.md$/.test(change.path);
        const cycle = /^cycles\/(C\d+)[^/]*\/status\.md$/.exec(change.path), kind = isSession ? "session" : cycle ? "cycle_status" : change.path === "RUNTIME-STATE.md" ? "runtime_state" : "other";
        const family = kind === "runtime_state" ? "derived" : "normative";
        store.compareAndSwapArtifact({ expectedSha256: change.before_sha256, artifact: { path: change.path, kind, family,
          content_format: "utf8", content: change.after, canonical_format: "markdown-canonical-v1",
          canonical: buildCanonicalFromMarkdown(change.after, { relativePath: change.path, classification: { kind, family, ...(cycle ? { subtype: "status" } : {}) } }),
          ...(cycle ? { cycle_id: cycle[1], subtype: "status" } : {}), ...(isSession ? { session_id: path.basename(change.path, ".md") } : {}) } });
      } finally { store.close(); }
      return { committed: true, projection: selected.state_mode === "dual" ? "pending" : "not_requested" };
    }
  }
  function project(names) {
    if (activeOwner) fence().assert(activeOwner.lease);
    const selected = describe();
    if (selected.state_mode === "db-only") return { requested: false };
    const store = open(false);
    try { return store.materializeArtifacts({ targetRoot: root, auditRoot: "docs/audit", onlyPaths: names, dryRun: false }); }
    finally { store.close(); }
  }
  function metadataHash(name) {
    relative(name);
    const store = open(true);
    try { const row = store.getArtifact(name); return row ? artifactMetadataHash(row) : null; } finally { store.close(); }
  }
  function compareAndSwapPreservingMetadata(change) {
    if (!activeOwner) fail("STANDARD_EFFECT_OWNER_REQUIRED");
    fence().assert(activeOwner.lease);
    relative(change.path);
    if (!Object.hasOwn(change, "before_metadata_sha256") || change.before_metadata_sha256 !== null && !/^[a-f0-9]{64}$/.test(change.before_metadata_sha256)) fail("STANDARD_METADATA_PREIMAGE_REQUIRED");
    const selected = describe();
    const store = open(false);
    try {
      const previous = store.getArtifact(change.path);
      if ((previous ? artifactMetadataHash(previous) : null) !== change.before_metadata_sha256) fail("STANDARD_ARTIFACT_METADATA_CONFLICT");
      const session = /^sessions\/(S\d+)(?:[-_.][^/]*)?\.md$/.exec(change.path), cycle = /^cycles\/(C\d+)[^/]*\/status\.md$/.exec(change.path);
      const kind = session ? "session" : cycle ? "cycle_status" : "other";
      const artifact = { ...(previous ?? { path: change.path, kind, family: "normative", subtype: cycle ? "status" : change.path === "HANDOFF-PACKET.md" ? "handoff_packet" : null,
        session_id: session?.[1] ?? null, cycle_id: cycle?.[1] ?? null, gate_relevance: 0, classification_reason: "standard_workflow_creation",
        source_mode: "explicit", entity_confidence: 1, legacy_origin: null }),
        content_format: "utf8", content: change.after, sha256: undefined, size_bytes: undefined, mtime_ns: undefined,
        updated_at: new Date().toISOString(), canonical_format: "markdown-canonical-v1", canonical_json: undefined };
      artifact.canonical = buildCanonicalFromMarkdown(change.after, { relativePath: change.path,
        classification: { kind: artifact.kind, family: artifact.family, ...(artifact.subtype ? { subtype: artifact.subtype } : {}) } });
      const metadata_sha256 = artifactMetadataHash(artifact);
      store.compareAndSwapArtifact({ artifact, expectedSha256: change.before_sha256,
        ...(change.before_metadata_sha256 === null ? {} : { expectedMetadataSha256: change.before_metadata_sha256 }) });
      return { committed: true, projection: selected.state_mode === "db-only" ? "not_requested" : "pending", metadata_sha256 };
    } finally { store.close(); }
  }
  // Local serialization is not distributed ownership. Canonical CAS still
  // protects each DB row; crash/concurrent-owner recovery remains explicit.
  const lock = () => agentRunPhysicalPath(path.join(root, ".aidn/runtime/standard-workflow/effects.lock"), { missing: true });
  let selectedFence;
  const fence = () => selectedFence ??= createLocalArtifactResourceFence({ targetRoot: root, stateMode: describe().state_mode });
  let activeOwner = false;
  function withLocalEffectOwner(planSha, operation) {
    if (!/^[a-f0-9]{64}$/.test(planSha)) fail("STANDARD_EFFECT_OWNER_PLAN_INVALID");
    const borrowed = currentStandardDispatchContext()?.artifactContinuation;
    if (borrowed) {
      if (activeOwner || borrowed.plan_sha256 !== planSha || typeof borrowed.assertCurrent !== "function"
        || !/^op_[a-f0-9]{40}$/.test(borrowed.operation_id ?? "")) fail("STANDARD_EFFECT_OWNER_REQUIRED");
      // The disposition controller has durably reserved and acquired this exact
      // resource fence. Borrowing neither acquires another lease nor declares a
      // physical lock that does not exist. Only that controller may release it.
      fence().assert(borrowed.lease); borrowed.assertCurrent();
      activeOwner = { owner: { plan_sha256: planSha }, lease: borrowed.lease, borrowed };
      return Promise.resolve().then(operation).finally(() => { activeOwner = false; });
    }
    const token = randomUUID(), owner = { contract_version: "process-local-effect-owner.v1", token, pid: process.pid,
      scope_sha256: shadowHash({ physical_root: root }), plan_sha256: planSha, created_at: new Date().toISOString() };
    if (validateJsonSchema(owner, ownerSchema, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_EFFECT_OWNER_INVALID");
    const dispatch = currentStandardDispatchContext();
    // The host signs the exact owner and proposed fence before either the fence
    // CAS or filesystem allocation. A proposal never holds a lease or grants an
    // effect. Standalone legacy callers still have no signed dispatch capability.
    const prepared = dispatch ? fence().prepareAcquire({ expectedSha256: fence().read().content_sha256 }) : null;
    dispatch?.reserveLocalOwner(owner, prepared);
    let lease;
    try { lease = fence().acquire(prepared ? { prepared, expectedSha256: prepared.previous_sha256 } : {}); }
    catch (cause) { cause.effect_status = "no_effect"; throw cause; }
    // A crash here remains discoverable through the signed proposed token even
    // if no lock file or retrospectively observed physical identity exists yet.
    dispatch?.localFenceAcquired(owner, lease);
    const file = lock(); let descriptor;
    try { fs.mkdirSync(path.dirname(file), { recursive: true }); descriptor = fs.openSync(file, "wx"); }
    catch (cause) { fence().release(lease); if (cause.code === "EEXIST") fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED"); throw cause; }
    try {
      fs.writeFileSync(descriptor, JSON.stringify(owner)); fs.fsyncSync(descriptor);
      // Signed canonical declaration and exact handle identity precede the
      // callback. The v1 lock format stays readable; no old owner is converted.
      dispatch?.declareLocalOwner(owner, exactFileIdentity(fs.fstatSync(descriptor, { bigint: true })), lease.record);
    }
    catch (cause) { fs.closeSync(descriptor); throw cause; }
    activeOwner = { owner, descriptor, lease };
    let uncertain = true;
    return Promise.resolve().then(operation).then(result => { uncertain = !["confirmed", "no_effect"].includes(result?.effect_status); return result; })
    .catch(cause => { uncertain = cause?.effect_status !== "no_effect"; throw cause; }).finally(() => {
      activeOwner = false;
      try {
        const retained = readAgentRunFile(file).value;
        const observed = resolveFileStatDevice(file, fs.lstatSync(file, { bigint: true }), () => fail("STANDARD_EFFECT_OWNER_CHANGED"));
        if (shadowHash(retained) !== shadowHash(owner)
          || shadowHash(exactFileIdentity(observed)) !== shadowHash(exactFileIdentity(fs.fstatSync(descriptor, { bigint: true }))))
          fail("STANDARD_EFFECT_OWNER_CHANGED");
        if (!uncertain) {
          // This is the original live owner's ordinary release. No reconciler
          // is allowed to unlink an abandoned lock through this port.
          fs.unlinkSync(file);
          dispatch?.releaseLocalOwner(owner);
          fence().release(lease);
        }
      } finally { fs.closeSync(descriptor); }
    });
  }
  function assertLocalEffectOwner(planSha) {
    if (!activeOwner || activeOwner.owner.plan_sha256 !== planSha) fail("STANDARD_EFFECT_OWNER_REQUIRED");
    fence().assert(activeOwner.lease);
    if (activeOwner.borrowed) { activeOwner.borrowed.assertCurrent(); return; }
    const file = lock(), retained = readAgentRunFile(file).value;
    const actual = resolveFileStatDevice(file, fs.lstatSync(file, { bigint: true }), () => fail("STANDARD_EFFECT_OWNER_CHANGED"));
    const opened = fs.fstatSync(activeOwner.descriptor, { bigint: true });
    if (!actual.isFile() || actual.nlink !== 1n || actual.ino !== opened.ino || actual.dev !== opened.dev
      || shadowHash(retained) !== shadowHash(activeOwner.owner)) fail("STANDARD_EFFECT_OWNER_CHANGED");
  }
  function inventory() {
    const selected = describe(); let names = [];
    const nameOf = name => {
      if (typeof name !== "string" || !name || name.length > 2048 || /[\\\u0000-\u001f]/.test(name)
        || path.posix.isAbsolute(name) || path.win32.isAbsolute(name) || name.split("/").some(part => !part || [".", ".."].includes(part))) fail("STANDARD_ARTIFACT_INVENTORY_INVALID");
      return name;
    };
    const store = open(true);
    try { const paths = assertProjectArtifactPathInventory(store).listArtifactPaths(10000); if (paths.length >= 10000) fail("STANDARD_ARTIFACT_INVENTORY_TRUNCATED"); names = paths.map(nameOf); }
    finally { store.close(); }
    names.sort();
    if (new Set(names.map(name => process.platform === "win32" ? name.toLowerCase() : name)).size !== names.length) fail("STANDARD_ARTIFACT_INVENTORY_AMBIGUOUS");
    return { complete: true, source: selected.backend, paths: names, sha256: shadowHash(names) };
  }
  // The scoped reader has already checked every content digest and journal.
  // For a large inventory retain the host's pinned source object once. Only
  // the exact encoding written by the journal store may share those bytes.
  // Keep the first copy charged and leave all other content fully charged.
  function shareJournalSource(rows, instanceId, modelSource, bytes) {
    const encoded = JSON.stringify(modelSource), size = Buffer.byteLength(encoded);
    if (bytes - size * (rows.length - 1) > STANDARD_ARTIFACT_INVENTORY_MAX_BYTES) return bytes;
    let retained = false;
    for (const row of rows) {
      if (row.content === null || !row.path.startsWith("workflows/operation-records/")
        || Buffer.byteLength(row.content) > STANDARD_ARTIFACT_MAX_BYTES) continue;
      const record = JSON.parse(row.content);
      if (record.intent.instance_id !== instanceId || JSON.stringify(record.preview.snapshot?.model_source) !== encoded) continue;
      record.preview.snapshot.model_source = modelSource;
      if (JSON.stringify(record) + "\n" !== row.content) continue;
      row.content = record;
      if (retained) bytes -= size;
      retained = true;
    }
    return bytes;
  }
  // A single canonical list statement supplies DB content and metadata together.
  // Do not enumerate a projection and then import it as a recovery authority.
  // This is an observation, not a transaction fence or an effect disposition.
  function observeInventory({ instanceId = null, modelSource = null } = {}) {
    const selected = describe(); let rows;
    {
      const store = open(true);
      try { rows = instanceId === null ? store.listArtifacts(10000)
        : assertProjectReconciliationArtifactInventory(store).listReconciliationArtifacts(instanceId, 10000); }
      finally { store.close(); }
      if (rows.length >= 10000) fail("STANDARD_ARTIFACT_INVENTORY_TRUNCATED");
      rows = rows.map(row => {
        if (instanceId !== null) {
          if (!/^[a-f0-9]{64}$/.test(row.sha256 ?? '') || !/^[a-f0-9]{64}$/.test(row.metadata_sha256 ?? '')
            || row.content !== null && (typeof row.content !== 'string' || artifactContentHash(row.content) !== row.sha256))
            fail('STANDARD_ARTIFACT_INTEGRITY_INVALID');
          return row;
        }
        if (row.content_format !== "utf8" || typeof row.content !== "string" || artifactContentHash(row.content) !== row.sha256)
          fail("STANDARD_ARTIFACT_INTEGRITY_INVALID");
        return { path: row.path, content: row.content, sha256: row.sha256, metadata_sha256: artifactMetadataHash(row) };
      });
    }
    let bytes = 0;
    for (const row of rows) {
      relative(row.path);
      bytes += Buffer.byteLength(row.content ?? '');
    }
    if (bytes > STANDARD_ARTIFACT_INVENTORY_MAX_BYTES && instanceId !== null && modelSource !== null)
      bytes = shareJournalSource(rows, instanceId, modelSource, bytes);
    if (bytes > STANDARD_ARTIFACT_INVENTORY_MAX_BYTES) fail("STANDARD_ARTIFACT_INVENTORY_TRUNCATED");
    rows.sort((a, b) => a.path.localeCompare(b.path, "en"));
    if (new Set(rows.map(row => process.platform === "win32" ? row.path.toLowerCase() : row.path)).size !== rows.length)
      fail("STANDARD_ARTIFACT_INVENTORY_AMBIGUOUS");
    return { source: selected.backend, binding_sha256: shadowHash(selected), rows };
  }
  function listDatabaseArtifacts(expectedBackend) {
    const store = open(true);
    try {
      if (expectedBackend && store.backend !== expectedBackend) fail("STANDARD_CANONICAL_BACKEND_CONFLICT");
      const rows = assertProjectMarkdownArtifactInventory(store).listMarkdownArtifacts(10000);
      if (rows.length >= 10000) fail("STANDARD_ARTIFACT_INVENTORY_TRUNCATED");
      return rows;
    } finally { store.close(); }
  }
  function selectTopology(names, readRequired, pattern, idKey, ambiguity) {
    const result = names.map(name => [name, pattern.exec(name)]).filter(([, match]) => match)
      .map(([name, match]) => ({ ...readRequired(name), [idKey]: match[1] }))
      .sort((a, b) => a[idKey].localeCompare(b[idKey], "en", { numeric: true }));
    if (new Set(result.map(row => BigInt(row[idKey].slice(1)).toString())).size !== result.length) fail(ambiguity);
    return result;
  }
  const selectSessions = (names, readRequired) => selectTopology(names, readRequired,
    /^sessions\/(S\d+)(?:[-_.][^/]*)?\.md$/, "session_id", "STANDARD_SESSION_ID_AMBIGUOUS");
  const selectCycles = (names, readRequired) => selectTopology(names, readRequired,
    /^cycles\/(C\d+)[^/]*\/status\.md$/, "cycle_id", "STANDARD_CYCLE_ID_AMBIGUOUS");
  const readRequired = name => read(name, { required: true });

  function postgresTopology(selected) {
    const rows = listDatabaseArtifacts("postgres");
    if (shadowHash(describe()) !== shadowHash(selected)) fail("STANDARD_CANONICAL_BACKEND_CONFLICT");
    const byPath = new Map(rows.map(row => [row.path, row]));
    if (byPath.size !== rows.length) fail("STANDARD_ARTIFACT_INVENTORY_AMBIGUOUS");
    const names = [...byPath.keys()];
    const readObserved = name => readRow(relative(name), byPath.get(name), selected, true);
    return {
      readRequired: readObserved,
      sessions: () => selectSessions(names, readObserved),
      cycles: () => selectCycles(names, readObserved),
    };
  }
  // A caller may select both kinds from one inventory transaction. Later
  // observations acquire a new inventory, including under an effect fence.
  function observeTopology() {
    const selected = describe();
    return selected.backend === "postgres" ? postgresTopology(selected) : { readRequired, sessions, cycles };
  }
  function sessions() {
    const selected = describe();
    if (selected.backend === "postgres") return postgresTopology(selected).sessions();
    return selectSessions(listDatabaseArtifacts().map(row => row.path), readRequired);
  }
  function cycles() {
    const selected = describe();
    if (selected.backend === "postgres") return postgresTopology(selected).cycles();
    return selectCycles(listDatabaseArtifacts().map(row => row.path), readRequired);
  }
  return Object.freeze({ root, describe, read, readMany, inventory, observeInventory, observeTopology, sessions, cycles, metadataHash, compareAndSwapPreservingMetadata, compareAndSwap, project, withLocalEffectOwner, assertLocalEffectOwner,
    resourceFence: () => fence(), localOwnerPending: () => fs.existsSync(lock()), ownerPending: () => fs.existsSync(lock()) || fence().read().record?.state === "held" });
}
