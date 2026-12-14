"use client";

import { useEffect, useRef, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import LineSidebar from "./LineSidebar";

type Section = { id: string; label: string };

// The list of sections. On big screens it stays at the side; on small ones a
// button opens it from the bottom.
export function DocsNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const goTo = useRef<string | null>(null);

  // the active one is the last section whose top has passed a third of the screen
  useEffect(() => {
    function look() {
      const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
      const passed = sections.filter(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top < innerHeight / 3,
      );
      setActive(atEnd ? sections.length - 1 : Math.max(0, passed.length - 1));
    }
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, [sections]);

  const scroll = (id: string) => document.getElementById(id)!.scrollIntoView();
  const labels = sections.map((section) => section.label);

  return (
    <>
      <aside className="sticky top-24 self-start max-lg:hidden">
        <LineSidebar
          items={labels}
          active={active}
          onItemClick={(i) => scroll(sections[i]!.id)}
        />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="fixed bottom-4 left-1/2 z-20 -translate-x-1/2 cursor-pointer rounded-full bg-linear-to-b from-light to-blue px-5 py-3 text-sm font-medium whitespace-nowrap text-paper shadow-[0_12px_30px_rgba(0,0,0,0.6)] lg:hidden">
          {sections[active]!.label}
        </SheetTrigger>
        <SheetContent
          side="bottom"
          aria-describedby={undefined}
          className="max-h-[85svh] overflow-y-auto rounded-t-3xl px-6 pt-6 pb-8"
          // scroll only after the sheet has closed and let go of the page
          onCloseAutoFocus={(event) => {
            if (!goTo.current) return;
            event.preventDefault();
            scroll(goTo.current);
            goTo.current = null;
          }}
        >
          <SheetTitle className="font-display text-2xl font-normal">On this page</SheetTitle>
          <LineSidebar
            items={labels}
            active={active}
            fontSize={1.15}
            onItemClick={(i) => {
              goTo.current = sections[i]!.id;
              setOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
