#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createLocalGitAdapter } from "../../src/adapters/runtime/local-git-adapter.mjs";
import { assertVcsAdapter } from "../../src/core/ports/vcs-adapter-port.mjs";
import { removePathWithRetry } from "./test-git-fixture-lib.mjs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function runGit(targetRoot, args) {
  const result = spawnSync("git", ["-C", targetRoot, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if ((result.status ?? 1) !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${String(result.stderr ?? result.stdout ?? "").trim()}`);
  }
  return String(result.stdout ?? "").trim();
}

function main() {
  let tempRoot = "";
  try {
    tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "aidn-vcs-adapter-"));
    const targetRoot = path.join(tempRoot, "repo");
    fs.mkdirSync(targetRoot, { recursive: true });

    runGit(targetRoot, ["init", "--initial-branch=main"]);
    runGit(targetRoot, ["config", "user.name", "aidn"]);
    runGit(targetRoot, ["config", "user.email", "aidn@example.test"]);

    const readmePath = path.join(targetRoot, "README.md");
    fs.writeFileSync(readmePath, "# fixture\n", "utf8");
    runGit(targetRoot, ["add", "README.md"]);
    runGit(targetRoot, ["commit", "-m", "initial"]);

    const remoteRoot = path.join(tempRoot, "origin.git");
    runGit(tempRoot, ["init", "--bare", remoteRoot]);
    runGit(targetRoot, ["remote", "add", "origin", remoteRoot]);
    runGit(targetRoot, ["push", "-u", "origin", "main"]);

    const adapter = assertVcsAdapter(createLocalGitAdapter(), "LocalGitAdapter");
    const branch = adapter.getCurrentBranch(targetRoot);
    const headCommit = adapter.getHeadCommit(targetRoot);
    function expectPair(root) {
      const pair = adapter.getBranchAndHead(root);
      assert(pair.branch === adapter.getCurrentBranch(root), "combined branch must match its standalone reader");
      assert(pair.headCommit === adapter.getHeadCommit(root), "combined HEAD must match its standalone reader");
    }
    expectPair(targetRoot);
    const unborn = path.join(tempRoot, "unborn");
    fs.mkdirSync(unborn);
    runGit(unborn, ["init", "--initial-branch=empty"]);
    expectPair(unborn);
    expectPair(path.join(tempRoot, "missing"));
    const cleanWorkingTree = adapter.hasWorkingTreeChanges(targetRoot);
    const repoRoot = adapter.getRepoRoot(targetRoot);
    const worktreeRoot = adapter.getWorktreeRoot(targetRoot);
    const gitDir = adapter.getGitDir(targetRoot);
    const gitCommonDir = adapter.getGitCommonDir(targetRoot);
    const linkedWorktree = adapter.isLinkedWorktree(targetRoot);
    const upstreamBranch = adapter.getUpstreamBranch(targetRoot);
    const syncedDivergence = adapter.getAheadBehind(targetRoot, "HEAD", upstreamBranch);
    const mainBranchExists = adapter.refExists(targetRoot, "main");
    const missingBranchExists = adapter.refExists(targetRoot, "missing/ref");

    assert(branch === "main", `expected current branch main, received ${branch}`);
    assert(headCommit !== "unknown" && headCommit.length >= 7, "expected a concrete HEAD commit");
    assert(cleanWorkingTree === false, "expected clean working tree after initial commit");
    assert(path.resolve(repoRoot) === path.resolve(targetRoot), "expected repo root to match initialized repository");
    assert(path.resolve(worktreeRoot) === path.resolve(targetRoot), "expected worktree root to match initialized repository");
    assert(gitDir && path.isAbsolute(gitDir), "expected absolute git dir for main checkout");
    assert(gitCommonDir && path.isAbsolute(gitCommonDir), "expected absolute git common dir for main checkout");
    assert(path.resolve(gitDir) === path.resolve(gitCommonDir), "expected main checkout git dir and common dir to match");
    assert(linkedWorktree === false, "expected main checkout not to be reported as linked worktree");
    assert(upstreamBranch === "origin/main", `expected upstream branch origin/main, received ${upstreamBranch}`);
    assert(syncedDivergence.known === true && syncedDivergence.ahead === 0 && syncedDivergence.behind === 0, "expected synced branch divergence after initial push");
    assert(mainBranchExists === true, "expected main branch ref to exist");
    assert(missingBranchExists === false, "expected missing ref lookup to return false");

    const linkedRoot = path.join(tempRoot, "repo-linked");
    runGit(targetRoot, ["worktree", "add", linkedRoot, "-b", "feature/worktree-fixture"]);
    const linkedRepoRoot = adapter.getRepoRoot(linkedRoot);
    const linkedWorktreeRoot = adapter.getWorktreeRoot(linkedRoot);
    const linkedGitDir = adapter.getGitDir(linkedRoot);
    const linkedGitCommonDir = adapter.getGitCommonDir(linkedRoot);
    const linkedWorktreeFlag = adapter.isLinkedWorktree(linkedRoot);

    assert(path.resolve(linkedRepoRoot) === path.resolve(linkedRoot), "expected linked worktree repo root to match linked checkout");
    assert(path.resolve(linkedWorktreeRoot) === path.resolve(linkedRoot), "expected linked worktree root to match linked checkout");
    assert(linkedGitDir && path.isAbsolute(linkedGitDir), "expected absolute git dir for linked worktree");
    assert(linkedGitCommonDir && path.isAbsolute(linkedGitCommonDir), "expected absolute git common dir for linked worktree");
    assert(path.resolve(linkedGitDir) !== path.resolve(linkedGitCommonDir), "expected linked worktree git dir to differ from common dir");
    assert(path.resolve(linkedGitCommonDir) === path.resolve(gitCommonDir), "expected linked worktree to share the same common dir as main checkout");
    assert(linkedWorktreeFlag === true, "expected linked checkout to be reported as linked worktree");

    assert(adapter.getCurrentBranch(linkedRoot) === "feature/worktree-fixture", "expected the linked checkout's own branch");
    assert(adapter.getHeadCommit(linkedRoot) === headCommit, "expected the linked checkout's own initial HEAD");
    runGit(targetRoot, ["switch", "-c", "feature/branch-observation"]);
    assert(adapter.getCurrentBranch(targetRoot) === "feature/branch-observation", "expected a fresh branch after switching on the same adapter");
    expectPair(targetRoot);
    runGit(targetRoot, ["switch", "--detach", "HEAD"]);
    expectPair(targetRoot);
    assert(adapter.getCurrentBranch(targetRoot) === "unknown", "expected the retained detached-HEAD fallback");
    assert(adapter.getHeadCommit(targetRoot) === headCommit, "expected a concrete unchanged HEAD while detached");
    runGit(targetRoot, ["switch", "main"]);
    assert(adapter.getCurrentBranch(targetRoot) === "main", "expected a fresh branch after reattaching HEAD");
    assert(adapter.getCurrentBranch(path.join(tempRoot, "missing")) === "unknown", "expected the retained Git-failure fallback");
    assert(adapter.getHeadCommit(path.join(tempRoot, "missing")) === "unknown", "expected the retained HEAD Git-failure fallback");

    fs.writeFileSync(readmePath, "# fixture\n\nupdated\n", "utf8");

    const dirtyWorkingTree = adapter.hasWorkingTreeChanges(targetRoot);
    const statusOutput = adapter.execStatusPorcelain(targetRoot, "README.md", true);

    assert(dirtyWorkingTree === true, "expected modified tracked file to mark the working tree dirty");
    assert(/\sM\s+README\.md/u.test(statusOutput), "expected porcelain status to include modified README.md");

    runGit(targetRoot, ["add", "README.md"]);
    runGit(targetRoot, ["commit", "-m", "local only"]);
    expectPair(targetRoot);
    expectPair(linkedRoot);
    const changedHead = adapter.getHeadCommit(targetRoot);
    assert(changedHead !== headCommit && changedHead === runGit(targetRoot, ["rev-parse", "HEAD"]), "expected a fresh HEAD after committing on the same adapter");
    assert(adapter.getHeadCommit(linkedRoot) === headCommit, "expected the independent linked checkout's HEAD to remain unchanged");
    const aheadDivergence = adapter.getAheadBehind(targetRoot, "HEAD", upstreamBranch);
    const remoteAncestor = adapter.isAncestor(targetRoot, "origin/main", "HEAD");
    const headAncestorRemote = adapter.isAncestor(targetRoot, "HEAD", "origin/main");

    assert(aheadDivergence.known === true, "expected ahead/behind check to be available after local commit");
    assert(aheadDivergence.ahead === 1 && aheadDivergence.behind === 0, `expected branch to be ahead by 1, received ahead=${aheadDivergence.ahead} behind=${aheadDivergence.behind}`);
    assert(remoteAncestor === true, "expected origin/main to remain an ancestor of local HEAD after local-only commit");
    assert(headAncestorRemote === false, "expected local HEAD not to be an ancestor of origin/main after local-only commit");

    console.log("PASS");
  } catch (error) {
    console.error(`ERROR: ${error.message}`);
    process.exit(1);
  } finally {
    if (tempRoot && fs.existsSync(tempRoot)) {
      removePathWithRetry(tempRoot);
    }
  }
}

main();
