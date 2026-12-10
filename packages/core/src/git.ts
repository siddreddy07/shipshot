import simpleGit from "simple-git";

export async function getRepoRoot(): Promise<string> {
  const git = simpleGit();

  const isRepo = await git.checkIsRepo();

  if (!isRepo) {
    throw new Error("Not inside a Git repository");
  }

  return git.revparse(["--show-toplevel"]);
}

export async function getCurrentCommit(): Promise<string> {
  const git = simpleGit();
  return git.revparse(["HEAD"]);
}
