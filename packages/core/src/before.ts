import { exec, execFileSync, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer, type AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { simpleGit } from "simple-git";
import { isRunning } from "./config.ts";
import { isFrontend } from "./routes.ts";

// When there is no saved picture to compare with, we can still make a "before":
// run a temporary copy of the last commit and take a picture of that.

const run = promisify(exec);

function freePort(): Promise<number> {
  return new Promise((resolve) => {
    const server = createServer().listen(0, () => {
      const { port } = server.address() as AddressInfo;
      server.close(() => resolve(port));
    });
  });
}

export async function startOldSite(repoRoot: string) {
  const git = simpleGit(repoRoot);
  const folder = await mkdtemp(path.join(tmpdir(), "shipshot-before-"));
  let server: ReturnType<typeof spawn> | undefined;

  async function stop() {
    if (server?.pid) {
      // the dev server starts helpers of its own, so end all of them
      try {
        if (process.platform === "win32") {
          execFileSync("taskkill", ["/T", "/F", "/PID", String(server.pid)], { stdio: "ignore" });
        } else process.kill(-server.pid);
      } catch {} // already stopped
    }
    await rm(folder, { recursive: true, force: true, maxRetries: 5 }).catch(() => {});
  }

  try {
    // Not committed yet: "before" is the last commit. Otherwise it is the version
    // just before the newest commit that changed the frontend.
    const { files } = await git.status();
    let changed = files.map((f) => f.path).filter(isFrontend);
    let ref = "HEAD";
    if (changed.length === 0) {
      const log = await git.raw(["log", "-20", "--name-only", "--format=@%H"]);
      for (const commit of log.split("@").slice(1)) {
        const [hash, ...names] = commit.split("\n");
        changed = names.filter((name) => name && isFrontend(name));
        ref = `${hash}~1`;
        if (changed.length > 0) break;
      }
      if (changed.length === 0) throw new Error("no frontend change in the last 20 commits");
    }
    console.log("Making a 'before' picture from", ref, "(takes a minute or two)");

    await git.raw(["archive", "--format=tar", "-o", path.join(folder, "site.tar"), ref]);
    execFileSync("tar", ["-xf", "site.tar"], { cwd: folder });

    // find the web apps, they can be in subfolders
    const list = (await git.raw(["ls-tree", "-r", "--name-only", ref])).split("\n");
    const apps: { app: string; framework: string; changes: number }[] = [];
    for (const file of list.filter((f) => path.posix.basename(f) === "package.json")) {
      const json = JSON.parse(await readFile(path.join(folder, file), "utf-8"));
      const uses = { ...json.dependencies, ...json.devDependencies };
      const framework = uses.next ? "next" : uses.vite ? "vite" : "";
      if (!framework) continue;
      const app = path.posix.dirname(file);
      const changes = changed.filter((f) => app === "." || f.startsWith(app + "/")).length;
      apps.push({ app, framework, changes });
    }
    if (apps.length === 0) throw new Error("only Next.js and Vite apps are supported");

    // with more than one app, take the one your changes are in
    apps.sort((a, b) => b.changes - a.changes);
    if (apps.length > 1 && apps[0]!.changes === apps[1]!.changes) {
      throw new Error("there is more than one app and the changes don't say which one");
    }
    const { app, framework } = apps[0]!;

    // .env files are not in git, but the app may need them to start
    for (const dir of new Set([".", app])) {
      for (const name of await readdir(path.join(repoRoot, dir))) {
        if (name.startsWith(".env")) {
          await copyFile(path.join(repoRoot, dir, name), path.join(folder, dir, name));
        }
      }
    }

    const has = (name: string) => existsSync(path.join(folder, name));
    const install = has("pnpm-lock.yaml") ? "pnpm install" : has("yarn.lock") ? "yarn install" : "npm install";
    await run(install, { cwd: folder, env: { ...process.env, CI: "true" }, maxBuffer: 50_000_000 });

    const appFolder = path.join(folder, app);
    const pkg = createRequire(path.join(appFolder, "package.json")).resolve(`${framework}/package.json`);
    const bin = path.join(path.dirname(pkg), framework === "next" ? "dist/bin/next" : "bin/vite.js");
    const port = String(await freePort());
    const args = framework === "next" ? ["dev", "-p", port] : ["--port", port, "--strictPort"];

    server = spawn(process.execPath, [bin, ...args], {
      cwd: appFolder,
      stdio: "ignore",
      detached: process.platform !== "win32",
    });

    const url = `http://localhost:${port}`;
    for (let i = 0; i < 90; i++) {
      if (await isRunning(url)) return { url, stop };
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    throw new Error("the old version did not start");
  } catch (error) {
    console.log("Could not make a 'before' picture:", (error as Error).message);
    await stop();
    return null;
  }
}
