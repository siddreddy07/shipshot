import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--display",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  title: "shipshot: show what you shipped",
  description: "Turns a coding session into a before/after and a post.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
