import { GalleryStage } from "./GalleryStage";

/**
 * 07 · Gallery — dusk. A pinned horizontal scroll: the section holds while the
 * frames glide sideways (FxDriver, md+ · no-preference). The label and heading
 * sit above the track so they stay put through the pin; below md and under
 * reduced motion the track falls back to a native swipe carousel.
 */
export function Gallery() {
  return (
    <section
      id="gallery"
      data-tideline="82"
      className="relative min-h-svh overflow-hidden py-[14svh]"
      aria-label="Gallery"
    >
      <div className="px-6 md:px-16">
        <p data-reveal-label className="annot ink">
          twilight moments · echoes of the day
        </p>
        <h2
          data-reveal-head
          className="font-display mt-5 font-medium leading-[0.95] tracking-[-0.02em] text-foam text-[clamp(2.25rem,6vw,4rem)]"
        >
          Seen from{" "}
          <span className="font-serif italic font-normal text-brass">here</span>
        </h2>
      </div>

      <div className="mt-[7svh]">
        <GalleryStage />
      </div>
    </section>
  );
}
