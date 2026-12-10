import { getChangesSince } from "./changes.ts";

export { getChangesSince };

// async function runShipshot() {
//     const git = simpleGit();
//     if (!(await git.checkIsRepo())) {
//         console.error("Not a git repository.");
//         return;
//     }
//     const repoRoot = await git.revparse(["--show-toplevel"]);
//     const currentCommitHash = await git.revparse(["HEAD"]);
//     try {
//         const state = await readState(repoRoot);
//         if (state) {
//             // Do something with the existing state
//             console.log("Last run commit hash:", state.lastRunCommit);
//         }
//     } catch (error) {
//         console.error("Error reading state:", error);
//     }
//     await saveState(repoRoot, currentCommitHash);
// }

// await runShipshot();

console.log(await getChangesSince());
