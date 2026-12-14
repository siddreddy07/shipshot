# shipshot

**Shipped something? Post about it.**

shipshot is an MCP server for your coding agent. Ask it for your post, and it looks at what you
changed, takes before and after pictures of your running app, and lets your agent write the post for
X, LinkedIn or both. You check it, copy it and post it yourself.

```
you       use shipshot and write my post
shipshot  reads what changed since the last run
shipshot  takes pictures of your running app
agent     writes it in your style
shipshot  opens a preview page with copy buttons
```

## What you get

- **Before, After and Compare** images, cut to the card or section that changed
- **A GIF** of the page scrolling, slower at the change
- **A change card** for backend work, with a few plain lines and how much changed
- **A post** in one of five styles
- **A preview page** that shows how it looks, with copy buttons

Nothing is posted for you, and no extra API key is needed.

## Set it up

You need Node 24 or newer, git and a coding agent that supports MCP. There is nothing to clone.

Paste this into your coding agent:

```
Install the shipshot MCP server for me. It runs with: npx -y shipshot@latest
```

Or add it yourself:

| Agent | Command |
| --- | --- |
| Claude Code | `claude mcp add -s user shipshot -- npx -y shipshot@latest` |
| Codex | `codex mcp add shipshot -- npx -y shipshot@latest` |
| Kimi Code | `kimi mcp add --transport stdio shipshot -- npx -y shipshot@latest` |
| OpenCode | `opencode mcp add shipshot --global -- npx -y shipshot@latest` |

shipshot has been tested with Claude Code. The other commands come from each tool's docs. For
Codex, add `startup_timeout_sec = 60` and `tool_timeout_sec = 300` under `[mcp_servers.shipshot]`
in `~/.codex/config.toml`.

## Use it

1. Start your app.
2. Open your agent in your app's folder.
3. Change something, then ask: `use shipshot and write my post`

The first run adds `.shipshot/` and `.shipshot.json` to your `.gitignore`. Pictures are saved in
`.shipshot/shots`.

## Settings

`.shipshot.json` is created in your project on the first run.

| Setting | What it does |
| --- | --- |
| `baseUrl` | Where your app runs. Starts as `http://localhost:3000`. |
| `routes` | Pages to photograph, like `["/", "/blog"]`. Optional. |
| `postStyle` | `day`, `wonder`, `story`, `before-after` or `list`. |
| `platform` | `x`, `linkedin` or `both`. |
| `author` | Your name on the preview. Your git name if left out. |
| `name` | Project name in the post. The folder name if left out. |

## Privacy

Private files such as `.env` are left out of what your agent reads, and keys, tokens, passwords and
emails in your changes are hidden. Still look at the pictures before posting: whatever is on your
screen is in them.

shipshot counts how many people use it. It sends a random ID made on your computer, the version
and your system (such as `win32`), and nothing about your project or posts. Turn it off with the
environment variable `SHIPSHOT_TELEMETRY=0` (`DO_NOT_TRACK=1` works too).

## Limits

- Pictures are taken at desktop width (1280px), so a phone-only change can be missed.
- Hovering and clicking are not recorded.
- Making a "before" picture from git works with Next.js and Vite.

## In this repo

| Folder | What it is |
| --- | --- |
| [`packages/core`](packages/core) | shipshot itself: the MCP server and everything it does |
| [`apps/web`](apps/web) | the website and docs |

shipshot is still being built.

Made by [Siddharth Reddy](https://siddharth-reddy.cv).

[MIT license](LICENSE)
