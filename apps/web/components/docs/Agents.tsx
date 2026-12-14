"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { commands, run, settingsBlock } from "@/lib/install";
import { Code } from "./Code";

// How to connect shipshot to each coding agent.
const agents = [
  {
    name: "Claude Code",
    logo: "/logos/claude.svg",
    code: `# for all your projects
${commands.claude}

# or only the project you are in
claude mcp add shipshot -- ${run}`,
    check: "Type /mcp inside Claude Code. shipshot is tested with this one.",
  },
  {
    name: "Codex",
    logo: "/logos/codex.svg",
    code: commands.codex,
    more: `# ~/.codex/config.toml, under [mcp_servers.shipshot]
startup_timeout_sec = 60
tool_timeout_sec = 300`,
    check: "Type /mcp inside Codex. Add the longer timeouts: the first start and taking pictures can be slow.",
  },
  {
    name: "Kimi Code",
    logo: "/logos/kimi.svg",
    code: commands.kimi,
    check: "Run kimi mcp test shipshot, or type /mcp inside Kimi.",
  },
  {
    name: "OpenCode",
    logo: "/logos/opencode.svg",
    code: commands.opencode,
    check: "Run opencode mcp list, or type /mcps inside OpenCode.",
  },
  {
    name: "Others",
    code: settingsBlock,
    check: "Most apps that support MCP, such as Cursor, take a block like this in their MCP settings.",
  },
];

export function Agents() {
  return (
    <Tabs defaultValue={agents[0]!.name} className="gap-5">
      {/* round logo buttons that wrap onto a second line on narrow screens */}
      <TabsList
        variant="line"
        className="w-full flex-wrap justify-start gap-2 p-0 group-data-[orientation=horizontal]/tabs:h-auto"
      >
        {agents.map((agent) => (
          <TabsTrigger
            key={agent.name}
            value={agent.name}
            className="h-11 flex-none cursor-pointer gap-2.5 rounded-full border-border py-1.5 pr-4 pl-1.5 after:hidden data-[state=active]:border-sky"
          >
            <span className="grid size-8 place-items-center rounded-full bg-light">
              {agent.logo ? (
                <Image src={agent.logo} alt="" width={20} height={20} unoptimized />
              ) : (
                <span className="text-xs text-paper">+</span>
              )}
            </span>
            {agent.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {agents.map((agent) => (
        <TabsContent
          key={agent.name}
          value={agent.name}
          className="flex min-w-0 flex-col gap-3 motion-safe:animate-tab"
        >
          <Code>{agent.code}</Code>
          {agent.more && <Code>{agent.more}</Code>}
          <p className="text-sm leading-relaxed text-mute">{agent.check}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
