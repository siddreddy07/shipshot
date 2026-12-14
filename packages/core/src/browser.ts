import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright";

// Opens the browser. The first time on a computer it isn't there yet, so it is
// downloaded, and nobody has to run an install command by hand.
export async function openBrowser() {
  try {
    return await chromium.launch();
  } catch (error) {
    if (!String(error).includes("Executable doesn't exist")) throw error;
    console.log("Downloading the browser for screenshots (first time only)");
    const playwright = createRequire(import.meta.url).resolve("playwright/package.json");
    const cli = path.join(path.dirname(playwright), "cli.js");
    await promisify(execFile)(process.execPath, [cli, "install", "chromium"], {
      maxBuffer: 50_000_000,
    });
    return chromium.launch();
  }
}
