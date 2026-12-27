import { normalizeArtifact, mapArtifactRow } from './artifact-row.mjs';
import { buildRuntimeHeadRows } from '../../application/runtime/runtime-relational-projection-service.mjs';
import { analyzeStructuredArtifact, extractStructuredField } from '../../lib/workflow/structured-artifact-parser-lib.mjs';
import { POSTGRES_RUNTIME_RELATIONAL_TARGET_SCHEMA_VERSION } from '../../application/runtime/postgres-runtime-persistence-contract-service.mjs';
import { guardCanonicalMutation } from './agent-execution-fence.mjs';
import { assertArtifactCompareDelete, assertArtifactCompareDeleteRequest, assertArtifactCompareSwap } from '../../core/workflow/artifact-compare-swap.mjs';
import { prepareLockedArtifactReplacement } from '../../lib/workflow/artifact-replacement-lib.mjs';

// All identifiers below are internal constants; values always use parameters.
function upsertSql(table, columns, keys, source = `VALUES (${columns.map((_, i) => '$' + (i + 1)).join(',')})`) {
  return `INSERT INTO aidn_runtime.${table} (${columns.join(',')})
    ${source}
    ON CONFLICT (${keys.join(',')}) DO UPDATE SET
    ${columns.filter(c => !keys.includes(c)).map(c => `${c}=EXCLUDED.${c}`).join(',')}`;
}

function upsert(client, table, row, keys) {
  return client.query(upsertSql(table, Object.keys(row), keys), Object.values(row));
}

// Both representations belong to the same conditional write. Send the content
// once and project the exact stored columns, including nulls, into the blob.
function storeArtifact(client, row) {
  const columns = ['scope_key', 'artifact_id', 'content_format', 'content', 'canonical_format',
    'canonical_json', 'sha256', 'size_bytes', 'updated_at'];
  const artifact = upsertSql('artifacts', Object.keys(row), ['scope_key', 'path']);
  const blob = upsertSql('artifact_blobs', columns, ['scope_key', 'artifact_id'], 'SELECT * FROM saved_artifact');
  return client.query(`WITH saved_artifact AS (${artifact} RETURNING ${columns.join(',')})
    ${blob}`, Object.values(row));
}

function mapped(row) {
  return mapArtifactRow(row && { ...row, canonical_json: row.canonical_json == null
    ? null : JSON.stringify(row.canonical_json) });
}

export function validateArtifactPath(value, auditRoot = 'docs/audit') {
  const name = String(value ?? '').replace(/\\/g, '/');
  const prefix = String(auditRoot).replace(/\\/g, '/').replace(/\/$/, '');
  if (!name || /^[A-Za-z]:|^\//.test(name) || name.includes(':')
      || name.split('/').some(part => !part || part === '.' || part === '..')
      || name.toLowerCase().startsWith(prefix.toLowerCase() + '/')) {
    throw new Error('ARTIFACT_PATH_MUST_BE_AUDIT_RELATIVE');
  }
  return name;
}

export const POSTGRES_ARTIFACT_READ_BATCH_LIMIT = 16;

function artifactPaths(values, auditRoot) {
  if (!Array.isArray(values) || !values.length || values.length > POSTGRES_ARTIFACT_READ_BATCH_LIMIT
      || values.some(value => typeof value !== 'string')) throw new Error('ARTIFACT_READ_BATCH_INVALID');
  const paths = values.map(value => validateArtifactPath(value, auditRoot));
  if (new Set(paths).size !== paths.length) throw new Error('ARTIFACT_READ_BATCH_INVALID');
  return paths;
}

