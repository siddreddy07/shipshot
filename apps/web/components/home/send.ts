"use server";

import { limit } from "./limit";
import { supabase } from "./supabase";

export type Sent = { ok: boolean; text: string };

// Saves a testimonial.
export async function send(_: Sent | null, form: FormData): Promise<Sent> {
  const field = (name: string) => String(form.get(name) ?? "").trim();

  // people don't see this field, so only a bot fills it in
  if (field("website")) return { ok: true, text: "Thanks!" };

  const { allowed, giveBack } = await limit();
  if (!allowed) {
    return { ok: false, text: "That’s enough for today. Please try again tomorrow." };
  }

  const answer = await supabase("testimonials", {
    method: "POST",
    body: JSON.stringify({ name: field("name"), about: field("about"), message: field("message") }),
  });

  if (!answer?.ok) {
    await giveBack().catch(() => {});
    return { ok: false, text: "That didn’t send. Please try again in a bit." };
  }

  return { ok: true, text: "Thank you! It shows here once it’s approved." };
}
