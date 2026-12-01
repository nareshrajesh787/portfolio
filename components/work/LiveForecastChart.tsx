"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";

export type LeadView = {
  lead: number;
  targetDate: string;
  offSeason: boolean;
  rows: { name: string; probability: number; climatology: number }[];
};

const pct = (p: number) => `${Math.round(p * 100)}%`;

function formatDate(iso: string) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/**
 * Per-beach forecast with a lead-time switch. Bars are the forecast; the grey tick is the seasonal average.
 * One fixed scale across lead times so switching compares like with like.
 */
export function LiveForecastChart({
  views,
  issueDate,
  modelVersion,
  apiUrl,
}: {
  views: LeadView[];
  issueDate: string;
  modelVersion: string;
  apiUrl: string;
}) {
  const [lead, setLead] = useState(views[0].lead);
  const view = views.find((v) => v.lead === lead) ?? views[0];
  const max = Math.max(0.2, ...views.flatMap((v) => v.rows.flatMap((r) => [r.probability, r.climatology])));

  return (
    <div className="!mt-2 rounded-xl bg-surface border border-line-strong p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mb-5">
        <Segmented
          label="Forecast lead time"
          value={lead}
          onChange={setLead}
          options={views.map((v) => ({ value: v.lead, label: v.lead === 1 ? "1 day" : `${v.lead} days` }))}
        />
        <p className="text-sm text-faint">
          Issued {formatDate(issueDate)} · {modelVersion}
        </p>
      </div>
      <p className="text-ink font-medium mb-4" aria-live="polite">
        Chance of a moderate-or-worse sargassum day on {formatDate(view.targetDate)}
      </p>
      <ul className="!list-none !pl-0 !space-y-2.5" aria-label="Forecast by beach, north to south">
        {view.rows.map((r) => (
          <li
            key={r.name}
            className="!pl-0 grid grid-cols-[minmax(0,9.5rem)_1fr_3rem] sm:grid-cols-[minmax(0,12rem)_1fr_3rem] items-center gap-3 text-sm"
            title={`${r.name}: ${pct(r.probability)} forecast, seasonal average ${pct(r.climatology)}`}
          >
            <span className="text-ink truncate">{r.name}</span>
            <span className="relative h-2.5 rounded-full bg-band" aria-hidden>
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-500 ease-out"
                style={{ width: `${(r.probability / max) * 100}%` }}
              />
              <span
                className="absolute -top-1 -bottom-1 w-[2px] rounded-full bg-muted transition-[left] duration-500 ease-out"
                style={{ left: `calc(${(r.climatology / max) * 100}% - 1px)` }}
              />
            </span>
            <span className="text-ink tabular-nums text-right">{pct(r.probability)}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-5 text-xs text-faint">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-full bg-accent" aria-hidden /> Forecast
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-[2px] rounded-full bg-muted" aria-hidden /> Seasonal average
        </span>
        <a href={apiUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
          Raw JSON ↗
        </a>
      </div>
      <p className="text-xs text-faint mt-3 leading-relaxed">
        Pulled automatically from the project&apos;s public API. Experimental research forecast, not a warning system.
        {view.offSeason && " This date falls outside the validated March–October season."}
      </p>
    </div>
  );
}