// Uses an existing schema and scope only. No adoption, DDL or projection rebuild.
export async function executePostgresArtifactCommand(client, scopes, action, options = {}) {
  if (action === 'compare-and-delete') assertArtifactCompareDeleteRequest(options);
  const writing = ['upsert', 'compare-and-swap', 'compare-and-delete', 'replace'].includes(action);
  if (!['upsert', 'compare-and-swap', 'compare-and-delete', 'replace', 'get', 'get-many', 'list', 'list-markdown', 'list-paths', 'list-reconciliation'].includes(action)) throw new Error('ARTIFACT_COMMAND_UNSUPPORTED');
  const paths = action === 'get-many' ? artifactPaths(options.paths, options.auditRoot) : null;
  const artifactPath = ['list', 'list-markdown', 'list-paths', 'list-reconciliation'].includes(action) || paths ? null
    : validateArtifactPath(['upsert', 'compare-and-swap'].includes(action) ? options.artifact?.path : options.path, options.auditRoot);
  // Only reconciliation needs the journal validators. Load them before opening the transaction.
  const projection = action === 'list-reconciliation'
    ? await import('../../core/workflow/reconciliation-artifact-projection.mjs') : null;
  await client.query(writing ? 'BEGIN' : 'BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
  try {
    await client.query("SET LOCAL statement_timeout = '15000ms'");
    const schema = await client.query('SELECT MAX(schema_version) AS version FROM aidn_runtime.schema_migrations WHERE schema_name=$1', ['aidn_runtime']);
    if (Number(schema.rows[0]?.version) !== POSTGRES_RUNTIME_RELATIONAL_TARGET_SCHEMA_VERSION) {
      throw new Error('ARTIFACT_SCHEMA_MIGRATION_REQUIRED');
    }
    // Serialize artifact updates with bulk replacement and supervised claims,
    // using the common table-before-scope lock order.
    if (writing) await client.query('LOCK TABLE aidn_runtime.artifacts IN SHARE ROW EXCLUSIVE MODE');
    const found = await client.query('SELECT DISTINCT scope_key FROM aidn_runtime.index_meta WHERE scope_key = ANY($1::text[])', [scopes]);
    const present = new Set(found.rows.map(row => row.scope_key));
    if (!present.size || present.size !== found.rows.length || [...present].some(key => !scopes.includes(key))) {
      throw new Error('ARTIFACT_CANONICAL_SCOPE_MISSING_OR_AMBIGUOUS');
    }
    // The adapter supplies resolved runtime identity before its legacy path,
    // just as loadSnapshot does. Coexistence is not competing authority: once
    // canonical metadata exists, no artifact-level fallback or legacy write.
    const scope = scopes.find(key => present.has(key));
    // The reservation and the artifact write share this transaction and scope.
    // Keep the table -> scope lock order used by supervised run reservation.
    if (writing) await guardCanonicalMutation(client, scope);
    let result;
    if (action === 'list-paths') {
      const limit = Math.max(1, Math.min(10000, Math.floor(Number(options.limit) || 50)));
      result = (await client.query('SELECT path FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 ORDER BY path LIMIT $2', [scope, limit])).rows.map(row => row.path);
    } else if (action === 'list-markdown') {
      const limit = Math.max(1, Math.min(10000, Math.floor(Number(options.limit) || 50)));
      result = (await client.query("SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 AND right(path, 3)='.md' ORDER BY updated_at DESC, path LIMIT $2", [scope, limit])).rows.map(mapped);
    } else if (action === 'list' || action === 'list-reconciliation') {
      const limit = Math.max(1, Math.min(10000, Math.floor(Number(options.limit) || 50)));
      result = (await client.query('SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 ORDER BY updated_at DESC, path LIMIT $2', [scope, limit])).rows.map(mapped);
      if (action === 'list-reconciliation') result = projection.projectReconciliationArtifacts(result, options.instanceId);
    } else if (action === 'get') {
      result = mapped((await client.query('SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 AND path=$2', [scope, artifactPath])).rows[0]);
    } else if (paths) {
      const { rows } = await client.query('SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 AND path=ANY($2::text[])', [scope, paths]);
      const found = new Map(rows.map(row => [row.path, mapped(row)]));
      result = paths.map(name => found.get(name) ?? null);
    } else if (action === 'compare-and-delete') {
      const current = mapped((await client.query('SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 AND path=$2', [scope, artifactPath])).rows[0]);
      assertArtifactCompareDelete({ ...options, path: artifactPath }, current);
      if ((await client.query('SELECT artifact_path FROM aidn_runtime.runtime_heads WHERE scope_key=$1 AND (artifact_path=$2 OR artifact_id IN (SELECT artifact_id FROM aidn_runtime.artifacts WHERE scope_key=$1 AND path=$2)) LIMIT 1', [scope, artifactPath])).rows.length)
        throw new Error('ARTIFACT_DELETE_PROTECTED');
      await client.query('DELETE FROM aidn_runtime.artifact_blobs WHERE scope_key=$1 AND artifact_id IN (SELECT artifact_id FROM aidn_runtime.artifacts WHERE scope_key=$1 AND path=$2)', [scope, artifactPath]);
      const removed = await client.query('DELETE FROM aidn_runtime.artifacts WHERE scope_key=$1 AND path=$2', [scope, artifactPath]);
      if (removed.rowCount !== 1) throw new Error('ARTIFACT_REVISION_CONFLICT');
      result = { path: artifactPath, deleted: true, sha256: options.expectedSha256,
        metadata_sha256: options.expectedMetadataSha256 };
    } else {
      // The locked preimage also contains the original BIGINT identity.
      // Keep the driver's value instead of decoding it through the public row.
      let replacement, existingId;
      if (action !== 'upsert') {
        const before = await client.query('SELECT * FROM aidn_runtime.v_materializable_artifacts WHERE scope_key=$1 AND path=$2', [scope, artifactPath]);
        const current = mapped(before.rows[0]);
        existingId = before.rows[0]?.artifact_id;
        if (action === 'replace') replacement = prepareLockedArtifactReplacement(current, options);
        else assertArtifactCompareSwap(options, current);
      }
      const artifact = normalizeArtifact({ ...(replacement ?? options.artifact), path: artifactPath });
      const sessionId = artifactPath.match(/^sessions\/(S\d+)(?:[-_.][^/]*)?\.md$/i)?.[1]?.toUpperCase();
      const cycleId = artifactPath.match(/^cycles\/(C\d+)[^/]*\/status\.md$/i)?.[1]?.toUpperCase();
      if ((sessionId && artifact.session_id && artifact.session_id !== sessionId)
          || (cycleId && artifact.cycle_id && artifact.cycle_id !== cycleId)) throw new Error('ARTIFACT_IDENTITY_CONFLICT');
      if (sessionId) artifact.session_id = sessionId;
      if (cycleId) artifact.cycle_id = cycleId;
      if (action === 'upsert') {
        const existing = await client.query('SELECT artifact_id FROM aidn_runtime.artifacts WHERE scope_key=$1 AND path=$2', [scope, artifactPath]);
        existingId = existing.rows[0]?.artifact_id;
      }
      const id = existingId ?? (await client.query('SELECT COALESCE(MAX(artifact_id),0)+1 AS id FROM aidn_runtime.artifacts WHERE scope_key=$1', [scope])).rows[0].id;
      const row = { scope_key: scope, artifact_id: id, ...artifact };
      await storeArtifact(client, row);
      for (const head of buildRuntimeHeadRows([{ ...row, canonical_json: (replacement ?? options.artifact).canonical }], { scopeKey: scope })) {
        const previous = await client.query('SELECT artifact_path FROM aidn_runtime.runtime_heads WHERE scope_key=$1 AND head_key=$2', [scope, head.head_key]);
        if (previous.rows[0] && previous.rows[0].artifact_path !== artifactPath) throw new Error('ARTIFACT_HEAD_PATH_CONFLICT');
        await upsert(client, 'runtime_heads', head, ['scope_key', 'head_key']);
      }
      const field = name => extractStructuredField(artifact.content ?? '', name) || null;
      if (cycleId && artifact.content_format === 'utf8') {
        await upsert(client, 'cycles', { scope_key: scope, cycle_id: cycleId,
          session_id: field('session_owner'), state: (field('state') || 'UNKNOWN').toUpperCase(),
          ...Object.fromEntries(['outcome', 'branch_name', 'dor_state', 'continuity_rule', 'continuity_base_branch',
            'continuity_latest_cycle_branch', 'continuity_decision_by'].map(key => [key, field(key)])),
          updated_at: artifact.updated_at }, ['scope_key', 'cycle_id']);
      }
      if (sessionId && artifact.content_format === 'utf8') {
        const context = analyzeStructuredArtifact(artifact.content, { classification: { kind: 'session' } }).derived_session_context;
        await upsert(client, 'sessions', { scope_key: scope, session_id: sessionId,
          branch_name: context.session_branch || field('branch'), state: field('state') || context.mode || field('mode'), owner: sessionId,
          ...Object.fromEntries(['parent_session', 'branch_kind', 'cycle_branch', 'intermediate_branch',
            'integration_target_cycle', 'carry_over_pending', 'started_at', 'ended_at'].map(key => [key, field(key)])),
          integration_target_cycle: context.primary_focus_cycle || context.integration_target_cycle,
          source_artifact_path: artifactPath, source_confidence: 1, source_mode: 'explicit', updated_at: artifact.updated_at,
        }, ['scope_key', 'session_id']);
      }
      result = mapArtifactRow(artifact);
    }
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
