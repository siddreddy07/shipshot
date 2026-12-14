// Splits a sentence into words, so each word can rise on its own.
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {/* the outer span hides the word while it is still below the line */}
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}
