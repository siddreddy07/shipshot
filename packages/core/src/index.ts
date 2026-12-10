import { getChangesSince } from "./changes.ts";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
import { saveState } from "./state.ts";

export { getChangesSince };

console.log(await getChangesSince());
// Remember this run, so the next one starts from here.
await saveState(await getRepoRoot(), await getCurrentCommit());
