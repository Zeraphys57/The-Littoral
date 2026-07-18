/**
 * A faint scatter of stars above the horizon for the Reserve close (§5·08).
 * Fixed positions (no render-time randomness — SSR-stable); SectionFx fades
 * them in as night settles. Under reduced motion CSS shows them statically.
 */

// x%, y%, opacity, size(px)
const STARS: [number, number, number, number][] = [
  [4, 6, 0.5, 1], [9, 21, 0.3, 1], [14, 9, 0.6, 1.5], [19, 30, 0.25, 1],
  [23, 14, 0.45, 1], [28, 4, 0.35, 1], [33, 24, 0.5, 1], [38, 11, 0.3, 1.5],
  [43, 33, 0.4, 1], [48, 7, 0.55, 1], [52, 19, 0.3, 1], [57, 27, 0.45, 1.5],
  [62, 5, 0.35, 1], [67, 16, 0.5, 1], [71, 31, 0.28, 1], [76, 10, 0.6, 1.5],
  [81, 23, 0.35, 1], [85, 3, 0.45, 1], [89, 17, 0.3, 1], [93, 28, 0.5, 1],
  [96, 8, 0.4, 1.5], [7, 36, 0.22, 1], [31, 38, 0.26, 1], [59, 37, 0.24, 1],
  [78, 39, 0.28, 1], [16, 40, 0.2, 1], [45, 41, 0.22, 1], [91, 41, 0.25, 1],
];

export function Stars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[44svh]">
      {STARS.map(([x, y, o, s], i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-oyster"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: s,
            height: s,
            opacity: 0,
            ["--star-o" as string]: o,
          }}
        />
      ))}
    </div>
  );
}
