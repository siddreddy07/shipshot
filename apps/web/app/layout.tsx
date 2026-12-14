import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { about, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--display",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "shipshot: build-in-public posts from your coding agent",
  description: about,
  keywords: [
    "build in public",
    "MCP server",
    "before and after screenshots",
    "Claude Code",
    "Codex",
    "OpenCode",
    "Cursor",
    "X and LinkedIn posts",
  ],
  authors: [{ name: "Siddharth Reddy", url: "https://siddharth-reddy.cv" }],
  creator: "Siddharth Reddy",
  // each page fills in its own title and description here
  openGraph: { siteName: "shipshot", type: "website", locale: "en_US", url: "./" }, // "./" is this page
  applicationName: "shipshot",
  category: "developer tools",
  twitter: { card: "summary_large_image" },
};

// the colour phones paint around the page
export const viewport: Viewport = { themeColor: "#0b0b0b", colorScheme: "dark" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} motion-safe:scroll-smooth`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
