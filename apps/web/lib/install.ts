// How to install shipshot, written once. The homepage, the docs, /install.md and
// /llms.txt all read it from here.

export const run = "npx -y shipshot@latest";

// the same thing for apps that are set up with a settings file
export const settingsBlock = `{
  "mcpServers": {
    "shipshot": {
      "command": "npx",
      "args": ["-y", "shipshot@latest"]
    }
  }
}`;

export const commands = {
  claude: `claude mcp add -s user shipshot -- ${run}`,
  codex: `codex mcp add shipshot -- ${run}`,
  kimi: `kimi mcp add --transport stdio shipshot -- ${run}`,
  opencode: `opencode mcp add shipshot --global -- ${run}`,
};

// What someone pastes into their coding agent to have it do the setup.
export const installPrompt = `Install shipshot for me. It is a free MCP server that takes before and after pictures of what I changed in my app, so you can write my post for X and LinkedIn.

Do these steps for the coding agent you are running in:

1. Check that Node is version 24 or newer (node --version) and that git is installed. If either is missing, tell me and stop.
2. Download it once, so the first start is quick: npx -y -p shipshot@latest -c "node --version"
3. If an MCP server named "shipshot" is already set up, tell me and skip to step 5. Otherwise add it:
   - Claude Code: ${commands.claude}
   - Codex: ${commands.codex}
     Then, in ~/.codex/config.toml under [mcp_servers.shipshot], add startup_timeout_sec = 60 and tool_timeout_sec = 300
   - Kimi Code: ${commands.kimi}
   - OpenCode: ${commands.opencode}
   - Cursor and other apps: add this to the MCP settings:
${settingsBlock}
4. Check that shipshot is listed and connected. On Windows, if it does not start, use the command "cmd /c ${run}" instead.
5. Tell me to restart you. After that I start my app and ask: use shipshot and write my post

Do not change any code in my project. shipshot counts its users by random ID and IP address and sends nothing about my project or posts; setting SHIPSHOT_TELEMETRY=0 turns that off.
`;
