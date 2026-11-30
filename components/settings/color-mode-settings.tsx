"use client";

import { useColorMode } from "@/components/color-mode-provider";
import {
  COLOR_MODE_LABELS,
  COLOR_MODE_PREFERENCES,
} from "@/lib/colorMode";

export function ColorModeSettings() {
  const { preference, setPreference } = useColorMode();

  return (
    <section className="card stack" aria-labelledby="color-mode-heading">
      <h2 id="color-mode-heading">Color mode</h2>
      <div
        className="row"
        role="radiogroup"
        aria-labelledby="color-mode-heading"
      >
        {COLOR_MODE_PREFERENCES.map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="colorMode"
              value={value}
              checked={preference === value}
              onChange={() => setPreference(value)}
            />
            {COLOR_MODE_LABELS[value]}
          </label>
        ))}
      </div>
    </section>
  );
}
