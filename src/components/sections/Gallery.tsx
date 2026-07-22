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
      className="relative min-h-svh px-6 py-[14svh] md:px-16"
      aria-label="Gallery"
    >
      <p data-reveal-label className="annot ink">
        twilight moments · echoes of the day
      </p>

      <div data-fade className="mt-[5svh] grid grid-cols-12 gap-x-6 gap-y-10">
        <h2
          data-reveal-head
          className="font-display col-span-12 text-3xl font-medium text-foam md:col-span-3 md:text-4xl"
        >
          Seen from here
        </h2>
        <GalleryStage />
      </div>
    </section>
  );
}
