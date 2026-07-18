"use client";

import { useState } from "react";

/**
 * Footer — night. The tide-line settles at the base of the page. One honest
 * newsletter field, location, hours, quiet credits.
 */
export function Footer() {
  const [joined, setJoined] = useState(false);

  return (
    <footer
      data-tideline="92"
      className="relative px-6 pb-24 pt-[12svh] md:px-16"
      aria-label="Footer"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <form
          className="col-span-12 md:col-span-4"
          aria-label="Newsletter"
          onSubmit={(e) => {
            e.preventDefault();
            setJoined(true);
          }}
        >
          <p className="annot text-rope">tides &amp; dates, once a month</p>
          <div className="mt-4 flex max-w-sm gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="your@email"
              className="field-input flex-1"
            />
            <button
              type="submit"
              className="border border-brass px-5 py-2.5 text-sm text-oyster transition-colors hover:bg-brass hover:text-abyss active:translate-y-px"
              style={{ borderRadius: 2 }}
            >
              Add me
            </button>
          </div>
          <p className="annot mt-3 text-rope/80" role="status">
            {joined ? "you’re on the list — one email a month, that’s all" : "no more than that, ever"}
          </p>
        </form>

        <div className="annot col-span-6 space-y-2 text-rope md:col-span-3 md:col-start-6">
          <p className="text-oyster/70">the house</p>
          <p>1 Headland Track, Ondine Bay</p>
          <p className="tabular">reception open 7–11 &amp; 4–9</p>
          <p className="tabular">check-in from 14:00 · out by 11:00</p>
        </div>

        <div className="annot col-span-6 space-y-2 text-rope md:col-span-3 md:col-start-10">
          <p className="text-oyster/70">elsewhere</p>
          <p>
            <a
              href="https://instagram.com"
              rel="noreferrer noopener"
              target="_blank"
              className="transition-colors hover:text-brass"
            >
              instagram
            </a>
          </p>
          <p>
            <a
              href="mailto:stay@thelittoral.au"
              className="transition-colors hover:text-brass"
            >
              stay@thelittoral.au
            </a>
          </p>
          <p className="tabular">+61 2 4200 1212</p>
        </div>
      </div>

      <div className="mt-[10svh] flex flex-wrap items-end justify-between gap-6">
        <p className="font-display text-xl font-bold tracking-wordmark text-oyster">
          THE&nbsp;LITTORAL
        </p>
        <p className="annot tabular text-rope">
          Ondine Bay · 34°28′ S · 150°54′ E · tide 0.2 m ↓ · ◐
        </p>
        <p className="annot text-rope/70">
          built low, 2019 · © {new Date().getFullYear()} the littoral
        </p>
      </div>
    </footer>
  );
}
