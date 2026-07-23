"use client";

import { GALLERY_FRAMES } from "./frames";

export function GalleryStage() {
  return (
    <div className="w-full overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pl-6 md:pl-0 pr-6 md:pr-[15vw]">
      <div id="gallery-track" className="flex gap-6 md:gap-12 w-max">
        {GALLERY_FRAMES.map((frame, i) => (
          <div 
            key={i} 
            className="gallery-panel group relative w-[85vw] md:w-[45vw] lg:w-[40vw] flex-shrink-0 cursor-pointer snap-center md:snap-none"
          >
            <div className="overflow-hidden rounded-sm w-full bg-tide/20" style={{ aspectRatio: "3/2" }}>
              <img
                src={`/images/gallery/${frame.file}.jpg`}
                alt={frame.slot}
                className="gallery-img h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                style={{ transformOrigin: "center" }}
              />
            </div>
            <div className="mt-5 px-1 flex justify-between">
              <p className="annot text-rope transition-colors duration-500 group-hover:text-brass" aria-live="polite">
                {frame.slot}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
