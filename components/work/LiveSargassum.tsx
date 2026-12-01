import { CaseSection } from "@/components/work/case-study";

const API = "https://sargassum-forecast.vercel.app/api/v1/forecast/latest.json";

type Lead = {
  lead_days: number;
  target_date: string;
  probability: number;
  interval_80: [number, number];
  climatology: number;
  in_validated_season: boolean;
};
type Site = { id: string; name: string; lat: number; leads: Lead[] };
type Forecast = { issue_date: string; model_version: string; sites: Site[] };

async function getForecast(): Promise<Forecast | null> {
  try {
    // Re-fetched at most hourly; the forecast itself is issued once a day.
    const res = await fetch(API, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = (await res.json()) as Forecast;
    return Array.isArray(data.sites) && data.sites.length > 0 ? data : null;
  } catch {
    return null;
  }
}

const pct = (p: number) => `${Math.round(p * 100)}%`;

/**
 * A "Live today" section with the real forecast, read from the project's public API at build/revalidate time. Renders nothing if the API
 * is unreachable, so the page never breaks. Bars are the forecast; the grey tick is the seasonal average.
 */
export async function LiveSargassum() {
  const data = await getForecast();
  if (!data) return null;

  const rows = data.sites
    .map((s) => ({ name: s.name, lat: s.lat, lead: s.leads.find((l) => l.lead_days === 1) }))
    .filter((r): r is { name: string; lat: number; lead: Lead } => Boolean(r.lead))
    .sort((a, b) => b.lat - a.lat);
  if (rows.length === 0) return null;

  const target = rows[0].lead.target_date;
  const offSeason = rows.some((r) => !r.lead.in_validated_season);
  const max = Math.max(0.2, ...rows.flatMap((r) => [r.lead.probability, r.lead.climatology]));

  return (
    <CaseSection id="live" title="Live today">
    <div className="!mt-2 rounded-xl bg-surface border border-line-strong p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-5">
        <p className="text-ink font-medium">
          Chance of a moderate-or-worse sargassum day on {formatDate(target)}
        </p>
        <p className="text-sm text-faint">
          Issued {formatDate(data.issue_date)} · {data.model_version}
        </p>
      </div>
      <ul className="!list-none !pl-0 !space-y-2.5" aria-label="Next-day forecast by beach, north to south">
        {rows.map((r) => (
          <li
            key={r.name}
            className="!pl-0 grid grid-cols-[minmax(0,9.5rem)_1fr_3rem] sm:grid-cols-[minmax(0,12rem)_1fr_3rem] items-center gap-3 text-sm"
            title={`${r.name}: ${pct(r.lead.probability)} forecast, seasonal average ${pct(r.lead.climatology)}`}
          >
            <span className="text-ink truncate">{r.name}</span>
            <span className="relative h-2.5 rounded-full bg-band" aria-hidden>
              <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${(r.lead.probability / max) * 100}%` }} />
              <span
                className="absolute -top-1 -bottom-1 w-[2px] rounded-full bg-muted"
                style={{ left: `calc(${(r.lead.climatology / max) * 100}% - 1px)` }}
              />
            </span>
            <span className="text-ink tabular-nums text-right">{pct(r.lead.probability)}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-5 text-xs text-faint">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-full bg-accent" aria-hidden /> Forecast, 1 day ahead
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-[2px] rounded-full bg-muted" aria-hidden /> Seasonal average
        </span>
        <a href={API} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
          Raw JSON ↗
        </a>
      </div>
      <p className="text-xs text-faint mt-3 leading-relaxed">
        Pulled automatically from the project&apos;s public API. Experimental research forecast, not a warning system.
        {offSeason && " This date falls outside the validated March–October season."}
      </p>
    </div>
    </CaseSection>
  );
}

function formatDate(iso: string) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
