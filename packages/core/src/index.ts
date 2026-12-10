import { captureScreens } from "./capture.ts";
import { getChangesSince } from "./changes.ts";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
import { fileToRoute, readManualRoutes } from "./routes.ts";
import { saveState } from "./state.ts";

export { getChangesSince };

const files = await getChangesSince();
console.log("Changed files:", files);

const manualRoutes = await readManualRoutes(await getRepoRoot());

// The user's list wins; otherwise detect pages from the changed files.
const routes = manualRoutes ?? [
  ...new Set(files.map(fileToRoute).filter((route) => route !== null)),
];
console.log("Pages:", routes);

if (routes.length > 0) {
  await captureScreens(await getRepoRoot(), routes);
}

// Remember this run, so the next one starts from here.
await saveState(await getRepoRoot(), await getCurrentCommit());
