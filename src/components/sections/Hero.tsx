import { HeroFrames } from "./HeroFrames";

/**
 * 01 · Hero — dawn. The water fills the frame; the tide-line at 55svh is the
 * sea horizon; the wordmark stands on it, off-centre.
 *
 * HERO_FRAME_COUNT: if real footage lands later as a frame sequence at
 * /frames/hero/0001.webp … NNNN.webp, set the count here — nothing else
 * changes. While the folder is empty (or any frame fails to load) the
 * shader/gradient renders instead. Never broken (§10).
 */
export const HERO_FRAME_COUNT = 0;

export function Hero() {
  return (
    <section id="hero" className="relative min-h-svh" aria-label="The Littoral">
      {HERO_FRAME_COUNT > 0 && <HeroFrames count={HERO_FRAME_COUNT} />}

      {/* chart annotation — section index · time of day · tide */}
      <div className="absolute right-6 top-[13svh] text-right md:right-16 md:top-24">
        <p className="annot text-abyss/55">
          dawn awakens · the tide stirs
        </p>
      </div>

      {/* wordmark standing on the horizon */}
      <header
        className="absolute inset-x-6 md:inset-x-16"
        style={{ bottom: "calc(45svh + 3rem)" }}
      >
        <h1 className="font-display ink-strong wordmark-h1 font-bold">
          THE&nbsp;LITTORAL
        </h1>
        <p className="ink mt-5 max-w-md text-lg font-light md:text-xl">
          A house on the edge of the tide.
        </p>
      </header>

      {/* scroll cue, over the water */}
      <div className="absolute bottom-9 left-6 flex items-center gap-4 md:left-16">
        <span className="scroll-cue block h-10 w-px bg-oyster/60" />
        <p className="annot text-oyster/75">scroll — the day begins</p>
      </div>
    </section>
  );
}
