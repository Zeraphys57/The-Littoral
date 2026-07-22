

/**
 * 05 · Ember — golden hour. The fire-kitchen. Brass earns its keep here.
 */
export function Ember() {
  return (
    <section
      id="ember"
      data-tideline="64"
      className="relative min-h-svh px-6 py-[14svh] md:px-16"
      aria-label="Ember, the kitchen"
    >
      <p className="annot ink">golden hour · the fire kindles</p>

      <div className="mt-[6svh] grid grid-cols-12 gap-x-6">
        <div
          data-reveal-media
          className="reveal-frame col-span-12 md:col-span-5 md:-ml-16"
        >
          <img
            src="/images/ember/coals.jpg"
            alt="Snapper over the coals"
            className="w-full object-cover"
            style={{ aspectRatio: "3/4" }}
          />
        </div>

        <div
          data-fade
          className="col-span-12 mt-12 md:col-span-5 md:col-start-8 md:mt-[8svh]"
        >
          <h2 className="font-display ink-strong text-3xl font-medium md:text-4xl">
            Ember
          </h2>
          <p className="ink mt-6 max-w-md text-lg font-light leading-relaxed">
            Marlow Grey cooks what the day-boats land, over coals, at one long
            table.
          </p>

          <ul className="mt-10 max-w-md">
            {[
              "Line-caught snapper, native pepperberry, burnt lemon.",
              "Pipis in brown butter, bread warmed on the coals.",
              "Grilled cos, anchovy, cultured cream.",
            ].map((dish) => (
              <li
                key={dish}
                className="ink border-t border-brass/35 py-4 font-light first:border-t-0 first:pt-0"
              >
                {dish}
              </li>
            ))}
          </ul>

          <p className="ink mt-8 max-w-md font-light italic">
            You’ll smell dinner before you’re called to it.
          </p>
          <p className="annot ink mt-10">
            one seating · 19:30 · the long table · A$140
          </p>

          <p className="ink mt-8 max-w-md font-light leading-relaxed">
            Mornings are simpler — bread at your door, eggs if you want them,
            coffee ground when you are.
          </p>
          <p className="annot ink mt-3">
            breakfast 7–10 · brought to the room · on the house
          </p>
        </div>
      </div>

      <figure data-fade data-fade-self className="mt-16 grid grid-cols-12 gap-x-6">
        <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3">
          <img
            src="/images/ember/table.jpg"
            alt="One long table set outside at golden hour"
            className="w-full object-cover"
            style={{ aspectRatio: "16/9", maxHeight: "60svh", borderRadius: 2 }}
          />
          <figcaption className="annot ink mt-4 text-right">
            one long table · outside when the weather holds
          </figcaption>
        </div>
      </figure>

      <figure data-fade data-fade-self className="mt-[12svh] grid grid-cols-12 gap-x-6">
        <div className="col-span-12 md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-2">
          <img
            src="/images/ember/dish.jpg"
            alt="Beautifully plated coastal seafood dish"
            className="w-full object-cover"
            style={{ aspectRatio: "4/5", borderRadius: 2 }}
          />
          <figcaption className="annot ink mt-4">
            fresh catch · from the bay to the fire
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
