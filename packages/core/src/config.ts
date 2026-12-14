import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { styleHelp } from "./prompt.ts";

const DEFAULT_URL = "http://localhost:3000";

export async function readConfig(repoRoot: string) {
  const file = path.join(repoRoot, ".shipshot.json");
  const content = await readFile(file, "utf-8").catch(() => null); // no file
  return content ? JSON.parse(content) : {};
}

// The settings, with the choices explained on top. JSON has no comments, so the
// explanation is a "_help" entry that nothing reads.
export async function writeConfig(repoRoot: string, config: object) {
  const _help = [
    "baseUrl: where your app runs (localhost or a live site)",
    "routes: pages to screenshot, like / or /blog (optional)",
    "platform: x, linkedin or both",
    "author: your name on the preview (optional, else your git name)",
    "postStyle: how your post is written. Use one of these:",
    ...Object.entries(styleHelp).map(([style, what]) => `  ${style}: ${what}`),
  ];
  const { _help: old, ...settings } = config as { _help?: unknown };
  const text = JSON.stringify({ ...settings, _help }, null, 2) + "\n";
  await writeFile(path.join(repoRoot, ".shipshot.json"), text);
}

// First run in a project: keep shipshot's files out of git, and make a
// settings file the user can edit.
export async function setUp(repoRoot: string) {
  const ignoreFile = path.join(repoRoot, ".gitignore");
  const ignored = await readFile(ignoreFile, "utf-8").catch(() => "");
  const lines = ignored.split(/\r?\n/);
  const missing = [".shipshot/", ".shipshot.json"].filter((name) => !lines.includes(name));

  if (missing.length > 0) {
    const gap = ignored && !ignored.endsWith("\n") ? "\n" : "";
    await writeFile(ignoreFile, ignored + gap + missing.join("\n") + "\n");
    console.log("Added to .gitignore:", missing.join(", "));
  }

  const file = path.join(repoRoot, ".shipshot.json");
  if (!existsSync(file)) {
    // in a terminal the address is left out, so we can ask for it
    const config = {
      ...(process.stdin.isTTY ? {} : { baseUrl: DEFAULT_URL }),
      postStyle: "day",
      platform: "both",
    };
    await writeConfig(repoRoot, config);
    console.log("Created .shipshot.json");
  }
}

// The app address, kept as "baseUrl" in .shipshot.json. It can be localhost or
// a live site. The first time, ask for it in the terminal and remember it.
export async function getBaseUrl(repoRoot: string): Promise<string> {
  const config = await readConfig(repoRoot);

  if (config.baseUrl) return config.baseUrl.replace(/\/$/, "");

  // nobody to ask (for example when Claude runs us), so use the usual address
  if (!process.stdin.isTTY) return DEFAULT_URL;

  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await terminal.question(
    `Where is your app? (press Enter for ${DEFAULT_URL}) `,
  );
  terminal.close();

  config.baseUrl = (answer.trim() || DEFAULT_URL).replace(/\/$/, "");
  await writeConfig(repoRoot, config);
  return config.baseUrl;
}

export async function isRunning(url: string): Promise<boolean> {
  return fetch(url, { signal: AbortSignal.timeout(60000) })
    .then(() => true)
    .catch(() => false);
}
