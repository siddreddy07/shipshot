import { getChangesSince } from "./changes.ts";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
import { fileToRoute } from "./routes.ts";
import { saveState } from "./state.ts";

export { getChangesSince };

const files = await getChangesSince();
console.log("Changed files:", files);

// Two files can map to the same page, so remove duplicates.
const routes = new Set(files.map(fileToRoute).filter((route) => route !== null));
console.log("Changed pages:", [...routes]);

// Remember this run, so the next one starts from here.
await saveState(await getRepoRoot(), await getCurrentCommit());
