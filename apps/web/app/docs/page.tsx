import type { Metadata } from "next";
import { Agents } from "@/components/docs/Agents";
import { Code } from "@/components/docs/Code";
import { DocsNav } from "@/components/docs/DocsNav";
import { Hero } from "@/components/docs/Hero";
import { Slider } from "@/components/docs/Slider";
import { Story } from "@/components/docs/Story";
import { Styles } from "@/components/docs/Styles";
import { Footer } from "@/components/home/Footer";
import { CopyPrompt } from "@/components/home/CopyPrompt";
import { Header } from "@/components/home/Header";
import { Reveal } from "@/components/home/Reveal";
import { button, github, wrap } from "@/components/home/shared";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "How to install and use shipshot",
  description:
    "Set up the shipshot MCP server in Claude Code, Codex, OpenCode, Kimi Code or Cursor, then ask for your post.",
  alternates: { canonical: "/docs" },
};

export const revalidate = 86400; // seconds, for the year in the footer

const sections = [
  { id: "how", label: "How it works" },
  { id: "install", label: "Install" },
  { id: "first", label: "Your first post" },
  { id: "pictures", label: "Pictures" },
  { id: "styles", label: "Post styles" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "If something is off" },
];

const pictures = [
  ["Before, After", "The changed part, old and new."],
  ["Compare", "Both side by side in one image."],
  ["GIF", "Your page scrolling, slower at the change."],
  ["Card", "For backend work: a few plain lines and how much changed. No code."],
];

const settings = [
  ["baseUrl", "Where your app runs. The default is http://localhost:3000."],
  ["routes", 'Pages to photograph, like ["/", "/blog"]. Optional.'],
  ["postStyle", "day, wonder, story, before-after or list."],
  ["platform", "x, linkedin or both."],
  ["author", "Your name on the preview. Your git name if left out."],
  ["name", "Project name in the post. The folder name if left out."],
];

const help = [
  ["The first run is slow", "shipshot downloads its browser the first time. Later runs skip that."],
  ["It says my app is not running", "Start your app first. If it isn’t on port 3000, change baseUrl in .shipshot.json."],
  ["I got no pictures", "Either no frontend file changed, or there was nothing to compare with. Backend work gets a change card instead."],
  ["It missed a page", "Add the page to routes in .shipshot.json, for example [\"/\", \"/pricing\"]. A changed component alone falls back to /."],
  ["My change only shows on phones", "Pictures are taken at desktop width (1280px), so a phone-only change can be missed for now."],
  ["My hover effect isn’t in the GIF", "Hovering and clicking are not recorded yet. The GIF scrolls the page and slows down at the change."],
  ["My agent can’t see shipshot", "Check it is connected with the command for your agent under Install. Restart the agent after updating shipshot."],
];

// big headings, filled with our gradient
const title =
  "w-fit bg-linear-to-b from-light to-sky bg-clip-text pb-1 font-display text-[clamp(44px,7vw,88px)] leading-[0.95] text-balance text-transparent";
const text = "max-w-[62ch] leading-relaxed text-mute";
const section = "flex min-w-0 scroll-mt-24 flex-col gap-6";
const word = "text-sky wrap-anywhere";

