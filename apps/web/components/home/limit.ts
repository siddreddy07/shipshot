import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { headers } from "next/headers";
import { redis } from "@/lib/redis";

// One testimonial a day for each visitor. The counter expires after a day.
const limiter =
  redis &&
  new Ratelimit({ redis, limiter: Ratelimit.fixedWindow(1, "1 d"), prefix: "shipshot:testimonial" });

// Counts one try. "allowed" is false when today's tries are used up, and
// "giveBack" returns them if the sending failed.
export async function limit() {
  if (!limiter) return { allowed: true, giveBack: async () => {} };

  // only a scrambled form of the address is stored
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const visitor = createHash("sha256").update(address).digest("hex").slice(0, 24);

  try {
    const { success } = await limiter.limit(visitor);
    return { allowed: success, giveBack: () => limiter.resetUsedTokens(visitor) };
  } catch {
    // Redis being down should not close the forms
    return { allowed: true, giveBack: async () => {} };
  }
}
