#!/usr/bin/env node
/**
 * Sync docs/shared/ from the canonical copy in kodditor/reveec-core.
 *
 * Resolution order:
 *   1. Checkout at REVEEC_CORE_PATH, then /agent/repos/reveec-core, then ../reveec-core
 *   2. GitHub Contents API (REVEEC_DOCS_TOKEN or GITHUB_TOKEN)
 *        optional REVEEC_CORE_REF (default: main) selects branch/tag/SHA
 *
 * Usage:
 *   node scripts/docs-sync.mjs           # write into docs/shared
 *   node scripts/docs-sync.mjs --check   # fail (exit 1) if local drifts from canonical
 *
 * If the canonical folder does not exist yet, exits 0 with a warning.
 * If no token/sibling is available in --check mode, exits 0 with a clear skip warning.
 */

import { createHash } from "node:crypto";
import {
  access,
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LOCAL_SHARED = path.join(ROOT, "docs", "shared");
const OWNER = "kodditor";
const REPO = "reveec-core";
const REMOTE_PATH = "docs/shared";
const checkOnly = process.argv.includes("--check");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function listFilesRecursive(dir) {
  const out = [];
  async function walk(current, prefix = "") {
    const entries = await readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const rel = path.posix.join(prefix, entry.name);
      const abs = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(abs, rel);
      } else if (entry.isFile()) {
        out.push(rel);
      }
    }
  }
  if (await exists(dir)) {
    await walk(dir);
  }
  return out.sort();
}

async function fileHash(filePath) {
  const buf = await readFile(filePath);
  return createHash("sha256").update(buf).digest("hex");
}

async function mirrorDiff(leftDir, rightDir) {
  const leftFiles = await listFilesRecursive(leftDir);
  const rightFiles = await listFilesRecursive(rightDir);
  const all = new Set([...leftFiles, ...rightFiles]);
  const problems = [];
  for (const rel of [...all].sort()) {
    const left = path.join(leftDir, rel);
    const right = path.join(rightDir, rel);
    const leftExists = await exists(left);
    const rightExists = await exists(right);
    if (!leftExists) {
      problems.push(`missing locally: ${rel}`);
      continue;
    }
    if (!rightExists) {
      problems.push(`extra locally: ${rel}`);
      continue;
    }
    if ((await fileHash(left)) !== (await fileHash(right))) {
      problems.push(`content drift: ${rel}`);
    }
  }
  return problems;
}

async function copyTree(fromDir, toDir) {
  await rm(toDir, { recursive: true, force: true });
  await mkdir(path.dirname(toDir), { recursive: true });
  await cp(fromDir, toDir, { recursive: true });
}

async function resolveSiblingShared() {
  const candidates = [
    process.env.REVEEC_CORE_PATH ? path.resolve(process.env.REVEEC_CORE_PATH) : null,
    "/agent/repos/reveec-core",
    path.resolve(ROOT, "..", "reveec-core"),
    path.resolve(ROOT, "..", "..", "reveec-core"),
  ].filter(Boolean);

  for (const coreRoot of candidates) {
    const shared = path.join(coreRoot, "docs", "shared");
    if (!(await exists(shared))) continue;
    const s = await stat(shared);
    if (s.isDirectory()) {
      return { kind: "sibling", dir: shared, coreRoot };
    }
  }
  return null;
}