// Two columns of plain rows, used for pictures and settings.
function Rows({ head, rows }: { head: [string, string]; rows: string[][] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{head[0]}</TableHead>
          <TableHead>{head[1]}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([name, what]) => (
          <TableRow key={name}>
            <TableCell className="py-3.5 align-top font-medium text-sky">{name}</TableCell>
            <TableCell className="py-3.5 whitespace-normal text-mute">{what}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// How to use shipshot.
export default function Docs() {
  return (
    <>
      <Header />

      <Hero />

      <div
        className={`${wrap} mt-14 grid grid-cols-1 gap-12 px-1 pb-16 lg:mt-24 lg:grid-cols-[250px_minmax(0,1fr)]`}
      >
        <DocsNav sections={sections} />

        <main className="flex min-w-0 flex-col gap-24 lg:gap-32">
          <section id="how" className={section}>
            <h2 className={title}>How it works</h2>
            <Story />
          </section>

          <section id="install" className={section}>
            <h2 className={title}>Install</h2>
            <p className={text}>You need Node 24 or newer, git and a coding agent. There is nothing to clone.</p>
            <p className={text}>The quickest way: copy this prompt and paste it into your agent.</p>
            <CopyPrompt />
            <p className={text}>
              To do it yourself, run the line for your agent, then restart it in your app&rsquo;s
              folder.
            </p>
            <Agents />
          </section>

          <section id="first" className={section}>
            <h2 className={title}>Your first post</h2>
            <p className={text}>Start your app, open your agent in your app&rsquo;s folder, change something, then ask:</p>
            <Code>use shipshot and write my post</Code>
            <p className={text}>
              Secrets are hidden and nothing is posted for you. Check the pictures before you share
              them. shipshot counts its users by random ID and IP address only; set{" "}
              <code className={word}>SHIPSHOT_TELEMETRY=0</code> to turn that off.
            </p>
          </section>

          <section id="pictures" className={section}>
            <h2 className={title}>Pictures</h2>
            <p className={text}>
              Cut to the part that changed. Drag to compare.
            </p>
            <Slider />
            <Rows head={["Picture", "What it shows"]} rows={pictures} />
            <figure className="flex aspect-video max-w-[640px] flex-col justify-between rounded-3xl border border-border bg-linear-to-b from-paper from-50% to-[#1d2c3a] p-5 sm:p-10">
              <p className="font-display text-xl text-sky sm:text-3xl">day 14 of building tinylist</p>
              <ul className="flex flex-col gap-1.5 text-sm sm:gap-3 sm:text-xl">
                <li>– saving a list is faster</li>
                <li>– fixed a bug with empty lists</li>
              </ul>
              <p className="font-mono text-xs text-mute sm:text-sm">
                3 files changed <span className="ml-2 text-[#7fd18b]">+42</span>{" "}
                <span className="text-[#e08a8a]">-7</span> lines
              </p>
            </figure>
            <p className={text}>
              No saved “before”? It is made from your last commit (Next.js and Vite).
            </p>
          </section>

          <section id="styles" className={section}>
            <h2 className={title}>Post styles</h2>
            <p className={text}>Made-up examples, to show the tone.</p>
            <Styles />
          </section>

          <section id="settings" className={section}>
            <h2 className={title}>Settings</h2>
            <p className={text}>
              In <code className={word}>.shipshot.json</code>, created on the first run.
            </p>
            <Code>{`{
  "baseUrl": "http://localhost:3000",
  "routes": ["/"],
  "postStyle": "day",
  "platform": "both"
}`}</Code>
            <Rows head={["Setting", "What it does"]} rows={settings} />
          </section>

          <section id="help" className={section}>
            <h2 className={title}>If something is off</h2>
            <Accordion type="single" collapsible>
              {help.map(([question, answer]) => (
                <AccordionItem key={question} value={question!}>
                  <AccordionTrigger className="cursor-pointer py-5 text-base">{question}</AccordionTrigger>
                  <AccordionContent className="max-w-[62ch] text-base leading-relaxed text-mute">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </main>
      </div>

      <div
        className={`${wrap} mb-6 overflow-hidden rounded-[28px] bg-linear-to-b from-light to-blue px-5 py-14 text-center text-paper lg:py-24`}
      >
        <h2 className="font-display text-[clamp(46px,9vw,128px)] leading-[0.9]">
          Go build something.
        </h2>
        <a className={`${button} mt-7 bg-paper text-ink`} href={github}>
          See the code on GitHub
        </a>
      </div>
      <Footer />
      <div aria-hidden className="h-16 lg:hidden" />
      <Reveal />
    </>
  );
}
