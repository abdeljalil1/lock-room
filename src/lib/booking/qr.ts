/**
 * Decorative ticket QR.
 *
 * Not a real QR code — a deterministic 25×25 pattern with the three finder
 * squares, so the ticket reads as a ticket. Seeded so every render is
 * identical (and therefore SSR-safe), and computed once at module load rather
 * than on every render.
 *
 * Swap for a real encoder when tickets need to be scannable; the component
 * only needs a path string.
 */
const SIZE = 25;

function buildPath(): string {
  let path = "";
  let seed = 7;

  // Lehmer / Park-Miller PRNG — small, deterministic, no dependency.
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const finder = (x: number, y: number) =>
    `M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}h5v5h-5z M${x + 2} ${y + 2}h3v3h-3z`;

  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      const inFinder =
        (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
      if (!inFinder && next() > 0.55) path += `M${x} ${y}h1v1h-1z`;
    }
  }

  return path + finder(0, 0) + finder(18, 0) + finder(0, 18);
}

export const QR_PATH = buildPath();
export const QR_VIEWBOX = `0 0 ${SIZE} ${SIZE}`;
