import simpleGit from "simple-git";

const git = simpleGit();

const isRepo = await git.checkIsRepo();

console.log("Is Git repository:", isRepo);

if (!isRepo) {
  throw new Error("Not a Git repository. Run git init first.");
}