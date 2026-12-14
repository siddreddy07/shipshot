import { installPrompt } from "@/lib/install";

// The setup prompt as plain text, so an agent can read it from a link.
export const dynamic = "force-static";

export function GET() {
  return new Response(installPrompt, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
