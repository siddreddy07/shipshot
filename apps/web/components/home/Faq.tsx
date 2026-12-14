import { questions } from "@/lib/site";
import { bigTitle, wrap } from "./shared";

// Short answers to the first things people ask.
export function Faq() {
  return (
    <section data-section id="faq" className={`${wrap} mt-14 px-2 lg:mt-[clamp(96px,13vw,168px)]`}>
      <h2 className={`${bigTitle} text-center`}>Good to know.</h2>
      <div className="mx-auto mt-8 max-w-[720px] divide-y divide-white/10 border-y border-white/10">
        {questions.map(([question, answer]) => (
          <details key={question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
              <h3>{question}</h3>
              <span aria-hidden className="text-xl text-sky transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[62ch] pb-5 leading-relaxed text-mute">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
