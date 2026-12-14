<img src="apps/web/app/icon.png" alt="shipshot logo" width="96">

# shipshot

**Shipped something? Post about it.**

shipshot is a free, open-source [MCP](https://modelcontextprotocol.io) server for your coding agent.
Ask for your post, and it looks at what you changed, takes before and after pictures of your running
app, and lets your agent write the post for X, LinkedIn or both. You check it, copy it and post it
yourself.

It is on npm as [`shipshot`](https://www.npmjs.com/package/shipshot).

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
- **A preview page** that shows how the post will look, with copy buttons

Nothing is posted for you, and no extra API key is needed: the agent you already use writes the post.

## Install

You need **Node 24 or newer**, **git** and a coding agent that supports MCP. There is nothing to
clone.

### Let your agent do it

Paste this into your coding agent:

```
Install the shipshot MCP server for me. It runs with: npx -y shipshot@latest
Add it under the name "shipshot", check that it connects, then tell me to restart you.
```

### Or do it yourself

| Agent | Command |
| --- | --- |
| Claude Code | `claude mcp add -s user shipshot -- npx -y shipshot@latest` |
| Codex | `codex mcp add shipshot -- npx -y shipshot@latest` |
| Kimi Code | `kimi mcp add --transport stdio shipshot -- npx -y shipshot@latest` |
| OpenCode | `opencode mcp add shipshot --global -- npx -y shipshot@latest` |

For Cursor and other apps, add this to their MCP settings:

```json
{
  "mcpServers": {
    "shipshot": {
      "command": "npx",
      "args": ["-y", "shipshot@latest"]
    }
  }
}
```

Then restart the agent.

Good to know:

- shipshot is tested with Claude Code. The other commands come from each tool's docs.
- **Codex** stops slow tools early. In `~/.codex/config.toml`, under `[mcp_servers.shipshot]`, add
  `startup_timeout_sec = 60` and `tool_timeout_sec = 300`.
- **The first run is slower**, because a browser and ffmpeg are downloaded.
- **On Windows**, if the server does not start, use `cmd /c npx -y shipshot@latest` as the command.

## Use it

1. Start your app.
2. Open your agent in your app's folder. It has to be a git repository.
3. Change something, then ask: `use shipshot and write my post`

You can ask for a style or a site there and then: `use shipshot, story style, only for X`.

Changed only backend code? Your app does not need to be running, and you get a change card instead
of screenshots.

The first run adds `.shipshot/` and `.shipshot.json` to your `.gitignore`. Pictures are saved in
`.shipshot/shots`, and the preview page is `.shipshot/preview.html`.

## The MCP tools

Your agent calls these for you.

| Tool | What it does | What it takes |
| --- | --- | --- |
| `get_changes` | Finds what changed since the last run, takes the pictures, and gives your agent the changed lines with writing rules. | `style` and `platform`, both optional |
| `preview_post` | Shows the written posts and pictures on a local page. It publishes nothing. | `x`, `linkedin`, `card` (lines for a change card), `open` |

## Post styles

| Style | How it sounds |
| --- | --- |
| `day` | A build diary: "day 14 of building myapp: added drag to reorder" |
| `wonder` | Opens with a question, then what you built for it |
| `story` | What went wrong or surprised you, and what you did |
| `before-after` | How it was, how it is now |
| `list` | What shipped, one short line each |

## Settings

`.shipshot.json` is created in your project on the first run.

| Setting | What it does |
| --- | --- |
| `baseUrl` | Where your app runs, on your computer or a live site. Default `http://localhost:3000`. |
| `routes` | Pages to photograph, like `["/", "/blog"]`. Optional. |
| `postStyle` | `day`, `wonder`, `story`, `before-after` or `list`. |
| `platform` | `x`, `linkedin` or `both`. |
| `author` | Your name on the preview. Your git name if left out. |
| `name` | Project name in the post. The folder name if left out. |
| `startDate` | Day 1 of the project, like `2026-01-31`. Your first commit if left out. |

## Privacy

Private files such as `.env` are left out of what your agent reads, and keys, tokens, passwords and
emails in your changes are hidden. Still look at the pictures before posting: whatever is on your
screen is in them.

shipshot counts how many people use it. It sends a random ID made on your computer, the version
and your system (such as `win32`), and nothing about your project or posts. Like any request on the internet it arrives from your
IP address, which is used to count each person once. Turn it off with the
environment variable `SHIPSHOT_TELEMETRY=0` (`DO_NOT_TRACK=1` works too).

## If something is off

| Problem | What to do |
| --- | --- |
| It says your app is not running | Start your app, or change `baseUrl` if it is not on port 3000. |
| No pictures | Either no frontend file changed, or there was nothing to compare with yet. |
| It missed a page | Add it to `routes`. Pages such as `/blog/[id]` always need to be listed with a real value. |
| Your agent can't see shipshot | Check it is listed in the agent's MCP settings, then restart the agent. |

## Limits

- Pictures are taken at desktop width (1280px), so a phone-only change can be missed.
- Hovering and clicking are not recorded.
- Making a "before" picture from git works with Next.js and Vite.

## Work on shipshot

| Folder | What it is |
| --- | --- |
| [`packages/core`](packages/core) | shipshot itself: the MCP server and everything it does |
| [`apps/web`](apps/web) | the website and docs |

```sh
git clone https://github.com/siddreddy07/shipshot
cd shipshot
pnpm install
pnpm dev            # the website, at http://localhost:3000
pnpm check-types
```

To try your own changes to the MCP server, point your agent at the source file. Node runs it
directly, with no build step:

```sh
claude mcp add shipshot -- node /path/to/shipshot/packages/core/src/mcp.ts
```

### Website settings

The website runs without any of these. Each one you put in `apps/web/.env.local` switches on a part
of it.

| Variables | What they switch on |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Testimonials. Run [`apps/web/supabase.sql`](apps/web/supabase.sql) once first. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | A limit of one testimonial a day for each visitor |
| `POSTHOG_PERSONAL_API_KEY`, `POSTHOG_PROJECT_ID` | The user count on the homepage |
| `NEXT_PUBLIC_SITE_URL` | The right address in share cards and the sitemap |

## License

[MIT](LICENSE). Made by [Siddharth Reddy](https://siddharth-reddy.cv).

shipshot is new and still being built.
