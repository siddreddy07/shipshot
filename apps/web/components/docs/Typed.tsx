// Text that types itself. Every letter is there from the start, so the layout
// never jumps; each one only appears a little after the one before.
export function Typed({
  text,
  delay = 0,
  speed = 24,
}: {
  text: string;
  delay?: number; // ms before the first letter
  speed?: number; // ms per letter
}) {
  return (
    <>
      {[...text].map((letter, i) => (
        <span
          key={i}
          className="motion-safe:animate-type"
          style={{ animationDelay: `${delay + i * speed}ms` }}
        >
          {letter}
        </span>
      ))}
    </>
  );
}
