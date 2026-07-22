/**
 * 02 · Arrival — morning. The brand statement. Three lines of voice, one
 * serif pull-quote set a degree off the grid, low over the water.
 */
export function Arrival() {
  return (
    <section
      id="arrival"
      data-tideline="20"
      className="relative min-h-svh px-6 pb-[14svh] pt-[26svh] md:px-16"
      aria-label="Arrival"
    >
      <p className="annot ink">morning light · the coastal breeze</p>

      <div className="mt-[6svh] grid grid-cols-12 gap-x-6">
        <div
          data-reveal-lines
          className="col-span-12 md:col-span-8 lg:col-span-7"
        >
          <h2
            className="font-display ink-strong font-medium"
            style={{
              fontSize: "clamp(1.75rem, 3.6vw, 3.4rem)",
              lineHeight: 1.22,
              letterSpacing: "-0.01em",
              textWrap: "balance",
            }}
          >
            <span className="rl">
              <span className="rl-i">Twelve rooms on a headland,</span>
            </span>
            <span className="rl">
              <span className="rl-i">above a bay that empties twice a day.</span>
            </span>
          </h2>
          <p className="ink mt-8 max-w-xl text-lg font-light leading-relaxed md:text-xl">
            <span className="rl">
              <span className="rl-i">
                The kitchen cooks over coals. The dogs are welcome on the sand.
              </span>
            </span>
            <span className="rl">
              <span className="rl-i">
                There is no schedule here, only the tide and the light.
              </span>
            </span>
          </p>
          <p className="ink mt-7 max-w-md text-base font-light leading-relaxed">
            A small coastal hotel — twelve rooms, one fire-kitchen, and a mile
            of sand at the door.
          </p>
        </div>

        <figure
          data-fx="quote"
          className="col-span-11 col-start-2 mt-20 -rotate-1 md:col-span-4 md:col-start-9 md:mt-[24svh]"
        >
          <div className="scrim-deep p-7" style={{ borderRadius: 2 }}>
            <blockquote
              className="font-serif text-2xl italic leading-snug text-oyster md:text-[1.7rem]"
              style={{ textIndent: "-0.45em", fontWeight: 420 }}
            >
              “We built it low, so the sea always wins the view.”
            </blockquote>
            <figcaption className="annot mt-5 text-oyster/60">
              the building notes, 2019
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
