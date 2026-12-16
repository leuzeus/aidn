import crypto from "node:crypto";
import { normalizeHotArtifactSubtype } from "../../lib/sqlite/workflow-db-schema-lib.mjs";

function canonicalToJson(value) {
  if (!value || typeof value !== "object") {
    return null;
  }
  return JSON.stringify(value);
}

function parseCanonical(value) {
  if (typeof value !== "string" || value.trim().length === 0) {
    return null;
  }
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function hashBuffer(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function resolveContent(input) {
  if (Buffer.isBuffer(input.content)) {
    const format = input.content_format ?? "base64";
    return {
      content_format: format,
      content: format === "utf8" ? input.content.toString("utf8") : input.content.toString("base64"),
      bytes: input.content.length,
      sha256: input.sha256 ?? hashBuffer(input.content),
    };
  }
  if (typeof input.content === "string") {
    if (input.content_format === "base64") {
      const buffer = Buffer.from(input.content, "base64");
      return {
        content_format: "base64",
        content: input.content,
        bytes: buffer.length,
        sha256: input.sha256 ?? hashBuffer(buffer),
      };
    }
    const buffer = Buffer.from(input.content, "utf8");
    return {
      content_format: "utf8",
      content: input.content,
      bytes: buffer.length,
      sha256: input.sha256 ?? hashBuffer(buffer),
    };
  }
  const canonicalJson = canonicalToJson(input.canonical);
  if (canonicalJson) {
    const buffer = Buffer.from(canonicalJson, "utf8");
    return {
      content_format: null,
      content: null,
      bytes: buffer.length,
      sha256: input.sha256 ?? hashBuffer(buffer),
    };
  }
  return {
    content_format: null,
    content: null,
    bytes: Number(input.size_bytes ?? 0),
    sha256: input.sha256 ?? hashBuffer(Buffer.from(String(input.path ?? ""), "utf8")),
  };
}

export function normalizeArtifact(input) {
  const now = new Date();
  const content = resolveContent(input);
  const mtimeNsRaw = input.mtime_ns ?? `${Math.round(now.getTime() * 1_000_000)}`;
  const mtimeNs = String(mtimeNsRaw);
  return {
    path: String(input.path ?? "").replace(/\\/g, "/"),
    kind: String(input.kind ?? "other"),
    family: String(input.family ?? "unknown"),
    subtype: normalizeHotArtifactSubtype(input.path, input.subtype) ?? input.subtype ?? null,
    gate_relevance: Number(input.gate_relevance ?? 0),
    classification_reason: input.classification_reason ?? null,
    content_format: content.content_format,
    content: content.content,
    canonical_format: input.canonical_format ?? null,
    canonical_json: canonicalToJson(input.canonical),
    sha256: content.sha256,
    size_bytes: Number(input.size_bytes ?? content.bytes),
    mtime_ns: mtimeNs,
    session_id: input.session_id ?? null,
    cycle_id: input.cycle_id ?? null,
    source_mode: input.source_mode ?? "explicit",
    entity_confidence: Number(input.entity_confidence ?? 1),
    legacy_origin: input.legacy_origin ?? null,
    updated_at: input.updated_at ?? now.toISOString(),
  };
}

export function mapArtifactRow(row) {
  if (!row) {
    return null;
  }
  return {
    path: row.path ?? null,
    kind: row.kind ?? "other",
    family: row.family ?? "unknown",
    subtype: row.subtype ?? null,
    gate_relevance: Number(row.gate_relevance ?? 0),
    classification_reason: row.classification_reason ?? null,
    content_format: row.content_format ?? null,
    content: row.content ?? null,
    canonical_format: row.canonical_format ?? null,
    canonical: parseCanonical(row.canonical_json),
    sha256: row.sha256 ?? null,
    size_bytes: Number(row.size_bytes ?? 0),
    mtime_ns: row.mtime_ns ?? null,
    session_id: row.session_id ?? null,
    cycle_id: row.cycle_id ?? null,
    source_mode: row.source_mode ?? "explicit",
    entity_confidence: Number(row.entity_confidence ?? 1),
    legacy_origin: row.legacy_origin ?? null,
    updated_at: row.updated_at ?? null,
  };
}
