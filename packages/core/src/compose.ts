import { readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { diffArrays } from "diff";
import { PNG } from "pngjs";
import sharp from "sharp";

// One changed spot: which lines it covers in the old and in the new screenshot.
// left and width are set when the spot is a whole card or section.
export type Spot = {
  oldTop: number;
  oldEnd: number;
  newTop: number;
  newEnd: number;
  left?: number;
  width?: number;
};

// A card or section of the page, as the browser laid it out.
export type Block = { left: number; top: number; width: number; height: number };

// each screenshot as a list of its pixel rows
function lines(shot: Buffer) {
  const { data, width, height } = PNG.sync.read(shot);
  return Array.from({ length: height }, (_, y) =>
    data.toString("latin1", y * width * 4, (y + 1) * width * 4),
  );
}

// The card or section of the new page that has the most changed rows, and the
// same place in the old screenshot. null if the change isn't inside any.
export function findBlock(oldShot: Buffer, newShot: Buffer, blocks: Block[]): Spot | null {
  const oldLines = lines(oldShot);
  const inOld = new Set(oldLines);
  const oldRow: number[] = []; // for every new row, the old row at that place
  const changed: number[] = [];
  let oldY = 0;
  for (const part of diffArrays(oldLines, lines(newShot))) {
    if (part.removed) {
      oldY += part.value.length;
      continue;
    }
    for (const line of part.value) {
      if (part.added && !inOld.has(line)) changed.push(oldRow.length);
      oldRow.push(part.added ? oldY : oldY++);
    }
  }

  // each changed row counts for the smallest block around it
  const smallestFirst = [...blocks].sort((a, b) => a.height - b.height);
  const counts = new Map<Block, number>();
  for (const y of changed) {
    const block = smallestFirst.find((b) => y >= b.top && y < b.top + b.height);
    if (block) counts.set(block, (counts.get(block) ?? 0) + 1);
  }
  const best = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!best) return null;

  const bottom = Math.min(best.top + best.height, oldRow.length);
  return {
    newTop: best.top,
    newEnd: bottom,
    oldTop: oldRow[best.top]!,
    oldEnd: oldRow[bottom - 1]! + 1,
    left: best.left,
    width: best.width,
  };
}

// Compares two screenshots line by line, like git does with code. So content
// that only moved down, because something was added above, still matches up.
export function findSpots(oldShot: Buffer, newShot: Buffer): Spot[] {
  const oldLines = lines(oldShot);
  const newLines = lines(newShot);
  const inOld = new Set(oldLines);
  const inNew = new Set(newLines);

  const spots: Spot[] = [];
  let oldY = 0;
  let newY = 0;
  for (const part of diffArrays(oldLines, newLines)) {
    const count = part.value.length;
    // a few more or fewer blank lines is only spacing, not a change to show
    const other = part.added ? inOld : inNew;
    const spacing = part.value.every((line) => other.has(line));

    if ((part.added || part.removed) && !spacing) {
      let spot = spots.at(-1);
      // changes close to each other are one spot
      if (!spot || newY - spot.newEnd >= 300) {
        spot = { oldTop: oldY, oldEnd: oldY, newTop: newY, newEnd: newY };
        spots.push(spot);
      }
      if (part.removed) spot.oldEnd = oldY += count;
      else spot.newEnd = newY += count;
    } else {
      if (!part.added) oldY += count;
      if (!part.removed) newY += count;
    }
  }
  return spots;
}

// Cut out the changed part of a screenshot. A card or section is cut at its own
// edges. Loose lines get some of what is around them, so you can tell where on
// the page they are.
async function cropToChange(shot: Buffer, first: number, last: number, spot: Spot) {
  const full = await sharp(shot).metadata();
  const card = spot.width !== undefined;
  const space = 24; // around a card

  const tall = Math.min(full.height, card ? last - first + space * 2 : Math.max(320, last - first + 160));
  const wanted = card ? first - space : Math.round((first + last) / 2) - Math.round(tall / 2);
  const top = Math.min(Math.max(0, wanted), full.height - tall);
  const left = card ? Math.max(0, spot.left! - space) : 0;
  const width = card ? Math.min(full.width - left, spot.width! + space * 2) : full.width;

  const image = await sharp(shot)
    .extract({ left, top, width, height: tall })
    .toBuffer();
  return { image, width, height: tall };
}

// For each changed spot, save the old part, the new part and both side by side:
// <name>-before.png, -after.png and -compare.png (numbered when there are more).
export async function saveChangeImages(
  oldShot: Buffer,
  newShot: Buffer,
  folder: string,
  name: string,
  spots: Spot[],
): Promise<string[]> {
  const saved: string[] = [];
  // remove the last run's images, so none are left over
  const ours = new RegExp(`^${name}-(before|after|compare)(-\\d+)?\\.png$`);
  for (const file of await readdir(folder)) {
    if (ours.test(file)) await rm(path.join(folder, file));
  }

  for (const [i, spot] of spots.entries()) {
    const number = spots.length > 1 ? `-${i + 1}` : "";
    const file = (kind: string) => path.join(folder, `${name}-${kind}${number}.png`);

    const left = await cropToChange(oldShot, spot.oldTop, spot.oldEnd, spot);
    const right = await cropToChange(newShot, spot.newTop, spot.newEnd, spot);
    for (const [kind, part] of [["before", left], ["after", right]] as const) {
      await writeFile(file(kind), part.image);
      console.log("Saved", file(kind));
      saved.push(file(kind));
    }
    await makeCompare(left, right, file("compare"));
    saved.push(file("compare"));
  }
  return saved;
}

// Put "before" on the left and "after" on the right, in one image.
type Part = Awaited<ReturnType<typeof cropToChange>>;

async function makeCompare(left: Part, right: Part, out: string) {
  const gap = 40;
  const labelHeight = 90; // space at the top for the words

  const fullWidth = left.width + right.width + gap * 3;
  const fullHeight = Math.max(left.height, right.height) + labelHeight + gap;
  const rightX = left.width + gap * 2; // where the "after" image starts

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
      { input: left.image, left: gap, top: labelHeight },
      { input: right.image, left: rightX, top: labelHeight },
    ])
    .png()
    .toFile(out);

  console.log("Saved", out);
}
