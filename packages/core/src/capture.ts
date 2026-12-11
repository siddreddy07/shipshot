import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { makeCompare } from "./compose.ts";
import { recordGif } from "./record.ts";

function isSame(oldShot: Buffer, newShot: Buffer) {
  // turn the PNG files into raw pixels
  const a = PNG.sync.read(oldShot);
  const b = PNG.sync.read(newShot);
  if (a.width !== b.width || a.height !== b.height) return false;

  // pixelmatch returns how many pixels are different
  return pixelmatch(a.data, b.data, undefined, a.width, a.height) === 0;
}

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

    await page.goto(baseUrl + route, { waitUntil: "networkidle" });
    const shot = await page.screenshot(); // kept in memory, not saved yet

    const hasOldShot = existsSync(after);
    if (hasOldShot) {
      if (isSame(await readFile(after), shot)) {
        console.log("No change:", route);
        continue; // go to the next page
      }
      await copyFile(after, before); // old "after" becomes "before"
      console.log("Saved", before);
    }

    await writeFile(after, shot);
    console.log("Saved", after);

    // a first run has nothing to compare with
    if (hasOldShot) {
      const compare = path.join(folder, name + "-compare.png");
      await makeCompare(before, after, compare);
      await recordGif(browser, baseUrl + route, path.join(folder, name + ".gif"));
    }
  }

  await browser.close();
}
