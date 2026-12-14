"use server";

import { after } from "next/server";
import { limit } from "./limit";
import { notify } from "./notify";
import { supabase } from "./supabase";

export type Sent = { ok: boolean; text: string };

// Saves a testimonial or a help message.
export async function send(_: Sent | null, form: FormData): Promise<Sent> {
  const field = (name: string) => String(form.get(name) ?? "").trim();

  // people don't see this field, so only a bot fills it in
  if (field("website")) return { ok: true, text: "Thanks!" };

  const help = field("kind") === "help";
  const row = help
    ? { name: field("name"), email: field("email"), message: field("message") }
    : { name: field("name"), about: field("about"), message: field("message") };

  const { allowed, giveBack } = await limit(help ? "help" : "testimonial");
  if (!allowed) {
    return { ok: false, text: "That’s enough for today. Please try again tomorrow." };
  }

  const answer = await supabase(help ? "messages" : "testimonials", {
    method: "POST",
    body: JSON.stringify(row),
  });

  if (!answer?.ok) {
    await giveBack().catch(() => {});
    return { ok: false, text: "That didn’t send. Please try again in a bit." };
  }
  // sent after the visitor has their answer, so they don't wait for it
  after(() =>
    notify(
      help ? "shipshot: someone needs help" : "shipshot: a new testimonial to approve",
      Object.entries(row).map(([name, value]) => `${name}: ${value}`).join("\n"),
      help ? field("email") : undefined,
    ),
  );

  return {
    ok: true,
    text: help ? "Got it. We’ll write back." : "Thank you! It shows here once it’s approved.",
  };
}
