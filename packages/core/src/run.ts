import { captureScreens } from "./capture.ts";
import { getChangesSince, getDiff } from "./changes.ts";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
import { fileToRoute, readManualRoutes } from "./routes.ts";
import { saveState } from "./state.ts";

export async function runShipshot() {
  const files = await getChangesSince();
  const diff = await getDiff(); // must be before saveState
  console.log("Changed files:", files);

  const repoRoot = await getRepoRoot();
  const manualRoutes = await readManualRoutes(repoRoot);

  // The user's list wins; otherwise detect pages from the changed files.
  const routes = manualRoutes ?? [
    ...new Set(files.map(fileToRoute).filter((route) => route !== null)),
  ];
  console.log("Pages:", routes);

  if (routes.length > 0) {
    await captureScreens(repoRoot, routes);
  }

  // Remember this run, so the next one starts from here.
  await saveState(repoRoot, await getCurrentCommit());

  return { files, routes, diff };
}
