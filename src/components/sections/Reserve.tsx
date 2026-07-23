"use client";

import { useEffect, useState } from "react";
import { Stars } from "./Stars";

/**
 * 08 · Reserve — dusk into night. A clean booking block with one primary
 * action, consistent label, fully keyboard-operable native controls. No
 * live availability (§5) — submitting composes a mail to the house with
 * the chosen dates, so the action is real without a backend.
 */
export function Reserve() {
  const [sent, setSent] = useState(false);
  const [arrive, setArrive] = useState("");
  // set after mount so the prerendered HTML never disagrees with the client
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  return (
    <section
      id="reserve"
      data-tideline="50"
      className="relative min-h-svh px-6 py-[16svh] md:px-16"
      aria-label="Reserve"
    >
      <Stars />
      <p data-reveal-label className="annot ink">under the stars · secure your stay</p>

      <div
        data-fade
        data-plx="2"
        className="mt-[6svh] grid grid-cols-12 gap-x-6 gap-y-14"
      >
        <div className="col-span-12 md:col-span-5">
          <h2
            className="font-display font-medium text-foam"
            style={{ fontSize: "clamp(1.9rem, 3vw, 3rem)", lineHeight: 1.2 }}
          >
            Twelve rooms fill quickly in summer.
          </h2>
          <p className="mt-5 text-lg font-light text-oyster/85">
            Tell us your dates.
          </p>

          <div className="annot mt-14 space-y-2 text-rope">
            <p>
              <a
                href="mailto:stay@thelittoral.au"
                className="link-underline text-oyster/80 transition-colors hover:text-brass"
              >
                stay@thelittoral.au
              </a>
            </p>
            <p className="tabular">+61 2 4200 1212</p>
            <p>1 Headland Track, Ondine Bay</p>
          </div>
        </div>

        <form
          className="col-span-12 border border-rope/25 bg-abyss/70 p-8 md:col-span-6 md:col-start-7 md:p-10"
          style={{ borderRadius: 2 }}
          aria-label="Check dates"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const subject = `Dates — ${f.get("arrive")} to ${f.get("leave")}`;
            const body = [
              `Arrive: ${f.get("arrive")}`,
              `Leave: ${f.get("leave")}`,
              `Guests: ${f.get("guests")}`,
              `Room: ${f.get("room")}`,
            ].join("\n");
            window.location.href = `mailto:stay@thelittoral.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            setSent(true);
          }}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field label="arrive" id="arrive">
              <input
                type="date"
                id="arrive"
                name="arrive"
                required
                min={today || undefined}
                onChange={(e) => setArrive(e.target.value)}
                className="field-input"
              />
            </Field>
            <Field label="leave" id="leave">
              <input
                type="date"
                id="leave"
                name="leave"
                required
                min={arrive || today || undefined}
                className="field-input"
              />
            </Field>
            <Field label="guests" id="guests">
              <select id="guests" name="guests" className="field-input">
                <option>1 adult</option>
                <option>2 adults</option>
                <option>2 adults + dog</option>
                <option>4 adults (villa)</option>
              </select>
            </Field>
            <Field label="room" id="room">
              <select id="room" name="room" className="field-input">
                <option>any room</option>
                <option>The Dune Room</option>
                <option>Horizon Suite</option>
                <option>The Boathouse</option>
                <option>Headland Villa</option>
              </select>
            </Field>
          </div>

          <button
            type="submit"
            className="btn mt-9 w-full bg-brass px-8 py-4 text-sm font-medium tracking-[0.14em] text-abyss uppercase hover:bg-[color-mix(in_srgb,var(--color-brass)_85%,white)] md:w-auto"
            style={{ borderRadius: 2 }}
          >
            Check dates
          </button>

          <p className="annot mt-5 text-rope" role="status">
            {sent
              ? "your mail has the rest — or write to stay@thelittoral.au"
              : "no payment now — we reply within a day"}
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="annot text-rope">
        {label}
      </label>
      {children}
    </div>
  );
}
