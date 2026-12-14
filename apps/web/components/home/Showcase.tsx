import { Compare } from "./Compare";
import { wrap } from "./shared";

// Real screenshots of this website, before and after a redesign.
export function Showcase() {
  return (
    <section
      data-panel
      className={`${wrap} rounded-3xl bg-linear-to-b from-light to-blue p-[clamp(12px,4vw,48px)]`}
    >
      <Compare />
    </section>
  );
}
