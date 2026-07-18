/**
 * Logbook values that ride the tide-line. One semidiurnal-feeling tide cycle
 * mapped across the page's day: low before dawn, high early afternoon,
 * falling again through the night.
 */

export type TideReading = {
  /** Height in metres, one decimal. */
  height: number;
  /** true = flooding (rising). */
  rising: boolean;
  /** Formatted, e.g. "TIDE 0.4 M ↑". */
  label: string;
};

export function tideAt(progress: number): TideReading {
  const p = Math.min(1, Math.max(0, progress));
  // 0.2 m at the top of the page, peaking 1.4 m around midday-golden,
  // back down to 0.2 m at night.
  const h = 0.8 + 0.6 * Math.sin(p * Math.PI * 2 - Math.PI / 2);
  const rising = Math.cos(p * Math.PI * 2 - Math.PI / 2) >= 0;
  const height = Math.round(h * 10) / 10;
  return {
    height,
    rising,
    label: `TIDE ${height.toFixed(1)} M ${rising ? "↑" : "↓"}`,
  };
}

/** Fixed for the visit — a moon phase doesn't change over one day. */
export const MOON_GLYPH = "◐"; // ◐ first quarter
export const COORDINATES = "34°28′ S · 150°54′ E";
