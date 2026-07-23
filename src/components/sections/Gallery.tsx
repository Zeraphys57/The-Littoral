import { GalleryStage } from "./GalleryStage";

/**
 * 07 · Gallery — dusk. Six frames, one at a time, the displacement
 * transition between them (§5). Brass glints like lamplight in the
 * painted placeholders until photography lands.
 */
export function Gallery() {
  return (
    <section
      id="gallery"
      data-tideline="82"
      className="relative min-h-svh py-[14svh] overflow-hidden"
      aria-label="Gallery"
    >
      <div className="px-6 md:px-16 mb-[10svh]">
        <p data-reveal-label className="annot ink">
          twilight moments · echoes of the day
        </p>
      </div>

      <div
        data-fade
        className="grid grid-cols-12 gap-x-6 gap-y-10 px-0 md:px-16"
      >
        <h2
          data-reveal-head
          className="font-display col-span-12 px-6 md:px-0 text-3xl font-medium text-foam md:col-span-3 md:text-4xl"
        >
          Seen from here
        </h2>
        <div className="col-span-12 md:col-span-9 w-full">
          <GalleryStage />
        </div>
      </div>
    </section>
  );
}
