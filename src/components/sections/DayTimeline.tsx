/**
 * 06 · The Day — golden hour tipping to dusk. A genuine sequence, so a timed
 * list is the honest structure (§5). Times in tabular figures; two of them belong
 * to the tide and the dark, not the clock — that's the point of the place.
 */

const MOMENTS: { time: string; line: string }[] = [
  { time: "06:12", line: "The line-up, with someone who knows the break." },
  { time: "low tide", line: "Walk out to the pools while they’re bare." },
  { time: "14:30", line: "Around the cape under sail, home on the afternoon breeze." },
  {
    time: "after dark",
    line: "The pool to yourself, and a swim under the stars.",
  },
  { time: "21:30", line: "The cellar: twelve seats, six wines, no list." },
];

export function DayTimeline() {
  return (
    <section
      id="day"
      data-tideline="76"
      className="relative min-h-svh px-6 py-[15svh] md:px-16"
      aria-label="A day here"
    >
      <p className="annot ink">fading light · the day winds down</p>

      <div className="mt-[6svh] grid grid-cols-12 gap-x-6">
        <h2 className="font-display ink-strong col-span-12 text-3xl font-medium md:col-span-3 md:text-4xl">
          A day here
        </h2>

        <ol
          className="scrim-sky col-span-12 mt-10 px-7 py-2 md:col-span-7 md:col-start-5 md:mt-1"
          style={{ borderRadius: 2 }}
        >
          {MOMENTS.map((m) => (
            <li
              key={m.time + m.line}
              className="day-moment grid grid-cols-[6.5rem_1fr] items-baseline gap-6 border-t py-6 first:border-t-0 md:grid-cols-[8rem_1fr]"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--annot-ink) 25%, transparent)",
              }}
            >
              <span className="annot ink tabular">{m.time}</span>
              <p className="ink text-lg font-light leading-relaxed">{m.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
