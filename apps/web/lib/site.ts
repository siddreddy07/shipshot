// Where the site lives, for links that search engines and share cards need.
// Set NEXT_PUBLIC_SITE_URL once you have your own domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

export const about =
  "shipshot is a free, open-source MCP server for coding agents. It takes before and after pictures of what you changed, and your agent writes your post for X and LinkedIn.";

// Shown on the homepage, and given to search engines and AI answers.
export const questions = [
  [
    "What is shipshot?",
    "A free, open-source add-on (an MCP server) for your coding agent. It takes before and after pictures of what you changed in your app, and your agent writes the post about it.",
  ],
  [
    "Which coding agents does it work with?",
    "Any agent that supports MCP, such as Claude Code, Codex, OpenCode, Kimi Code and Cursor. It is tested with Claude Code.",
  ],
  [
    "Does it post for me?",
    "No. You see the post on a preview page on your computer, copy it and post it yourself.",
  ],
  [
    "Do I need an API key?",
    "No. The coding agent you already use writes the post.",
  ],
  [
    "Is my code safe?",
    "Private files such as .env are left out, and keys, passwords and emails in your changes are hidden. Check the pictures before you post: whatever is on your screen is in them.",
  ],
  [
    "What do I need?",
    "Node 24 or newer, git and a coding agent.",
  ],
] as const;
