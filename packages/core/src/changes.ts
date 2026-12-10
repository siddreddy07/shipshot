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

  return hasPreviousCommit ? "HEAD~1" : null;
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
