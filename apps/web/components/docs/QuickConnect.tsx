"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code } from "./Code";

const server = "/path/to/shipshot/packages/core/src/mcp.ts";

const agents = [
  ["Claude Code", "claude", `claude mcp add -s user shipshot -- node ${server}`],
  ["Codex", "codex", `codex mcp add shipshot -- node ${server}`],
  ["OpenCode", "opencode", `opencode mcp add shipshot --global -- node ${server}`],
];

const pill =
  "flex h-11 flex-none cursor-pointer items-center gap-2 rounded-full border border-border py-1.5 pr-4 pl-1.5 text-sm font-medium";

// The connect command for the common agents, right at the top of the docs.
export function QuickConnect() {
  return (
    <Tabs defaultValue={agents[0]![0]} className="mx-auto mt-7 max-w-[720px] gap-3 text-left">
      <TabsList
        variant="line"
        className="w-full flex-wrap justify-center gap-2 p-0 group-data-[orientation=horizontal]/tabs:h-auto"
      >
        {agents.map(([name, logo]) => (
          <TabsTrigger
            key={name}
            value={name!}
            className={`${pill} after:hidden data-[state=active]:border-sky`}
          >
            <span className="grid size-8 place-items-center rounded-full bg-light">
              <Image src={`/logos/${logo}.svg`} alt="" width={20} height={20} unoptimized />
            </span>
            {name}
          </TabsTrigger>
        ))}
        {/* everything else is further down the page */}
        <a href="#install" className={`${pill} pl-4 text-mute transition-colors hover:text-ink`}>
          More ↓
        </a>
      </TabsList>

      {agents.map(([name, , code]) => (
        <TabsContent key={name} value={name!} className="min-w-0">
          <Code>{code!}</Code>
        </TabsContent>
      ))}

      <p className="text-center text-xs text-mute">
        Clone shipshot first, and put its folder in place of /path/to/shipshot.{" "}
        <a href="#install" className="underline underline-offset-4 hover:text-ink">
          How
        </a>
      </p>
    </Tabs>
  );
}
