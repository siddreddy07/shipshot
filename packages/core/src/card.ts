import { mkdir } from "node:fs/promises";
import path from "node:path";
import { openBrowser } from "./browser.ts";

// A picture for changes you can't screenshot, like backend work. It shows a few
// plain lines and how much code changed, never the code or file names.

export type Stats = { files: number; added: number; removed: number };

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function writeCard(
  repoRoot: string,
  title: string,
  lines: string[],
  stats: Stats,
): Promise<string> {
  const folder = path.join(repoRoot, ".shipshot", "shots");
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, "card.png");

  const html = `<!doctype html><meta charset="utf-8">
<style>
  body { margin: 0; box-sizing: border-box; width: 1200px; height: 675px; padding: 72px 80px;
         display: flex; flex-direction: column; font-family: Georgia, serif;
         color: #f5f5f5; background: linear-gradient(#0b0b0b 55%, #1d2c3a); }
  h1 { margin: 0; font-size: 44px; font-weight: normal; color: #8fb3d1; }
  ul { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 26px;
       margin: 0; padding: 0; list-style: none; font: 36px/1.3 system-ui, sans-serif; }
  li { display: flex; gap: 20px; overflow-wrap: anywhere; }
  li::before { content: "–"; color: #8fb3d1; }
  p { margin: 0; font: 26px ui-monospace, Consolas, monospace; color: #8f8f8f; }
  b { color: #7fd18b; font-weight: normal; }
  i { color: #e08a8a; font-style: normal; }
</style>
<h1>${escape(title)}</h1>
<ul>${lines.map((line) => `<li>${escape(line)}</li>`).join("")}</ul>
<p>${stats.files} ${stats.files === 1 ? "file" : "files"} changed &nbsp; <b>+${stats.added}</b> <i>-${stats.removed}</i> lines</p>`;

  const browser = await openBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
    await page.setContent(html);
    await page.screenshot({ path: file });
  } finally {
    await browser.close();
  }
  return file;
}
