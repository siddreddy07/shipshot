import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { headers } from "next/headers";
import { redis } from "@/lib/redis";

// How often one visitor may send each form. The counters expire after a day.
const make = (times: number, prefix: string) =>
  redis && new Ratelimit({ redis, limiter: Ratelimit.fixedWindow(times, "1 d"), prefix });

const limiters = {
  testimonial: make(1, "shipshot:testimonial"),
  help: make(3, "shipshot:help"),
};

// Counts one try. "allowed" is false when today's tries are used up, and
// "giveBack" returns them if the sending failed.
export async function limit(kind: keyof typeof limiters) {
  const limiter = limiters[kind];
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
