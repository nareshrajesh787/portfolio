import { CaseSection } from "@/components/work/case-study";
import { LiveForecastChart, type LeadView } from "@/components/work/LiveForecastChart";

const API = "https://sargassum-forecast.vercel.app/api/v1/forecast/latest.json";

type Lead = {
  lead_days: number;
  target_date: string;
  probability: number;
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

/**
 * "Live today": the real forecast from the project's public API, fetched on the server (revalidated hourly) and
 * handed to a client chart that switches lead time. Renders nothing if the API is unreachable.
 */
export async function LiveSargassum() {
  const data = await getForecast();
  if (!data) return null;

  const sites = [...data.sites].sort((a, b) => b.lat - a.lat); // north to south, like the app
  const leadDays = [...new Set(sites.flatMap((s) => s.leads.map((l) => l.lead_days)))].sort((a, b) => a - b);

  const views: LeadView[] = leadDays
    .map((lead) => {
      const rows = sites
        .map((s) => ({ name: s.name, lead: s.leads.find((l) => l.lead_days === lead) }))
        .filter((r): r is { name: string; lead: Lead } => Boolean(r.lead));
      return {
        lead,
        targetDate: rows[0]?.lead.target_date ?? "",
        offSeason: rows.some((r) => !r.lead.in_validated_season),
        rows: rows.map((r) => ({ name: r.name, probability: r.lead.probability, climatology: r.lead.climatology })),
      };
    })
    .filter((v) => v.rows.length > 0);
  if (views.length === 0) return null;

  return (
    <CaseSection id="live" title="Live today">
      <LiveForecastChart views={views} issueDate={data.issue_date} modelVersion={data.model_version} apiUrl={API} />
    </CaseSection>
  );
}
