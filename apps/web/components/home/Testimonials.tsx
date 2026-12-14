import Link from "next/link";
import { Marquee } from "@/components/ui/marquee";
import { bigTitle, wrap } from "./shared";
import { supabase } from "./supabase";

type Testimonial = { id: number; name: string; about: string; message: string };

async function approved(): Promise<Testimonial[]> {
  const answer = await supabase(
    "testimonials?select=id,name,about,message&approved=is.true&order=created_at.desc&limit=9",
    { next: { revalidate: 600 } }, // newly approved ones show within 10 minutes
  );
  return answer?.ok ? answer.json() : [];
}

function Card({ name, about, message }: Testimonial) {
  return (
    <figure className="flex w-[280px] shrink-0 flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#151515] p-5 sm:w-[340px] sm:p-6">
      <blockquote className="font-display text-2xl leading-snug wrap-anywhere">“{message}”</blockquote>
      <figcaption className="flex items-center gap-3 text-sm wrap-anywhere">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-b from-light to-blue font-medium text-paper"
        >
          {[...name][0]?.toUpperCase()}
        </span>
        <span className="min-w-0">
          {name}
          <span className="block text-mute">{about}</span>
        </span>
      </figcaption>
    </figure>
  );
}

// Approved testimonials sliding past. Nothing at all until there is one.
export async function Wall() {
  const list = await approved();
  if (list.length === 0) return null;

  return (
    <section aria-label="What people say" className={`${wrap} mt-14 lg:mt-24`}>
      <h2 className={`${bigTitle} mb-4 text-center`}>What people say.</h2>
      <p className="mb-8 text-center">
        <Link className="text-sm text-mute underline underline-offset-4 hover:text-ink" href="/contact">
          Add yours
        </Link>
      </p>
      {/* the sides fade out; hovering stops it so it can be read */}
      <Marquee
        pauseOnHover
        className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [--duration:45s] motion-reduce:overflow-x-auto"
      >
        {list.map((item) => (
          <Card key={item.id} {...item} />
        ))}
      </Marquee>
    </section>
  );
}
