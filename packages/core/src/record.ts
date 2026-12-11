import { execFile } from "node:child_process";
import { rm } from "node:fs/promises";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import type { Browser } from "playwright";

const run = promisify(execFile);

// Record a few seconds of the page and save it as a GIF.
export async function recordGif(browser: Browser, url: string, out: string) {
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
  // the video starts with a blank screen while the page loads, so we skip it
  const skip = (Date.now() - start) / 1000;

  await page.waitForTimeout(2500); // let the opening animation play

  // scroll down slowly, a little at a time
  for (let i = 0; i < 60; i++) {
    await page.mouse.wheel(0, 40);
    await page.waitForTimeout(50);
  }

  await page.waitForTimeout(1000);
  await context.close(); // the video is finished only after closing
  await page.video()!.saveAs(video);

  // video -> GIF (12 frames per second, 800px wide to keep the file small)
  const filter =
    "fps=12,scale=800:-1,split[a][b];[a]palettegen[p];[b][p]paletteuse";
  await run(ffmpegPath!, ["-y", "-ss", String(skip), "-i", video, "-vf", filter, out]);

  // remove the temporary video files
  await rm(video);
  await rm(video + "-tmp", { recursive: true });

  console.log("Saved", out);
}
