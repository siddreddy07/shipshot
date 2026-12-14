import type { Metadata } from "next";
import { FeedbackForm } from "@/components/home/FeedbackForm";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { Reveal } from "@/components/home/Reveal";
import { wrap } from "@/components/home/shared";

export const metadata: Metadata = {
  title: "Contact shipshot: get help or leave a testimonial",
  description: "Ask for help with shipshot, report a bug, or say what you thought of it.",
  alternates: { canonical: "/contact" },
};

export const revalidate = 86400; // seconds, for the year in the footer

// what happens after you send something
const notes = [
  ["A testimonial", "Your name, what you do and a few lines. It shows on the homepage once approved."],
  ["A question", "Choose “Get help” and leave your email. Only we see it, and we reply there."],
  ["A bug", "GitHub is the best place, so others can see it and follow along."],
];

export default function Contact() {
  return (
    <>
      <Header />

      <main
        className={`${wrap} grid grid-cols-1 gap-10 px-1 pt-28 pb-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start lg:gap-16 lg:pt-40`}
      >
        <div className="min-w-0 max-lg:text-center">
          <h1 className="font-display text-[clamp(42px,11vw,58px)] sm:text-[clamp(58px,8.5vw,112px)] leading-[0.9] text-balance motion-safe:animate-tab">
            Tried it?{" "}
            <span className="bg-linear-to-b from-light to-blue bg-clip-text text-transparent">
              Tell us.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[42ch] text-base leading-relaxed text-mute lg:mx-0 lg:text-lg">
            shipshot is new, and every message is read. Say what worked, what didn’t, or ask for a
            hand setting it up.
          </p>

          <dl className="mt-10 border-t border-white/10 text-left max-lg:hidden">
            {notes.map(([name, what]) => (
              <div key={name} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-white/10 py-5">
                <dt className="font-display text-2xl text-sky">{name}</dt>
                <dd className="leading-relaxed text-mute">{what}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* the form sits on our gradient */}
        <div className="mx-auto w-full max-w-[560px] min-w-0 rounded-[28px] bg-linear-to-b from-light to-blue p-1.5 sm:p-3">
          <div className="rounded-[22px] bg-paper p-3.5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] sm:p-5">
            <FeedbackForm />
          </div>
        </div>
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
