import { installPrompt } from "@/lib/install";
import { about, questions, siteUrl } from "@/lib/site";
import { github } from "@/components/home/shared";

// A plain summary of the site for AI tools (see llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const text = `# shipshot

> ${about}

## Links

- [Docs](${siteUrl}/docs): how to install and use it
- [Install prompt](${siteUrl}/install.md): paste into a coding agent
- [Contact](${siteUrl}/contact): get help or leave a testimonial
- [Source code](${github})

## Questions

${questions.map(([question, answer]) => `### ${question}\n${answer}`).join("\n\n")}

## Install

${installPrompt}`;

  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
