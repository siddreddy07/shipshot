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

// Day 1 is the day of the start date, or of the first commit if none is given.
export async function getProjectDay(startDate?: string): Promise<number> {
  const git = simpleGit(await getRepoRoot());
  const first = startDate ?? (await git.raw(["log", "--reverse", "--format=%aI"])).split("\n")[0];
  const days = (Date.now() - new Date(first!).getTime()) / 86_400_000;
  return Number.isFinite(days) ? Math.max(1, Math.floor(days) + 1) : 1;
}

export async function getUserName(): Promise<string> {
  const git = simpleGit(await getRepoRoot());
  return (await git.raw(["config", "user.name"]).catch(() => "")).trim() || "You";
}
