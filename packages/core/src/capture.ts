import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

// The app address: baseUrl from .shipshot.json, or localhost:3000.
export async function readBaseUrl(repoRoot: string): Promise<string> {
  const file = path.join(repoRoot, ".shipshot.json");
  const content = await readFile(file, "utf-8").catch(() => null); // no file
  const config = content ? JSON.parse(content) : {};

  return config.baseUrl ?? "http://localhost:3000";
}

export async function captureScreens(repoRoot: string, routes: string[]) {
  const baseUrl = await readBaseUrl(repoRoot);
  const folder = path.join(repoRoot, ".shipshot", "shots");
  await mkdir(folder, { recursive: true });

  const browser = await chromium.launch();
  // reducedMotion: ask sites to skip animations, so shots are not half-faded
  const page = await browser.newPage({ reducedMotion: "reduce" });

  for (const route of routes) {
    // "/" becomes "home", "/blog/new" becomes "blog-new"
    const name = route.slice(1).replaceAll("/", "-") || "home";
    const before = path.join(folder, name + "-before.png");
    const after = path.join(folder, name + "-after.png");

    // The last screenshot becomes the "before".
    if (existsSync(after)) {
      await copyFile(after, before);
    }

    await page.goto(baseUrl + route, { waitUntil: "networkidle" });
    await page.screenshot({ path: after });
    console.log("Saved", after);
  }

  await browser.close();
}
