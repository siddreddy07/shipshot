import { captureScreens } from "./capture.ts";
import { getChangesSince, getDiff } from "./changes.ts";
import { getBaseUrl, isRunning, setUp } from "./config.ts";
import { getCurrentCommit, getRepoRoot } from "./git.ts";
import { motionChange } from "./motion.ts";
import { fileToRoute, isFrontend, readManualRoutes } from "./routes.ts";
import { removeSecrets } from "./safety.ts";
import { saveState } from "./state.ts";

export async function runShipshot() {
  const repoRoot = await getRepoRoot();
  await setUp(repoRoot); // before listing files, so ours are already ignored

  const files = await getChangesSince();
  const fullDiff = await getDiff(); // must be before saveState
  // secrets out first, then cut it small enough for Claude
  const diff = removeSecrets(fullDiff).slice(0, 20000);
  console.log("Changed files:", files);

  // how much changed, for the card
  const count = (start: RegExp) => fullDiff.split("\n").filter((line) => start.test(line)).length;
  const stats = { files: files.filter((f) => f !== ".gitignore").length, added: count(/^\+(?!\+\+ )/), removed: count(/^-(?!-- )/) };

  const manualRoutes = await readManualRoutes(repoRoot);

  // Backend-only changes look the same, so the app isn't needed for them.
  let routes: string[] = [];
  if (files.some(isFrontend)) {
    // The user's list wins; otherwise detect pages from the changed files.
    routes = manualRoutes ?? [
      ...new Set(files.map(fileToRoute).filter((route) => route !== null)),
    ];
    // a component or style file doesn't say which page uses it: try the home page
    if (routes.length === 0) routes = ["/"];
  } else {
    console.log("No frontend changes, so no screenshots.");
  }
  console.log("Pages:", routes);

  let images: string[] = [];
  if (routes.length > 0) {
    const baseUrl = await getBaseUrl(repoRoot);

    if (!(await isRunning(baseUrl))) {
      const problem = `Your app is not running at ${baseUrl}. Start it, or change "baseUrl" in .shipshot.json, then run again.`;
      console.log(problem);
      // stop without saving, so these changes are still there next time
      return { files, routes, diff, stats, images: [], problem };
    }

    images = await captureScreens(repoRoot, baseUrl, routes, motionChange(fullDiff));
  }

  // Remember this run, so the next one starts from here.
  await saveState(repoRoot, await getCurrentCommit());

  return { files, routes, diff, stats, images };
}
