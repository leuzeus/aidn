import path from "node:path";
import { createSqliteRuntimeArtifactStore } from "../../adapters/runtime/sqlite-runtime-artifact-store.mjs";
import { createSqliteRuntimePersistenceAdmin } from "../../adapters/runtime/sqlite-runtime-persistence-admin.mjs";
import { createPostgresRuntimeArtifactStore } from "../../adapters/runtime/postgres-runtime-artifact-store.mjs";
import { createPostgresRuntimePersistenceAdmin } from "../../adapters/runtime/postgres-runtime-persistence-admin.mjs";
import { assertRuntimeCanonicalSnapshotReader } from "../../core/ports/runtime-canonical-snapshot-reader-port.mjs";
import { resolveEffectiveRuntimePersistence, resolvePreferredConnectionRef } from "./runtime-artifact-command-service.mjs";

export { resolveEffectiveRuntimePersistence, executeRuntimeArtifactCommand } from "./runtime-artifact-command-service.mjs";

export function resolveRuntimeSqliteFile({
  targetRoot = ".",
  sqliteFile = ".aidn/runtime/index/workflow-index.sqlite",
} = {}) {
  return path.isAbsolute(sqliteFile)
    ? path.resolve(sqliteFile)
    : path.resolve(targetRoot, sqliteFile);
}

export function createRuntimeArtifactStore(options = {}) {
  const targetRoot = path.resolve(process.cwd(), options.targetRoot ?? ".");
  const resolution = resolveEffectiveRuntimePersistence({
    targetRoot,
    backend: options.backend,
    connectionRef: options.connectionRef,
    configData: options.configData ?? null,
    env: options.env ?? process.env,
  });
  const sqliteFile = resolveRuntimeSqliteFile({
    targetRoot,
    sqliteFile: options.sqliteFile,
  });

  if (resolution.backend === "sqlite") {
    return createSqliteRuntimeArtifactStore({
      ...options,
      sqliteFile,
    });
  }
  if (resolution.backend === "postgres") {
    return createPostgresRuntimeArtifactStore({
      ...options,
      targetRoot,
      connectionRef: resolvePreferredConnectionRef(options.connectionRef, resolution.connectionRef),
    });
  }

  throw new Error(`Runtime artifact backend "${resolution.backend}" is not implemented yet`);
}

export function createRuntimeCanonicalSnapshotReader(options = {}) {
  const store = createRuntimeArtifactStore(options);
  return assertRuntimeCanonicalSnapshotReader({
    describeBackend() {
      return store.describeBackend();
    },
    async readCanonicalSnapshot(snapshotOptions = {}) {
      return await store.loadSnapshot(snapshotOptions);
    },
  }, "RuntimeCanonicalSnapshotReader");
}

export function createRuntimePersistenceAdmin(options = {}) {
  const targetRoot = path.resolve(process.cwd(), options.targetRoot ?? ".");
  const resolution = resolveEffectiveRuntimePersistence({
    targetRoot,
    backend: options.backend,
    connectionRef: options.connectionRef,
    configData: options.configData ?? null,
    env: options.env ?? process.env,
  });
  const sqliteFile = resolveRuntimeSqliteFile({
    targetRoot,
    sqliteFile: options.sqliteFile,
  });

  if (resolution.backend === "sqlite") {
    return createSqliteRuntimePersistenceAdmin({
      ...options,
      sqliteFile,
    });
  }
  if (resolution.backend === "postgres") {
    return createPostgresRuntimePersistenceAdmin({
      ...options,
      targetRoot,
      connectionRef: resolvePreferredConnectionRef(options.connectionRef, resolution.connectionRef),
    });
  }

  throw new Error(`Runtime artifact backend "${resolution.backend}" is not implemented yet`);
}
