import simpleGit from "simple-git";
import { getRepoRoot } from "./git.ts";
import { readState } from "./state.ts";

async function getBaseCommit(): Promise<string | null> {

  const repoRoot = await getRepoRoot();
  const state = await readState(repoRoot);

  if (state) {
    return state.lastRunCommit;
  }

  const git = simpleGit(repoRoot);

  const hasPreviousCommit = await git
    .revparse(["--verify", "HEAD~1"])
    .then(() => true)
    .catch(() => false);

  // with only one commit, compare with it: that shows the uncommitted work
  return hasPreviousCommit ? "HEAD~1" : "HEAD";
}

export async function getChangesSince(): Promise<string[]> {
    const repoRoot = await getRepoRoot();
    const git = simpleGit(repoRoot);
    const baseCommit = await getBaseCommit();
    
    if (!baseCommit) {
        return [];
    }

    // Compares the base commit with the files on disk, so uncommitted edits show too.
    const changes = await git.diff([baseCommit, "--name-only"]);

    // git diff skips brand-new files, so list those separately.
    const untracked = await git.raw(["ls-files", "--others", "--exclude-standard"]);

    return (changes + untracked).split("\n").filter(Boolean);
}

// The actual lines that changed, so the post writer knows what you did.
export async function getDiff(): Promise<string> {
  const git = simpleGit(await getRepoRoot());
  const baseCommit = await getBaseCommit();
  if (!baseCommit) return "";

  // the lock file is long and says nothing useful, so leave it out
  const diff = await git.diff([baseCommit, "--", ".", ":!pnpm-lock.yaml"]);
  return diff;
}
