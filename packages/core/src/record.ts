import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { rm } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import type { Browser } from "playwright";

const run = promisify(execFile);

// npm may skip the step that downloads ffmpeg, so do it here if it is missing.
async function getFfmpeg() {
  if (existsSync(ffmpegPath!)) return;
  console.log("Downloading ffmpeg for the GIF (first time only)");
  const folder = path.dirname(createRequire(import.meta.url).resolve("ffmpeg-static"));
  await run(process.execPath, ["install.js"], { cwd: folder, maxBuffer: 50_000_000 });
}

// Record the page scrolling to the bottom and save it as a GIF. "changed" are
// the heights on the page that are new, where the scrolling slows down.
export async function recordGif(
  browser: Browser,
  url: string,
  out: string,
  changed: number[],
) {
  const video = out.replace(".gif", ".webm"); // temporary file
  const size = { width: 1280, height: 720 };

  // a separate "context" so only this page is recorded
  const context = await browser.newContext({
    viewport: size,
    recordVideo: { dir: video + "-tmp", size },
  });

  const start = Date.now();
  const page = await context.newPage();
  await page.goto(url);
  // The video starts blank. Cut up to the moment something is first drawn, not
  // until loading ends, so the start of an opening animation is kept.
  const drawn = (await page.evaluate(
    "performance.timeOrigin + (performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0)",
  )) as number;
  const skip = Math.max(0, drawn - start) / 1000;

  await page.waitForTimeout(2500); // let the opening animation play

  // scroll to the bottom: quickly past old parts, slowly over new ones
  let wasSlow = true; // the first screen was already shown above
  let lastY = -1;
  for (let i = 0; i < 600; i++) {
    const [y, end] = (await page.evaluate(
      "[scrollY, document.documentElement.scrollHeight - innerHeight]",
    )) as [number, number];
    if (y >= end - 1 || (i > 10 && y === lastY)) break; // bottom, or stuck
    lastY = y;

    // is something new in the middle part of the screen?
    const slow = changed.some((row) => row > y + 150 && row < y + 570);
    if (slow && !wasSlow) await page.waitForTimeout(1200); // stop and look
    wasSlow = slow;

    await page.mouse.wheel(0, slow ? 15 : 80);
    await page.waitForTimeout(50);
  }

  await page.waitForTimeout(1000);
  await context.close(); // the video is finished only after closing
  await page.video()!.saveAs(video);

  // video -> GIF (12 frames per second, 800px wide to keep the file small)
  const filter =
    "fps=12,scale=800:-1,split[a][b];[a]palettegen[p];[b][p]paletteuse";
  await getFfmpeg();
  await run(ffmpegPath!, ["-y", "-ss", String(skip), "-i", video, "-vf", filter, out]);

  // remove the temporary video files
  await rm(video);
  await rm(video + "-tmp", { recursive: true });

  console.log("Saved", out);
}
