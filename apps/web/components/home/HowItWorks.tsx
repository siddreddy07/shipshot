import Image from "next/image";
import gif from "@/public/home.gif";
import { Posts } from "./Posts";
import { Tabs } from "./Tabs";
import { Words } from "./Words";
import { bigTitle, card, cardText, cardTitle, wrap } from "./shared";

// "From a change to a post.": the three steps.
export function HowItWorks() {
  return (
    <section
      data-section
      className={`${wrap} overflow-x-clip pt-14 lg:pt-[clamp(96px,13vw,168px)]`}
      id="how"
    >
      <h2 data-light className={`${bigTitle} mb-6 lg:mb-12`}>
        <Words text="From a change to a post." />
      </h2>

      <Tabs
        labels={["Build", "Pictures", "Post"]}
        seconds={6}
        long={{ panel: 2, seconds: 40 }} // Post: five styles, 8s each
        barClass="lg:hidden"
        stackClass="max-lg:col-start-1 max-lg:row-start-1"
        hideClass="max-lg:invisible"
        className="grid grid-cols-1 gap-3 lg:grid-cols-[5fr_7fr]"
        panelClasses={["", "", "lg:col-span-2"]}
      >
        <article className={card}>
          <h3 className={cardTitle}>You build something.</h3>
          <p className={`${cardText} mb-4 lg:mb-7`}>Work like you normally do.</p>
          <ul
            data-checks
            className="flex flex-1 flex-col justify-center gap-2"
          >
            {["A new headline", "A glowing button", "A fresh footer"].map(
              (change) => (
                <li
                  key={change}
                  className="flex items-center gap-3 rounded-[14px] bg-paper px-3 py-2.5 text-sm lg:px-4 lg:py-3.5 lg:text-base"
                >
                  <span
                    data-dot
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-paper"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" strokeDasharray="1" />
                    </svg>
                  </span>
                  <span data-text>{change}</span>
                </li>
              ),
            )}
          </ul>
        </article>

        <article className={card}>
          <h3 className={cardTitle}>shipshot takes the pictures.</h3>
          <p className={`${cardText} mb-4 lg:mb-7`}>
            Before and after of just the part you changed, plus a GIF that slows down there.
          </p>
          <Image
            src={gif}
            alt="A moving clip of this homepage, recorded by shipshot"
            className="h-auto w-full rounded-[14px]"
            unoptimized
          />
        </article>

        <article className={card}>
          <h3 className={`${cardTitle} max-lg:hidden`}>Post it.</h3>
          <p className={`${cardText} mb-4`}>
            Your agent writes it in the style you pick. You see it on a preview page,
            copy it and post it yourself.
          </p>
          <Posts />
        </article>
      </Tabs>
    </section>
  );
}
