import path from "node:path";
import { buildRuntimeScopeId } from "./runtime-project-context-service.mjs";
import { readExplicitArtifactScopeIds } from "./workspace-resolution-service.mjs";
import {
  normalizeRuntimePersistenceBackend,
  readAidnProjectConfig,
  resolveConfigRuntimePersistence,
  resolveConfigStateMode,
  normalizeStateMode,
} from "../../lib/config/aidn-config-lib.mjs";
import { createPostgresRuntimeArtifactStore } from "../../adapters/runtime/postgres-runtime-artifact-store.mjs";

function resolveBackendFromCompatibility(configData) {
  const configPersistence = resolveConfigRuntimePersistence(configData);
  if (configPersistence?.backend) {
    return null;
  }
  return "sqlite";
}

export function resolvePreferredConnectionRef(explicitConnectionRef, resolvedConnectionRef) {
  const explicit = String(explicitConnectionRef ?? "").trim();
  if (explicit) {
    return explicit;
  }
  const resolved = String(resolvedConnectionRef ?? "").trim();
  return resolved || "";
}

export function resolveEffectiveRuntimePersistence({
  targetRoot = ".",
  backend = "",
  connectionRef = "",
  configData = null,
  env = process.env,
} = {}) {
  const resolvedConfigData = configData ?? readAidnProjectConfig(targetRoot).data;
  resolveConfigStateMode(resolvedConfigData);
  normalizeStateMode(env.AIDN_STATE_MODE);
  const explicitBackend = normalizeRuntimePersistenceBackend(backend);
  if (explicitBackend) {
    const configured = resolveConfigRuntimePersistence(resolvedConfigData);
    const configuredRef = configured?.backend === explicitBackend ? configured.connectionRef : null;
    return {
      backend: explicitBackend,
      source: "cli",
      explicit: true,
      connectionRef: String(connectionRef ?? "").trim() || configuredRef || null,
      config: null,
    };
  }

  const envBackend = normalizeRuntimePersistenceBackend(env.AIDN_RUNTIME_PERSISTENCE_BACKEND);
  if (envBackend) {
    return {
      backend: envBackend,
      source: "env",
      explicit: true,
      connectionRef: String(env.AIDN_RUNTIME_PERSISTENCE_CONNECTION_REF ?? "").trim() || null,
      config: null,
    };
  }

  const configPersistence = resolveConfigRuntimePersistence(resolvedConfigData);
  if (configPersistence?.backend) {
    return {
      backend: configPersistence.backend,
      source: "config-runtime-persistence",
      explicit: true,
      connectionRef: configPersistence.connectionRef ?? null,
      config: configPersistence,
    };
  }

  return {
    backend: resolveBackendFromCompatibility(resolvedConfigData),
    source: "compatibility-fallback",
    explicit: false,
    connectionRef: null,
    config: null,
  };
}

// The worker only executes PostgreSQL commands. Recheck the configured
// backend on each request before opening a client, including on the read thread.
export function executeRuntimeArtifactCommand({ targetRoot, action, options }) {
  const root = path.resolve(targetRoot ?? ".");
  const resolution = resolveEffectiveRuntimePersistence({ targetRoot: root });
  if (resolution.backend !== "postgres") throw new Error("ARTIFACT_BACKEND_CHANGED");
  const ids = readExplicitArtifactScopeIds(root);
  const store = createPostgresRuntimeArtifactStore({
    targetRoot: root,
    ...(ids && { runtimeProjectContext: { runtime_scope_id: buildRuntimeScopeId(ids), legacy_scope_key: root } }),
    connectionRef: resolvePreferredConnectionRef(null, resolution.connectionRef),
  });
  return store.executeArtifactCommand(action, options);
}
