import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { CopyPrompt } from "./CopyPrompt";
import { Motion } from "./Motion";
import { countUsers } from "./users";

// The headline, and the button that gets you started.
export async function Hero() {
  const users = await countUsers();

  return (
    <Motion>
      <main className="px-5 pt-[96px] pb-9 text-center sm:px-6 sm:pt-[clamp(110px,16vh,140px)] sm:pb-11">
        <h1
          data-rise
          className="mx-auto max-w-[9.5em] font-display text-[clamp(36px,10.5vw,52px)] leading-none sm:text-[clamp(52px,8vw,104px)] text-balance"
        >
          Shipped something?{" "}
          <AnimatedGradientText colorFrom="var(--light)" colorTo="var(--sky)">
            Post about it.
          </AnimatedGradientText>
        </h1>
        <p data-rise className="mx-auto mt-3 max-w-[34em] text-balance text-sm text-mute sm:mt-4 sm:text-[clamp(15px,2vw,19px)]">
          shipshot takes before and after pictures of what you built, and your coding agent writes the post for X and LinkedIn. Free and open source.
        </p>
        <div data-rise className="mt-5 sm:mt-7">
          <CopyPrompt />
        </div>
        {/* hidden until there is a real number to show */}
        {users > 0 && (
          <p data-rise className="mt-4 text-sm text-mute">
            <span className="font-display text-2xl text-sky">{users.toLocaleString("en-US")}</span>{" "}
            {users === 1 ? "developer has" : "developers have"} used shipshot
          </p>
        )}
      </main>
    </Motion>
  );
}
