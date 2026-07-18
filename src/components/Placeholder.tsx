/**
 * Palette-true image placeholder (§10). No grey boxes, no stock: each empty
 * frame is a small seascape in the site's own water tones — a horizon line,
 * a quiet glow, faint ruled lines — with an honest label naming the
 * photograph that will land in the slot. Slots and licences are tracked in
 * /public/images/manifest.md.
 */
export function Placeholder({
  label,
  ratio = "4/5",
  tone = "tide",
  className = "",
}: {
  label: string;
  ratio?: string;
  tone?: "tide" | "deep" | "oyster";
  className?: string;
}) {
  const field =
    tone === "oyster"
      ? "linear-gradient(180deg, #EBE6D8 0%, #E4DED0 54%, #D6CEBC 100%)"
      : tone === "deep"
        ? "linear-gradient(180deg, #2A3A44 0%, #24323B 54%, #0B2027 100%)"
        : "linear-gradient(180deg, #2C5E6B 0%, #173F4C 54%, #10313C 100%)";
  const glow =
    tone === "oyster"
      ? "radial-gradient(ellipse 55% 38% at 50% 54%, rgba(185,138,75,0.16), transparent 70%)"
      : tone === "deep"
        ? "radial-gradient(ellipse 55% 38% at 62% 54%, rgba(185,138,75,0.20), transparent 70%)"
        : "radial-gradient(ellipse 55% 38% at 38% 54%, rgba(246,237,216,0.16), transparent 70%)";
  const horizon =
    tone === "oyster" ? "rgba(11, 32, 39, 0.18)" : "rgba(228, 222, 208, 0.22)";
  const rule =
    tone === "oyster" ? "rgba(11, 32, 39, 0.07)" : "rgba(228, 222, 208, 0.07)";
  const ink = tone === "oyster" ? "text-abyss/55" : "text-oyster/60";

  return (
    <figure
      role="img"
      aria-label={`Image slot: ${label}`}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, backgroundImage: field }}
    >
      {/* the glow on the water, then the horizon it hangs from */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: glow }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0"
        style={{ top: "54%", height: 1, backgroundColor: horizon }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(174deg, transparent 0 34px, ${rule} 34px 35px)`,
        }}
      />
      <figcaption
        className={`annot absolute bottom-4 left-4 right-4 ${ink}`}
        style={{ letterSpacing: "0.1em" }}
      >
        {label}
      </figcaption>
    </figure>
  );
}
