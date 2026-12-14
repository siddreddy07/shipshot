import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

type Preview = {
  author: string;
  x?: string;
  linkedin?: string;
  pictures: string[]; // full paths of the images and GIFs, may be empty
};

// post text goes into a web page, so it must never be read as HTML
const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// One HTML file that shows the posts the way they would look.
export async function writePreview(repoRoot: string, preview: Preview) {
  const folder = path.join(repoRoot, ".shipshot");
  const src = (file: string) => escape(path.relative(folder, file).replaceAll("\\", "/"));

  // the pictures you can switch between, any of them may be empty
  const find = (name: RegExp) => preview.pictures.filter((f) => name.test(f));
  const sets: [string, string[]][] = [
    ["Before", find(/-before(-\d+)?\.png$/)],
    ["After", find(/-after(-\d+)?\.png$/)],
    ["Compare", find(/-compare(-\d+)?\.png$/)],
    ["GIF", find(/\.gif$/)],
    ["Card", find(/card\.png$/)], // for changes with nothing to screenshot
  ];
  // "After" is picked first. If there is none, the next one that has pictures.
  const first = [1, 2, 0, 3, 4].find((i) => sets[i]![1].length > 0) ?? -1;

  const media = sets
    .map(([, files], i) => {
      const images = files
        .slice(0, 4) // both sites show four at most
        .map((f) => `<figure><img src="${src(f)}" alt=""><figcaption>${escape(path.basename(f))}</figcaption></figure>`)
        .join("");
      return files.length ? `<div class="media set${i}"${i === first ? "" : " hidden"}>${images}</div>` : "";
    })
    .join("");

  const handle = "@" + preview.author.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 15);
  const initial = escape([...preview.author][0]?.toUpperCase() ?? "?");

  const card = (site: "x" | "linkedin", text: string) => {
    const count = [...text].length;
    const length = site === "x" ? `<span class="${count > 280 ? "over" : ""}">${count} / 280</span>` : "";
    return `<section>
  <article class="${site}">
    <header><i>${initial}</i><p><b>${escape(preview.author)}</b><small>${site === "x" ? escape(handle) + " · now" : "now"}</small></p><em>${site === "x" ? "X" : "in"}</em></header>
    <p class="text">${escape(text)}</p>
    ${media}
    <footer>${(site === "x" ? ["Reply", "Repost", "Like", "Share"] : ["Like", "Comment", "Repost", "Send"]).map((a) => `<span>${a}</span>`).join("")}</footer>
  </article>
  <div class="under"><button data-copy>Copy text</button>${length}</div>
</section>`;
  };

  const tabs = first < 0
    ? ""
    : `<nav>${sets.map(([label, files], i) => `<button data-set="${i}" aria-pressed="${i === first}"${files.length ? "" : " disabled title=\"None this time\""}>${label}</button>`).join("")}</nav>`;

  const html = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Post preview</title>
<style>
  body { margin: 0; padding: 24px 16px; background: #141414; color: #f5f5f5; font: 15px/1.5 system-ui, sans-serif; }
  h1, nav, .note { text-align: center; }
  h1 { font-size: 22px; }
  nav { margin-bottom: 16px; display: flex; justify-content: center; gap: 4px; }
  main { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 20px; }
  section { width: min(520px, 100%); }
  article { overflow: hidden; border-radius: 14px; }
  .x { background: #000; color: #e7e9ea; border: 1px solid #2f3336; }
  .linkedin { background: #fff; color: #191919; }
  header { display: flex; gap: 12px; align-items: center; padding: 14px 14px 0; }
  header p { margin: 0; line-height: 1.3; }
  header small { display: block; opacity: 0.6; }
  header i { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #52789a; color: #fff; font: bold 20px system-ui; }
  em { margin-left: auto; align-self: flex-start; font: bold 16px system-ui; }
  .linkedin em { background: #0a66c2; color: #fff; border-radius: 4px; padding: 0 5px; }
  .text { margin: 0; padding: 12px 14px; white-space: pre-wrap; overflow-wrap: anywhere; }
  .media { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2px; }
  .media[hidden] { display: none; }
  figure { margin: 0; background: #222; }
  img { display: block; width: 100%; height: auto; }
  figcaption { padding: 2px 8px; font-size: 11px; color: #999; }
  footer { display: flex; justify-content: space-around; padding: 10px; font-size: 13px; opacity: 0.55; }
  .under { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
  button { cursor: pointer; border: 0; border-radius: 99px; padding: 8px 16px; background: #2a2a2a; color: inherit; font: inherit; }
  button[aria-pressed="true"] { background: #f5f5f5; color: #000; }
  button:disabled { cursor: default; opacity: 0.4; }
  .over { color: #ff6b6b; font-weight: bold; }
  .note { color: #999; font-size: 13px; }
</style>
<h1>Post preview</h1>
${tabs}
<main>
${preview.x ? card("x", preview.x) : ""}
${preview.linkedin ? card("linkedin", preview.linkedin) : ""}
</main>
<p class="note">${first >= 0 ? "Attach the images or a GIF. The file name is under each one, in .shipshot/shots/." : "No pictures for this change, so the post is text only."}
<br>Check the pictures for private information. Shipshot never posts anything.</p>
<script>
  for (const tab of document.querySelectorAll("[data-set]")) {
    tab.onclick = () => {
      for (const t of document.querySelectorAll("[data-set]")) t.ariaPressed = t === tab;
      for (const m of document.querySelectorAll(".media")) m.hidden = !m.classList.contains("set" + tab.dataset.set);
    };
  }
  for (const button of document.querySelectorAll("[data-copy]")) {
    button.onclick = async () => {
      await navigator.clipboard.writeText(button.closest("section").querySelector(".text").textContent);
      button.textContent = "Copied";
    };
  }
</script>
`;

  await mkdir(folder, { recursive: true });
  const file = path.join(folder, "preview.html");
  await writeFile(file, html);
  return file;
}
