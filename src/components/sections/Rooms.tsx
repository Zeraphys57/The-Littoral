

/**
 * 04 · The Rooms — midday, on a solid oyster ground for the brightest light.
 * Four rooms, one at a time, editorial and asymmetric — image and text swap
 * sides and sizes so nothing reads as a card row. On wide screens with
 * motion allowed, FxDriver pins the section and stacks the panels into one
 * cell for the room-to-room reveal; this DOM is also the mobile and
 * reduced-motion layout as written.
 */

type Room = {
  name: string;
  line: string;
  size: number;
  price: string;
  spec: string;
  detail: string;
  slot: string;
  ratio: string;
  image: string;
};

const ROOMS: Room[] = [
  {
    name: "The Dune Room",
    line: "Ground floor, a gate straight onto the sand, an outdoor shower in a garden of agave and lavender.",
    size: 42,
    price: "420",
    spec: "one queen · ceiling fan · a deep bath",
    detail: "sleeps two · dog basket by the door",
    slot: "the garden gate, open, morning",
    ratio: "4/3",
    image: "/images/rooms/dune.jpg",
  },
  {
    name: "Horizon Suite",
    line: "Top floor, the whole bright bay through the glass, a bath set at the window with the sea beneath it.",
    size: 68,
    price: "680",
    spec: "one king · marble bathroom · brass fittings",
    detail: "sleeps two · top floor · the bath",
    slot: "the bath at the glass, the bay below",
    ratio: "3/4",
    image: "/images/rooms/horizon.jpg",
  },
  {
    name: "The Boathouse",
    line: "A room standing alone on the sand, its own deck, the water under the boards at the top of the tide.",
    size: 55,
    price: "940",
    spec: "one king · a wood-burner · a rowboat at the jetty",
    detail: "sleeps two · standalone · reached by the beach",
    slot: "the boathouse at dusk, lamp on",
    ratio: "4/3",
    image: "/images/rooms/boathouse.jpg",
  },
  {
    name: "Headland Villa",
    line: "Two bedrooms and a pool on the point itself — the reason the house was built where it is.",
    size: 130,
    price: "1,600",
    spec: "two kings · a full kitchen · the pool on the cliff",
    detail: "sleeps four · two bathrooms · the point",
    slot: "the pool, the long view out to sea",
    ratio: "16/10",
    image: "/images/rooms/villa.jpg",
  },
];

export function Rooms() {
  return (
    <section
      id="rooms"
      data-tideline="12"
      className="relative text-abyss"
      aria-label="The rooms"
    >
      <div className="rooms-ground absolute inset-0 bg-oyster" aria-hidden="true" />
      <div className="rooms-wrap relative px-6 py-[13svh] md:px-16">
        <p className="annot text-abyss/55">04 · midday · tide 1.2 m ↑</p>

        <div className="mt-5 grid grid-cols-12 gap-x-6">
          <h2 className="font-display col-span-12 text-4xl font-medium md:col-span-8 md:text-5xl">
            The rooms
          </h2>
          <p className="col-span-12 mt-4 max-w-md text-lg font-light text-abyss/75 md:col-span-4 md:col-start-9 md:mt-2 md:justify-self-end md:text-right">
            Twelve in all, four kinds, every one facing the water.
          </p>
        </div>

        <div id="rooms-track" className="rooms-track mt-[9svh]">
          {ROOMS.map((room, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={room.name}
                className="room-panel grid grid-cols-12 items-end gap-x-6 gap-y-8"
              >
                <div
                  className={
                    "room-media " +
                    (flip
                      ? "col-span-12 md:col-span-5 md:col-start-8"
                      : i === 3
                        ? "col-span-12 md:col-span-7 md:col-start-1"
                        : "col-span-12 md:col-span-6 md:col-start-1")
                  }
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full object-cover"
                    style={{ aspectRatio: room.ratio }}
                  />
                </div>
                <div
                  className={
                    flip
                      ? "col-span-12 md:col-span-5 md:col-start-2 md:row-start-1 md:pb-10"
                      : "col-span-12 md:col-span-4 md:col-start-8 md:pb-10"
                  }
                >
                  <p className="annot text-abyss/50">
                    {String(i + 1).padStart(2, "0")} / 04
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-medium md:text-3xl">
                    {room.name}
                  </h3>
                  <p className="mt-5 max-w-md font-light leading-relaxed text-abyss/85">
                    {room.line}
                  </p>
                  <p className="annot tabular mt-7 text-abyss/70">
                    {room.size}&nbsp;m<sup>2</sup> · from A${room.price} a
                    night
                  </p>
                  <p className="annot mt-1.5 text-abyss/70">{room.spec}</p>
                  <p className="annot mt-1.5 text-abyss/50">{room.detail}</p>
                  <a
                    href="#reserve"
                    className="mt-7 inline-block border-b border-brass pb-0.5 text-sm text-abyss transition-colors hover:text-brass"
                  >
                    Check dates
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