async function githubGetJson(url, token) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "reveec-web-docs-sync",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (res.status === 404) return { status: 404, json: null };
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${res.status} for ${url}: ${text}`);
  }
  return { status: res.status, json: await res.json() };
}

async function downloadGithubShared(destDir) {
  const token = process.env.REVEEC_DOCS_TOKEN || process.env.GITHUB_TOKEN || "";
  if (!token) {
    return { ok: false, reason: "no-token" };
  }

  const ref = process.env.REVEEC_CORE_REF || "main";
  const rootUrl = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${REMOTE_PATH}?ref=${encodeURIComponent(ref)}`;
  const { status, json } = await githubGetJson(rootUrl, token);
  if (status === 404 || !json) {
    return { ok: false, reason: "missing-remote" };
  }

  await rm(destDir, { recursive: true, force: true });
  await mkdir(destDir, { recursive: true });

  async function downloadEntry(entry, relativeDir) {
    if (entry.type === "dir") {
      const { status: st, json: children } = await githubGetJson(entry.url, token);
      if (st === 404 || !Array.isArray(children)) return;
      for (const child of children) {
        await downloadEntry(child, path.posix.join(relativeDir, entry.name));
      }
      return;
    }
    if (entry.type !== "file") return;
    const targetRel = path.posix.join(relativeDir, entry.name);
    const targetAbs = path.join(destDir, targetRel);
    await mkdir(path.dirname(targetAbs), { recursive: true });
    if (entry.encoding === "base64" && entry.content) {
      await writeFile(targetAbs, Buffer.from(entry.content, "base64"));
      return;
    }
    const raw = await fetch(entry.download_url, {
      headers: { Authorization: `Bearer ${token}`, "User-Agent": "reveec-web-docs-sync" },
    });
    if (!raw.ok) throw new Error(`Failed to download ${entry.path}`);
    await writeFile(targetAbs, Buffer.from(await raw.arrayBuffer()));
  }

  if (Array.isArray(json)) {
    for (const entry of json) {
      await downloadEntry(entry, "");
    }
  } else if (json.type === "file") {
    await downloadEntry(json, "");
  }

  return { ok: true, reason: "github", tokenUsed: true };
}

async function materializeCanonical(tempDir) {
  const sibling = await resolveSiblingShared();
  if (sibling) {
    await copyTree(sibling.dir, tempDir);
    return { ok: true, source: `sibling:${sibling.coreRoot}` };
  }

  const remote = await downloadGithubShared(tempDir);
  if (remote.ok) {
    const ref = process.env.REVEEC_CORE_REF || "main";
    return { ok: true, source: `github:kodditor/reveec-core/docs/shared@${ref}` };
  }
  return { ok: false, reason: remote.reason };
}

async function main() {
  const tempDir = await mkdtemp(path.join(tmpdir(), "reveec-docs-shared-"));
  try {
    const result = await materializeCanonical(tempDir);

    if (!result.ok) {
      if (result.reason === "no-token") {
        console.warn(
          "[docs:sync] SKIP: no sibling ../reveec-core/docs/shared and no REVEEC_DOCS_TOKEN/GITHUB_TOKEN. " +
            "Create a fine-grained PAT with Contents:Read on kodditor/reveec-core and add repo secret REVEEC_DOCS_TOKEN.",
        );
        process.exit(0);
      }
      if (result.reason === "missing-remote") {
        const ref = process.env.REVEEC_CORE_REF || "main";
        console.warn(
          `[docs:sync] SKIP: kodditor/reveec-core@${ref} has no docs/shared yet. Keeping local mirror.`,
        );
        process.exit(0);
      }
      console.warn(`[docs:sync] SKIP: ${result.reason}`);
      process.exit(0);
    }

    const files = await listFilesRecursive(tempDir);
    if (files.length === 0) {
      console.warn("[docs:sync] SKIP: canonical docs/shared is empty.");
      process.exit(0);
    }

    console.log(`[docs:sync] source=${result.source} files=${files.length}`);

    if (checkOnly) {
      if (!(await exists(LOCAL_SHARED))) {
        console.error("[docs:sync] FAIL: docs/shared missing locally while canonical exists.");
        process.exit(1);
      }
      const problems = await mirrorDiff(LOCAL_SHARED, tempDir);
      if (problems.length > 0) {
        console.error("[docs:sync] FAIL: drift detected against canonical docs/shared:");
        for (const problem of problems) console.error(`  - ${problem}`);
        console.error(
          "Run `pnpm docs:sync` and commit the result (or change files in reveec-core).",
        );
        process.exit(1);
      }
      console.log("[docs:sync] OK: docs/shared matches canonical.");
      process.exit(0);
    }

    await copyTree(tempDir, LOCAL_SHARED);
    // Ensure marker README if core didn't ship one yet.
    const marker = path.join(LOCAL_SHARED, "README.md");
    if (!(await exists(marker))) {
      await writeFile(
        marker,
        `# Shared docs (mirrored)\n\nCanonical source: \`kodditor/reveec-core/docs/shared\`.\nDo not edit files here — change them in reveec-core and run \`pnpm docs:sync\`.\n`,
      );
    }
    console.log(`[docs:sync] wrote ${LOCAL_SHARED}`);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error("[docs:sync] error:", error);
  process.exit(1);
});
