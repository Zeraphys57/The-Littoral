import { BayChart } from "./BayChart";

/**
 * 03 · The Bay — late morning. Sense of place; the chart motif at its most
 * literal. Text left, the chart sheet bleeding off the right edge.
 */
export function Bay() {
  return (
    <section
      id="bay"
      data-tideline="88"
      className="relative min-h-svh px-6 py-[14svh] md:px-16"
      aria-label="The bay"
    >
      <p className="annot ink">03 · late morning · tide 0.8 m ↑</p>

      <div className="mt-[6svh] grid grid-cols-12 items-start gap-x-6">
        <div
          data-plx="-3"
          className="col-span-12 md:col-span-4 md:col-start-1 md:pt-[6svh]"
        >
          <h2 className="font-display ink-strong text-3xl font-medium md:text-4xl">
            The bay
          </h2>
          <div className="ink mt-7 max-w-md space-y-5 text-base font-light leading-relaxed md:text-lg">
            <p>
              The house stands on the last high ground before the cape. Below
              it, a crescent of sand a kilometre long, walkable end to end at
              low water.
            </p>
            <p>
              Twice a day the sea pulls back and hands over the rock pools —
              warm as a bath by mid-afternoon, gone again by dark.
            </p>
          </div>
          <div className="annot ink mt-12">
            <p>48 min from the airfield</p>
            <p className="mt-1.5">gravel road, the last 6 km</p>
          </div>
        </div>

        <div
          data-plx="6"
          className="col-span-12 mt-14 md:col-span-7 md:col-start-6 md:-mr-16 md:mt-0"
        >
          <BayChart />
        </div>
      </div>
    </section>
  );
}
