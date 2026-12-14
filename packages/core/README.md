# shipshot

Take before and after pictures of what you built, and let your coding agent write the post.

Connect it with one command. Node 24 or newer is needed.

```sh
claude mcp add -s user shipshot -- npx -y shipshot@latest
```

The browser and ffmpeg are downloaded the first time they are needed.

From a clone of the repo, Node runs the TypeScript files directly, with no build step.

## Usage count

shipshot counts how many people use it. It sends a random ID made on your computer, the version
and your system (such as `win32`), and nothing about your project or posts. Like any request on the internet it arrives from your
IP address, which is used to count each person once. Turn it off with the
environment variable `SHIPSHOT_TELEMETRY=0` (`DO_NOT_TRACK=1` works too).

## Run it

As an MCP server (how agents use it):

```sh
node /path/to/shipshot/packages/core/src/mcp.ts
```

Or without an agent, from the folder of the app you want to picture:

```sh
node /path/to/shipshot/packages/core/src/index.ts
```

## Tools it gives your agent

| Tool | What it does |
| --- | --- |
| `get_changes` | Finds what changed, takes the pictures, and returns the diff with writing rules. |
| `preview_post` | Shows the written posts and pictures on a local page. It publishes nothing. |

## Files

| File | What it does |
| --- | --- |
| `mcp.ts` | The MCP server and its two tools |
| `run.ts` | One run, from changes to pictures |
| `changes.ts` | What changed since the last run |
| `routes.ts` | Which pages to photograph |
| `capture.ts` | Screenshots of the running app |
| `browser.ts` | Opens the browser, downloading it the first time |
| `before.ts` | A temporary copy of the last commit, for a "before" picture |
| `compose.ts` | Finds the changed part, crops it, makes the compare image |
| `record.ts` | The scrolling GIF |
| `motion.ts` | Spots animation changes that a still picture would miss |
| `usage.ts` | Anonymous count of people using shipshot |
| `card.ts` | The change card for backend work |
| `prompt.ts` | Post styles and writing rules |
| `safety.ts` | Hides private files and secrets |
| `preview.ts` | The preview page |
| `config.ts` | `.shipshot.json` and first-run setup |
| `state.ts` | Remembers the last run |
| `git.ts` | Project day and your git name |
