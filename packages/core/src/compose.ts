import sharp from "sharp";

// Put "before" on the left and "after" on the right, in one image.
export async function makeCompare(before: string, after: string, out: string) {
  // both screenshots have the same size, so reading one is enough
  const { width, height } = await sharp(before).metadata();
  const gap = 40;
  const labelHeight = 90; // space at the top for the words

  const fullWidth = width * 2 + gap * 3;
  const fullHeight = height + labelHeight + gap;
  const rightX = width + gap * 2; // where the "after" image starts

  // sharp can't write text directly, so we draw the words as a small SVG
  const labels = `
    <svg width="${fullWidth}" height="${labelHeight}">
      <style>text { font: bold 36px sans-serif; fill: white; }</style>
      <text x="${gap}" y="60">Before</text>
      <text x="${rightX}" y="60">After</text>
    </svg>`;

  // start with an empty dark image, then place things on top of it
  await sharp({
    create: {
      width: fullWidth,
      height: fullHeight,
      channels: 3,
      background: "#222222",
    },
  })
    .composite([
      { input: Buffer.from(labels), left: 0, top: 0 },
      { input: before, left: gap, top: labelHeight },
      { input: after, left: rightX, top: labelHeight },
    ])
    .png()
    .toFile(out);

  console.log("Saved", out);
}
