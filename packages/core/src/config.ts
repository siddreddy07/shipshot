import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

const DEFAULT_URL = "http://localhost:3000";

// The app address, kept as "baseUrl" in .shipshot.json. It can be localhost or
// a live site. The first time, ask for it in the terminal and remember it.
export async function getBaseUrl(repoRoot: string): Promise<string> {
  const file = path.join(repoRoot, ".shipshot.json");
  const content = await readFile(file, "utf-8").catch(() => null); // no file
  const config = content ? JSON.parse(content) : {};

  if (config.baseUrl) return config.baseUrl.replace(/\/$/, "");

  // nobody to ask (for example when Claude runs us), so use the usual address
  if (!process.stdin.isTTY) return DEFAULT_URL;

  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await terminal.question(
    `Where is your app? (press Enter for ${DEFAULT_URL}) `,
  );
  terminal.close();

  config.baseUrl = (answer.trim() || DEFAULT_URL).replace(/\/$/, "");
  await writeFile(file, JSON.stringify(config, null, 2) + "\n");
  return config.baseUrl;
}

export async function isRunning(url: string): Promise<boolean> {
  return fetch(url, { signal: AbortSignal.timeout(60000) })
    .then(() => true)
    .catch(() => false);
}
