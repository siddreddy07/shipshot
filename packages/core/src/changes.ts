import simpleGit from "simple-git";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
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
    
    const currentCommit = await getCurrentCommit();

    if (!baseCommit) {
        return [];
    }

    const changes = await git.diff([`${baseCommit}..${currentCommit}`, "--name-only"]);

    console.log(`Changes since ${baseCommit}:`, changes);

    return changes.split("\n").filter(Boolean);

}
