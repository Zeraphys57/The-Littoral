"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * M4 — the section transitions and reveals, in one place like TideLineDriver.
 * Every effect lives inside a gsap.matchMedia scope: under reduced motion
 * (and under 768px for the pinned rooms) none of this runs, no element is
 * ever hidden, and the plain M3 layout stands as the complete fallback.
 *
 * Creation order matters: the rooms pin is created before any trigger that
 * sits below it in the document, so ScrollTrigger folds the pin distance
 * into their start/end positions on refresh.
 */
export function FxDriver() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    // 04 · The Rooms — pinned sequence, one room at a time. Wide screens
    // only: on mobile the editorial stack scrolls plainly (§7).
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
      () => {
        const section = document.getElementById("rooms");
        const track = document.getElementById("rooms-track");
        const panels = track
          ? gsap.utils.toArray<HTMLElement>(".room-panel", track)
          : [];
        if (!section || !track || panels.length < 2) return;

        section.classList.add("rooms-pinned");
        track.classList.add("is-stacked");
        // stacked panels overlap — only the visible room may take the click
        gsap.set(panels.slice(1), { autoAlpha: 0, pointerEvents: "none" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=" + panels.length * 85 + "%",
            pin: true,
            scrub: true,
            anticipatePin: 1,
          },
        });

        panels.forEach((panel, i) => {
          if (i === panels.length - 1) return;
          const at = i + 0.62;
          tl.to(
            panel,
            { autoAlpha: 0, yPercent: -3, duration: 0.32, ease: "power1.in" },
            at,
          )
            .set(panel, { pointerEvents: "none" }, at + 0.32)
            .fromTo(
              panels[i + 1],
              { autoAlpha: 0, yPercent: 4 },
              { autoAlpha: 1, yPercent: 0, duration: 0.42, ease: "power1.out" },
              at + 0.2,
            )
            .set(panels[i + 1], { pointerEvents: "auto" }, at + 0.62);
        });
        // dwell on the villa before the pin releases
        tl.to({}, { duration: 0.55 });

        return () => {
          section.classList.remove("rooms-pinned");
          track.classList.remove("is-stacked");
        };
      },
    );

    // 07 · Gallery — Pinned horizontal scroll. Wide screens only.
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
      () => {
        const section = document.getElementById("gallery");
        const track = document.getElementById("gallery-track");
        if (!section || !track) return;

        // pinned mode owns the horizontal motion; drop the native scroll/snap
        // fallback (which carries mobile + reduced motion) while it's live
        const scroller = track.parentElement;
        scroller?.classList.add("gallery-hpin");

        const getScrollAmount = () => {
          const trackWidth = track.scrollWidth;
          // max horizontal travel, leaving ~15vw of breathing room at the end
          return -(trackWidth - window.innerWidth + window.innerWidth * 0.15);
        };

        const images = gsap.utils.toArray<HTMLElement>(".gallery-img", track);
        // a little overscan so the images can parallax without baring an edge
        gsap.set(images, { scale: 1.2 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "center center",
            end: () => `+=${getScrollAmount() * -1}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Translate the track horizontally
        tl.to(track, {
          x: getScrollAmount,
          ease: "none",
        });

        // Add subtle parallax to the images inside the track as it scrolls
        images.forEach((img) => {
          gsap.set(img, { xPercent: -7 });
          tl.to(
            img,
            {
              xPercent: 7,
              ease: "none",
            },
            0,
          );
        });

        return () => scroller?.classList.remove("gallery-hpin");
      },
    );

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Unified section reveal (AYANA-style): content lifts and fades in as
      // each section crosses into view, rising out of the day-lit field so the
      // colour behind it carries continuously from one section into the next.
      // The hidden state is set here in JS, so no-JS and reduced motion always
      // show everything (§10). data-fade staggers a box's children; add
      // data-fade-self to fade the element itself as one unit.
      document.querySelectorAll<HTMLElement>("[data-fade]").forEach((box) => {
        const items = box.hasAttribute("data-fade-self")
          ? [box]
          : (Array.from(box.children) as HTMLElement[]).filter(
              // headings, photos and stagger-lists carry their own reveal
              (c) =>
                !c.hasAttribute("data-reveal-head") &&
                !c.hasAttribute("data-reveal-media") &&
                !c.hasAttribute("data-stagger"),
            );
        if (!items.length) return;
        gsap.set(items, { autoAlpha: 0, y: 50 });
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          // signature ease: a long, luxurious deceleration (Premium/Fluid) so
          // content settles like water finding its level rather than snapping in
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: box, start: "top 82%", once: true },
        });
      });

      // Editorial media unveil (the AYANA move) — the secondary motion layer.
      // Each photo rises and fades while a slow ken-burns scale settles it into
      // its frame; the .reveal-frame clips the overscan so nothing spills past
      // the image, and the picture leads its section's text by a beat. Hidden
      // state is JS-set, so no-JS / reduced motion always show the still photo.
      document
        .querySelectorAll<HTMLElement>("[data-reveal-media]")
        .forEach((el) => {
          const img = el.querySelector<HTMLElement>("img");
          const delay = parseFloat(el.dataset.revealDelay ?? "0");
          gsap.set(el, { autoAlpha: 0, y: 64 });
          if (img) gsap.set(img, { scale: 1.24, transformOrigin: "50% 50%" });
          const tl = gsap.timeline({
            delay,
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          });
          tl.to(el, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out" }, 0);
          if (img) {
            // settle a beat longer than the frame (follow-through) but keep a
            // little overscan so the photo has room to drift inside the clip
            tl.to(img, { scale: 1.14, duration: 1.9, ease: "expo.out" }, 0);
            // …then the photo glides against the scroll within its frame — a
            // contained parallax that gives the section-to-section handoff depth
            gsap.fromTo(
              img,
              { yPercent: 5 },
              {
                yPercent: -5,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        });

      // List / detail rows cascade in one after another — the secondary motion
      // that gives a block of copy life instead of arriving as one slab. Tight
      // stagger, well under the ~400ms budget so it never drags.
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((box) => {
        const rows = Array.from(box.children) as HTMLElement[];
        if (!rows.length) return;
        gsap.set(rows, { autoAlpha: 0, y: 24 });
        gsap.to(rows, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: box, start: "top 85%", once: true },
        });
      });

      // Section labels — the little logbook line that opens each section is
      // drawn on left-to-right like a pen stroke, firing first so the section
      // announces itself before the heading rises. clipPath only (no DOM
      // change), so it's safe even on the client-rendered sections.
      document
        .querySelectorAll<HTMLElement>("[data-reveal-label]")
        .forEach((el) => {
          gsap.set(el, {
            clipPath: "inset(-0.15em 100% -0.15em 0)",
            autoAlpha: 0,
          });
          gsap.to(el, {
            clipPath: "inset(-0.15em 0% -0.15em 0)",
            autoAlpha: 1,
            duration: 1.0,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

      // Section headings rise from behind their own baseline — a masked lift,
      // the same device as the Arrival lines, so headings read as authored, not
      // faded. The wrapping span is created here (not in the markup) and only
      // on the static sections, so it never fights a React re-render.
      document
        .querySelectorAll<HTMLElement>("[data-reveal-head]")
        .forEach((el) => {
          const inner = document.createElement("span");
          inner.style.display = "inline-block";
          inner.style.willChange = "transform";
          while (el.firstChild) inner.appendChild(el.firstChild);
          el.appendChild(inner);
          el.style.display = "block";
          el.style.overflow = "clip";
          el.style.paddingBlockEnd = "0.14em";
          el.style.marginBlockEnd = "-0.14em";
          gsap.set(inner, { yPercent: 120 });
          gsap.to(inner, {
            yPercent: 0,
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });

      // 02 · Arrival — line-by-line masked reveal, timed to scroll
      document
        .querySelectorAll<HTMLElement>("[data-reveal-lines]")
        .forEach((box) => {
          const lines = box.querySelectorAll<HTMLElement>(".rl-i");
          if (!lines.length) return;
          gsap.fromTo(
            lines,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 0.6,
              stagger: 0.3,
              ease: "none",
              scrollTrigger: {
                trigger: box,
                start: "top 82%",
                end: "top 44%",
                scrub: true,
              },
            },
          );
        });

      // the one serif quote settles in once, a beat after its lines
      document.querySelectorAll<HTMLElement>('[data-fx="quote"]').forEach((q) => {
        gsap.from(q, {
          autoAlpha: 0,
          y: 26,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: q, start: "top 78%", once: true },
        });
      });

      // 03 · The Bay — isobaths draw on, shallow water first
      const iso = gsap.utils.toArray<SVGPathElement>(".isobath");
      if (iso.length) {
        gsap.set(iso, { strokeDasharray: "1 1", strokeDashoffset: 1 });
        gsap.to(iso, {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: "#bay .sheet",
            start: "top 88%",
            end: "top 28%",
            scrub: true,
          },
        });
      }

      // parallax layers — anything carrying data-plx drifts ±n% of its own
      // height while its section crosses the viewport
      document.querySelectorAll<HTMLElement>("[data-plx]").forEach((el) => {
        const v = parseFloat(el.dataset.plx ?? "0");
        if (!v) return;
        gsap.fromTo(
          el,
          { yPercent: v },
          {
            yPercent: -v,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // 04 · The Rooms — the oyster ground wipes in from the top edge, so
      // the pale field meets the dark water along a moving line. Range is
      // set so text never sits on the unrevealed strip (§8, AA at all times).
      const ground = document.querySelector<HTMLElement>(".rooms-ground");
      if (ground) {
        gsap.fromTo(
          ground,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: "#rooms",
              start: "top 98%",
              end: "top 45%",
              scrub: true,
            },
          },
        );
      }

      // 06 · The Day — the timed list surfaces row by row, once
      const rows = gsap.utils.toArray<HTMLElement>(".day-moment");
      if (rows.length) {
        gsap.from(rows, {
          autoAlpha: 0,
          y: 22,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rows[0].closest("ol"),
            start: "top 74%",
            once: true,
          },
        });
      }
    });

    // The pin spacer and the stacked rooms track change the document's
    // height after everything above has measured — re-measure it all.
    ScrollTrigger.refresh();

    return () => mm.revert();
  }, []);

  return null;
}
