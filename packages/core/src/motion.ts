import { createHash } from "node:crypto";
import { isFrontend } from "./routes.ts";

const words = /animat|transition|keyframes|gsap|scrolltrigger|motion|easing|\bease\b|duration|stagger|scrub/i;

// A new speed or easing looks the same in a screenshot, so look in the code.
// Returns a short fingerprint of the animation lines you edited, or "" if none.
export function motionChange(diff: string): string {
  const edited = diff
    .split(/^diff --git /m)
    .filter((file) => isFrontend(file.split("\n")[0]!.split(" b/").at(-1)!))
    .flatMap((file) => file.split("\n"))
    .filter((line) => /^[+-](?![+-])/.test(line) && words.test(line));

  if (edited.length === 0) return "";
  return createHash("sha1").update(edited.join("\n")).digest("hex");
}
