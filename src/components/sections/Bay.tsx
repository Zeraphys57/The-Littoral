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
      <p data-reveal-label className="annot ink">sunlit bay · clear waters</p>

      <div className="mt-[6svh] grid grid-cols-12 items-start gap-x-6">
        <div
          data-plx="-3"
          className="col-span-12 md:col-span-4 md:col-start-1 md:pt-[6svh]"
        >
          <h2
            data-reveal-head
            className="font-display ink-strong text-3xl font-medium md:text-4xl"
          >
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
          <div className="ink mt-12 max-w-md">
            <p className="annot mb-3">getting here</p>
            <ul className="space-y-2.5 text-sm font-light leading-relaxed">
              <li>Two hours south of Sydney, the last half of it along the coast.</li>
              <li>
                Forty minutes from the regional airfield — send us the flight
                and a car will be waiting.
              </li>
              <li>Leave it off the headland track; nothing here is a drive away.</li>
              <li>
                One bar on the deck, none on the beach — which suits most people
                by the second day.
              </li>
            </ul>
          </div>
        </div>

        <div
          data-plx="6"
          className="col-span-12 mt-14 md:col-span-7 md:col-start-6 md:-mr-16 md:mt-0"
        >
          <BayChart />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-6">
        <figure data-reveal-media className="col-span-12 md:col-span-6">
          <div className="reveal-frame">
            <img
              src="/images/bay/headland.jpg"
              alt="The headland seen from the water at first light"
              className="w-full object-cover"
              style={{ aspectRatio: "4/3", borderRadius: 2 }}
            />
          </div>
          <figcaption className="annot ink mt-3">
            the headland, from the water
          </figcaption>
        </figure>
        <figure
          data-reveal-media
          data-reveal-delay="0.12"
          className="col-span-12 md:col-span-6"
        >
          <div className="reveal-frame">
            <img
              src="/images/bay/pools.jpg"
              alt="Bare rock pools on wet stone at low tide"
              className="w-full object-cover"
              style={{ aspectRatio: "4/3", borderRadius: 2 }}
            />
          </div>
          <figcaption className="annot ink mt-3">
            the rock pools, bare at low water
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
