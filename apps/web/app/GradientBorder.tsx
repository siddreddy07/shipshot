// The flowing border of the "Try it" button: a gradient with its middle cut out.
export function GradientBorder() {
  return (
    <span
      aria-hidden
      className="animate-gradient absolute inset-0 rounded-[inherit] bg-linear-to-r from-light via-blue to-light bg-size-[300%_100%] p-[2px]"
      style={{
        mask: "linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)",
      }}
    />
  );
}
