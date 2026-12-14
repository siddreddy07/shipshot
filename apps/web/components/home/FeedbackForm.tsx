"use client";

import confetti from "canvas-confetti";
import { Loader2Icon } from "lucide-react";
import { startTransition, useActionState, useEffect, type FormEvent } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { send } from "./send";
import { button, email, github } from "./shared";

const input =
  "w-full rounded-xl border border-white/10 bg-[#151515] px-3.5 py-2.5 text-[15px] text-ink placeholder:text-mute focus-visible:border-sky focus-visible:outline-none disabled:opacity-50";

const tab =
  "cursor-pointer rounded-full border-0 text-[13px] focus-visible:ring-0 focus-visible:outline-0 focus-visible:underline data-[state=active]:bg-ink data-[state=active]:text-paper data-[state=active]:shadow-none sm:text-sm dark:data-[state=active]:bg-ink dark:data-[state=active]:text-paper";

// a burst from each bottom corner, in our colours
function celebrate() {
  for (const side of [0, 1]) {
    confetti({
      particleCount: 90,
      spread: 70,
      startVelocity: 55,
      angle: side === 0 ? 60 : 120,
      origin: { x: side, y: 0.9 },
      colors: ["#f3f1ec", "#8fb3d1", "#52789a"],
      disableForReducedMotion: true,
    });
  }
}

function Form() {
  const [sent, action, sending] = useActionState(send, null);

  useEffect(() => {
    if (sent?.ok) celebrate();
  }, [sent]);

  // sent this way, what was typed stays if something goes wrong
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  if (sent?.ok) {
    return (
      <p role="status" className="py-10 text-center font-display text-3xl motion-safe:animate-tab">
        {sent.text}
      </p>
    );
  }

  return (
    <form onSubmit={submit} aria-busy={sending}>
      {/* everything is locked while it saves, so it can't be sent twice */}
      <fieldset disabled={sending} className="flex min-w-0 flex-col gap-3">
        {/* a trap for bots, hidden from people */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        <input name="name" required minLength={2} maxLength={60} placeholder="Your name" aria-label="Your name" className={input} />
        <input name="about" required minLength={2} maxLength={80} placeholder="What you do, like: indie developer" aria-label="What you do" className={input} />
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={400}
          rows={4}
          placeholder="What did you think of shipshot?"
          aria-label="Message"
          className={input}
        />

        {sent && (
          <p role="alert" className="text-sm text-[#e08a8a]">
            {sent.text}
          </p>
        )}
        <button
          type="submit"
          className={`${button} mt-1 cursor-pointer bg-ink text-paper disabled:cursor-wait disabled:opacity-70`}
        >
          {sending && <Loader2Icon aria-hidden className="mr-2 inline size-4 animate-spin align-[-3px]" />}
          {sending ? "Saving…" : "Send"}
        </button>
      </fieldset>
    </form>
  );
}

// One box for both: say something nice, or ask for help by email.
export function FeedbackForm() {
  return (
    <Tabs defaultValue="testimonial" className="gap-4">
      {/* one slim switch: the chosen side is filled, with no border or line */}
      <TabsList className="w-full rounded-full bg-[#1a1a1a] p-1 group-data-[orientation=horizontal]/tabs:h-11">
        <TabsTrigger value="testimonial" className={tab}>
          Leave a testimonial
        </TabsTrigger>
        <TabsTrigger value="help" className={tab}>
          Get help
        </TabsTrigger>
      </TabsList>
      <TabsContent value="testimonial">
        <Form />
      </TabsContent>
      <TabsContent value="help" className="flex flex-col items-center gap-4 py-6 text-center">
        <p className="max-w-[34ch] leading-relaxed text-mute">
          Stuck, or something broke? Send an email and say what happened.
        </p>
        <a className={`${button} w-full bg-ink text-paper`} href={`mailto:${email}?subject=shipshot%20help`}>
          Email us
        </a>
        {/* written out too, for people without a mail app set up */}
        <p className="text-sm wrap-anywhere select-all">{email}</p>
        <p className="text-sm text-mute">
          Found a bug?{" "}
          <a className="underline underline-offset-4 hover:text-ink" href={`${github}/issues`}>
            Open an issue on GitHub
          </a>
        </p>
      </TabsContent>
    </Tabs>
  );
}
