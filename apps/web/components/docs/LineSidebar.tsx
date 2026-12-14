"use client";

// LineSidebar from React Bits (reactbits.dev), turned into TypeScript. Two
// changes: the page says which item is active, and items are real buttons.
import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import "./LineSidebar.css";

type Props = {
  items: string[];
  active: number;
  onItemClick: (index: number) => void;
  fontSize?: number;
};

const PROXIMITY = 100; // px: how close the cursor has to be
const SMOOTHING = 100; // ms

export default function LineSidebar({ items, active, onItemClick, fontSize = 1 }: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const targetsRef = useRef<number[]>([]);
  const currentRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const activeRef = useRef(active);

  // one animation loop eases every item's --effect toward its target
  const startLoop = useCallback(() => {
    const frame = (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      const k = 1 - Math.exp(-dt / (SMOOTHING / 1000));

      let moving = false;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const target = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
        const cur = currentRef.current[i] || 0;
        const next = cur + (target - cur) * k;
        const settled = Math.abs(target - next) < 0.0015;
        currentRef.current[i] = settled ? target : next;
        el.style.setProperty("--effect", currentRef.current[i]!.toFixed(4));
        if (!settled) moving = true;
      });

      rafRef.current = moving ? requestAnimationFrame(frame) : null;
    };

    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(frame);
  }, []);

  // how close the cursor is to each item, smoothed at both ends
  function handlePointerMove(event: PointerEvent) {
    const pointerY = event.clientY - listRef.current!.getBoundingClientRect().top;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const distance = Math.abs(pointerY - (el.offsetTop + el.offsetHeight / 2));
      const near = Math.max(0, 1 - distance / PROXIMITY);
      targetsRef.current[i] = near * near * (3 - 2 * near);
    });
    startLoop();
  }

  function handlePointerLeave() {
    targetsRef.current = [];
    startLoop();
  }

  useEffect(() => {
    activeRef.current = active;
    startLoop();
  }, [active, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  return (
    <nav
      aria-label="On this page"
      className="line-sidebar line-sidebar--markers line-sidebar--scale-tick"
      style={
        {
          "--accent-color": "#8fb3d1",
          "--text-color": "#c4c4c4",
          "--marker-color": "#4a4a4a",
          "--marker-length": "44px",
          "--marker-gap": "0px",
          "--tick-scale": 0.5,
          "--max-shift": "18px",
          "--item-gap": "18px",
          "--font-size": `${fontSize}rem`,
        } as CSSProperties
      }
    >
      <ul
        ref={listRef}
        className="line-sidebar__list"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {items.map((label, index) => (
          <li
            key={label}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className="line-sidebar__item"
            onClick={() => onItemClick(index)}
          >
            <span className="line-sidebar__marker" aria-hidden="true" />
            <button
              type="button"
              className="line-sidebar__label"
              aria-current={active === index ? "true" : undefined}
            >
              <span className="line-sidebar__index">{String(index + 1).padStart(2, "0")}</span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
