/**
 * 08 · Staying here — dusk into night. The plain facts a booking needs, kept
 * in the same logbook register as everything else: what every room holds and
 * the terms of a stay. It sits between the gallery and the booking block so
 * the practical reading is done by the time the form is in front of you.
 */

const INCLUDED: string[] = [
  "Linen sheets, a ceiling fan, and hot water you won’t run out of.",
  "Wifi that holds. No television — that was on purpose.",
  "A grinder, beans from the town roaster, milk in the fridge.",
  "Robes, a sunhat, and a torch for the walk down.",
];

const HOUSE: string[] = [
  "A pool on the terrace, and loungers in the shade.",
  "The cellar downstairs — open late, no list to read.",
  "Boards and wetsuits at the gate; a tin boat to borrow.",
  "Parking off the track, and a charger for the car.",
];

const TERMS: { k: string; v: string }[] = [
  { k: "nights", v: "Two at least; three across the holidays." },
  { k: "breakfast", v: "On the house — bread, eggs, the good jam — from seven." },
  { k: "to hold it", v: "Half holds the room; the balance on the day." },
  { k: "plans change", v: "Cancel free up to a fortnight out." },
  { k: "the dogs", v: "A$40 the stay, one to a room — on the floor, not the bed." },
];

export function Staying() {
  return (
    <section
      id="staying"
      data-tideline="88"
      className="relative min-h-svh px-6 py-[15svh] md:px-16"
      aria-label="Staying here"
    >
      <p data-reveal-label className="annot ink">
        nightfall approaches · the resort rests
      </p>

      <div data-plx="3" className="mt-[6svh] grid grid-cols-12 gap-x-6 gap-y-12">
        <div data-fade className="col-span-12 md:col-span-4">
          <h2
            data-reveal-head
            className="font-display ink-strong text-3xl font-medium md:text-4xl"
          >
            Staying here
          </h2>
          <p className="ink mt-6 max-w-sm text-lg font-light leading-relaxed">
            The plain part of it — what every room holds, and how a booking
            works. Nothing here to catch you out.
          </p>
          <p className="annot ink mt-10">
            twelve rooms · from A$420 · sleeps two to four
          </p>
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <div className="grid grid-cols-1 gap-x-10 gap-y-11 sm:grid-cols-2">
            <div className="space-y-11">
              <div>
                <p data-reveal-label className="annot ink mb-1">in every room</p>
                <ul data-stagger>
                  {INCLUDED.map((line) => (
                    <li
                      key={line}
                      className="ink border-t border-brass/30 py-3.5 font-light leading-relaxed first:border-t-0 first:pt-0"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p data-reveal-label className="annot ink mb-1">the house</p>
                <ul data-stagger>
                  {HOUSE.map((line) => (
                    <li
                      key={line}
                      className="ink border-t border-brass/30 py-3.5 font-light leading-relaxed first:border-t-0 first:pt-0"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p data-reveal-label className="annot ink mb-1">the terms</p>
              <dl data-stagger>
                {TERMS.map((t) => (
                  <div
                    key={t.k}
                    className="border-t border-brass/30 py-3.5 first:border-t-0 first:pt-0"
                  >
                    <dt className="annot ink">{t.k}</dt>
                    <dd className="ink mt-1 font-light leading-relaxed">
                      {t.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
