import { Setup } from "./Setup";
import { Words } from "./Words";
import { bigTitle, button, github, wrap } from "./shared";

// How to get it. The top of this panel is light, so its words are dark.
export function TryIt() {
  return (
    <section
      data-section
      className={`${wrap} mt-14 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-linear-to-b from-light to-blue p-4 sm:p-8 lg:mt-[clamp(96px,13vw,168px)] lg:grid-cols-[5fr_7fr] lg:gap-8 lg:p-[clamp(24px,5vw,64px)]`}
      id="try"
    >
      <div className="max-lg:pt-3 max-lg:text-center">
        <h2 data-words className={`${bigTitle} mb-5 text-paper lg:mb-8`}>
          <Words text="Build something. Then show it off." />
        </h2>
        <a className={`${button} bg-paper text-ink`} href={github}>
          See the code on GitHub
        </a>
      </div>
      <div data-float className="mx-auto w-full max-w-[620px] min-w-0 lg:max-w-none">
        <Setup />
      </div>
    </section>
  );
}
