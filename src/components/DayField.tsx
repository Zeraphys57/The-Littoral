/**
 * The DOM sky/ground layer. Sits behind the transparent canvas; carries the
 * whole visual when WebGL is off (reduced motion / low power). The CSS vars
 * it reads are written by the light engine as you scroll.
 */
export function DayField() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0"
      style={{
        background:
          "linear-gradient(to bottom, var(--day-sky) 0%, var(--day-sky) 40%, var(--day-shallow) 55%, var(--day-deep) 76%, var(--day-deep) 100%)",
      }}
    />
  );
}
