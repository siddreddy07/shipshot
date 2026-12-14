import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { chromium, type Page } from "playwright";
import { PNG } from "pngjs";
import sharp from "sharp";
import { findSpots, saveChangeImages } from "./compose.ts";
import { recordGif } from "./record.ts";

function isSame(oldShot: Buffer, newShot: Buffer) {
  // turn the PNG files into raw pixels
  const a = PNG.sync.read(oldShot);
  const b = PNG.sync.read(newShot);
  if (a.width !== b.width || a.height !== b.height) return false;

  // pixelmatch returns how many pixels are different
  return pixelmatch(a.data, b.data, undefined, a.width, a.height) === 0;
}

// Scroll to the bottom and back, so images that load late are really there.
async function loadEverything(page: Page) {
  const height = (await page.evaluate("document.body.scrollHeight")) as number;
  for (let y = 0; y < height; y += 500) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(100);
  }
  await page.evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
}

export async function captureScreens(
  repoRoot: string,
  baseUrl: string,
  routes: string[],
  motion: string, // fingerprint of edited animation code, "" if none
): Promise<string[]> {
  const saved: string[] = []; // the pictures made by this run
  const folder = path.join(repoRoot, ".shipshot", "shots");
  await mkdir(folder, { recursive: true });
  // the last full picture of each page, only used to compare with next time
  const pages = path.join(repoRoot, ".shipshot", "pages");
  await mkdir(pages, { recursive: true });

  const browser = await chromium.launch();
  // reducedMotion: ask sites to skip animations, so shots are not half-faded
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1280, height: 720 }, // the same size as the GIF
  });

  // Stop repeating timers, so sliders and fades stay on their first slide.
  await page.addInitScript("window.setInterval = () => 0");

  // A playing GIF is on a different frame every time, which would look like a
  // change. So the screenshots get only its first frame.
  await page.route(/\.gif(\?|$)/, async (request) => {
    const gif = await request.fetch();
    const firstFrame = await sharp(await gif.body()).png().toBuffer();
    await request.fulfill({ contentType: "image/png", body: firstFrame });
  });

  for (const route of routes) {
    // "/" becomes "home", "/blog/new" becomes "blog-new"
    const name = route.slice(1).replaceAll("/", "-") || "home";
    const last = path.join(pages, name + ".png");

    await page.goto(baseUrl + route, { waitUntil: "networkidle" });
    await loadEverything(page);
    // the whole page, kept in memory, not saved yet
    const shot = await page.screenshot({
      fullPage: true,
      animations: "disabled", // moving gradients would look like a change
    });

    const url = baseUrl + route;
    const motionFile = path.join(pages, name + ".motion");
    const oldMotion = await readFile(motionFile, "utf-8").catch(() => "");

    // a first run has nothing to compare with, it only remembers the page
    if (!existsSync(last)) {
      await writeFile(last, shot);
      await writeFile(motionFile, motion);
      console.log("First picture taken, changes show from the next run:", route);
      continue;
    }

    const oldShot = await readFile(last);
    const looksSame = isSame(oldShot, shot);
    const newMotion = motion !== "" && motion !== oldMotion;
    if (looksSame && !newMotion) {
      console.log("No change:", route);
      continue; // go to the next page
    }
    if (looksSame) console.log("Looks the same, but animation code changed:", route);

    const spots = looksSame ? [] : findSpots(oldShot, shot);
    // one set of pictures per page: the biggest change
    const size = (s: (typeof spots)[number]) =>
      Math.max(s.newEnd - s.newTop, s.oldEnd - s.oldTop);
    const biggest = [...spots].sort((a, b) => size(b) - size(a)).slice(0, 1);
    saved.push(...(await saveChangeImages(oldShot, shot, folder, name, biggest)));
    await writeFile(last, shot);

    // every line of every spot, so the GIF knows where to slow down
    const changed = spots.flatMap((spot) =>
      Array.from(
        { length: Math.max(1, spot.newEnd - spot.newTop) },
        (_, i) => spot.newTop + i,
      ),
    );
    const gif = path.join(folder, name + ".gif");
    await recordGif(browser, url, gif, changed);
    saved.push(gif);
    await writeFile(motionFile, motion);
  }

  await browser.close();
  return saved;
}
