"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";

// From Undercut's reports/summary_lap.csv: medians over races, 80% coverage pooled over target laps.
const DATA = {
  25: { races: 61, M0: { lap: 1.603, rem: 44.57 }, M0b: { lap: 0.915, rem: 15.8, cov: 80.3 }, M1: { lap: 0.908, rem: 15.81, cov: 80.7 } },
  50: { races: 62, M0: { lap: 1.582, rem: 30.54 }, M0b: { lap: 0.852, rem: 9.23, cov: 81.8 }, M1: { lap: 0.811, rem: 9.17, cov: 80.8 } },
  75: { races: 62, M0: { lap: 1.414, rem: 15.19 }, M0b: { lap: 0.859, rem: 5.6, cov: 81.5 }, M1: { lap: 0.767, rem: 4.03, cov: 80.2 } },
} as const;

type Cutoff = keyof typeof DATA;
// One fixed scale across cutoffs, so the bars visibly shrink as the race goes on.
const MAX_REM = 44.57;

/**
 * Pick how far into the race the model has seen (25/50/75%); the headline numbers and bars update.
 * Bars use one scale for every cutoff; the model is in the accent, baselines in grey, all directly labelled.
 */
export function CutoffExplorer() {
  const [cutoff, setCutoff] = useState<Cutoff>(50);
  const d = DATA[cutoff];
  const bars = [
    { label: "Flat pace (M0)", value: d.M0.rem },
    { label: "Prior only (M0b)", value: d.M0b.rem },
    { label: "Bayesian update (M1)", value: d.M1.rem, highlight: true },
  ];

  return (
    <div className="!mt-2 space-y-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm text-muted">Laps seen so far:</span>
        <Segmented
          label="Race distance the model has seen"
          value={cutoff}
          onChange={setCutoff}
          options={[
            { value: 25, label: "25%" },
            { value: 50, label: "50%" },
            { value: 75, label: "75%" },
          ]}
        />
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-live="polite">
        <Tile value={`${d.M1.rem.toFixed(1)} s`} label="Error on remaining race time" compare={`Flat-pace baseline: ${d.M0.rem.toFixed(1)} s`} />
        <Tile value={`${d.M1.lap.toFixed(2)} s`} label="Lap-time error (RMSE)" compare={`Flat-pace baseline: ${d.M0.lap.toFixed(2)} s`} />
        <Tile value={`${d.M1.cov.toFixed(1)}%`} label="Laps inside the 80% interval" compare="Target band: 75–85%" />
      </dl>

      <div className="rounded-xl bg-surface border border-line-strong p-5" role="group" aria-label={`Remaining-race-time error at ${cutoff}% distance`}>
        <p className="text-sm font-medium text-ink mb-4">Remaining-race-time error at {cutoff}% distance</p>
        <ul className="!list-none !pl-0 !space-y-3">
          {bars.map((b) => (
            <li key={b.label} className="!pl-0" title={`${b.label}: ${b.value} s`}>
              <div className="flex justify-between gap-3 text-sm mb-1">
                <span className={b.highlight ? "text-ink font-medium" : "text-muted"}>{b.label}</span>
                <span className="text-ink tabular-nums">{b.value} s</span>
              </div>
              <div className="h-2.5 rounded-full bg-band" aria-hidden>
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ease-out ${b.highlight ? "bg-accent" : "bg-line-strong"}`}
                  style={{ width: `${(b.value / MAX_REM) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-faint">Medians over {d.races} dry races from 2024–2026, forecasting every later lap from the laps run so far.</p>
    </div>
  );
}

function Tile({ value, label, compare }: { value: string; label: string; compare: string }) {
  return (
    <div className="rounded-xl bg-surface border border-line-strong p-5">
      <dd className="text-4xl font-bold tracking-[-0.04em] text-accent tabular-nums">{value}</dd>
      <dt className="text-ink font-medium mt-2">{label}</dt>
      <p className="text-sm text-faint mt-1">{compare}</p>
    </div>
  );
}
