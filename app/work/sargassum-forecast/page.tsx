import { Metadata } from "next";
import { CaseSection, CaseStudyHeader, DataTable, Decisions, Figure, ForestPlot, Pipeline, StatTiles } from "@/components/work/case-study";
import { BrowserFrame, FigurePlate } from "@/components/ui/frames";
import { LiveSargassum } from "@/components/work/LiveSargassum";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "sargassum-forecast")!;

export const metadata: Metadata = {
  title: "Sargassum Forecast: satellite, ocean-physics and ML forecasting pipeline",
  description:
    "How I built Sargassum Forecast: satellite detections, an OpenDrift ocean-drift simulation and LightGBM forecast seaweed at 8 Florida beaches, run daily by GitHub Actions behind a public API, live map and crew planner.",
  alternates: { canonical: "/work/sargassum-forecast" },
};

// Facts and numbers come from the sargassum-forecast README and outputs/results_test.csv.
export default function SargassumPage() {
  return (
    <article className="w-full pb-20">
      <CaseStudyHeader
        project={project}
        subtitle="Beach-level seaweed forecasting from satellites, ocean physics and machine learning"
        role="Data, models, evaluation, app"
      />

      <CaseSection id="overview" title="At a glance">
        <p>
          Sargassum seaweed washes onto South Florida beaches in huge mats, and cities have to book cleanup crews days in advance. I built an
          end-to-end system that forecasts, for each of 8 Broward County beaches, the chance of a brown-water day up to a week out, and a planner
          that turns those forecasts into crew schedules.
        </p>
        <StatTiles
          stats={[
            { value: "8", label: "Beaches forecast every day", compare: "Broward County, Florida" },
            { value: "1–7 days", label: "Forecast lead times", compare: "Issued and frozen daily" },
            { value: "5", label: "Live data sources fused", compare: "Satellite, ocean, weather, tides, beach reports" },
          ]}
        />
        <Figure
          caption={
            <>
              The live site: tomorrow&apos;s outlook, a day picker for the week ahead, and a table comparing each beach&apos;s forecast with the usual
              for the date.{" "}
              <a href="https://sargassum-forecast.vercel.app" target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
                Open the live site ↗
              </a>
            </>
          }
        >
          <BrowserFrame src="/work/sargassum-home.jpg" alt="Sargassum forecast home page: map of South Florida with a beach-by-beach forecast table" sizes="(max-width: 1024px) 100vw, 860px" />
        </Figure>
      </CaseSection>

      <LiveSargassum />

      <CaseSection id="results" title="Results">
        <p>
          I benchmarked six models, from simple persistence up to the physics-ML hybrid, against each beach&apos;s seasonal average on the
          held-out 2025–2026 seasons, with models frozen before those seasons were unlocked. Brier skill measures how much better a model&apos;s
          probabilities are than the seasonal average (0 = the same); ROC-AUC measures how well it ranks high-risk days.
        </p>
        <StatTiles
          stats={[
            { value: "0.724", label: "ROC-AUC, physics-ML hybrid", compare: "Seasonal average: 0.701" },
            { value: "+0.064", label: "Brier skill, physics-ML hybrid", compare: "95% CI 0.032 to 0.096, with observed target-day conditions" },
            { value: "−0.018", label: "Brier skill, forecast-time inputs only", compare: "95% CI −0.040 to 0.005, level with the seasonal average", neutral: true },
          ]}
        />
        <Figure caption="Brier skill relative to each beach's seasonal average on 2025–2026 (leads of 1–7 days pooled), with 95% weekly block-bootstrap intervals. Right of the dashed line is better than the seasonal average. The second group was given observed target-day weather and ocean conditions.">
          <ForestPlot
            domain={[-0.07, 0.11]}
            ticks={[-0.05, 0, 0.05, 0.1]}
            axisLabel="Brier skill vs. seasonal average (higher is better)"
            groups={[
              {
                title: "Forecast-time inputs only",
                rows: [
                  { label: "Seasonal average", estimate: 0, reference: true },
                  { label: "Persistence (latest report)", estimate: -0.011, low: -0.029, high: 0.006 },
                  { label: "LightGBM, forecast-time inputs", estimate: -0.018, low: -0.04, high: 0.005 },
                ],
              },
              {
                title: "With observed target-day conditions",
                rows: [
                  { label: "Drift model alone", estimate: -0.025, low: -0.057, high: 0.004 },
                  { label: "Physics-ML hybrid", estimate: 0.064, low: 0.032, high: 0.096 },
                  { label: "Hybrid + calibration (served)", estimate: -0.034, low: -0.058, high: -0.011 },
                ],
              },
            ]}
          />
        </Figure>
        <p>What the evaluation showed:</p>
        <ul>
          <li>
            <strong>Skill comes from the day&apos;s conditions.</strong> The hybrid beats the seasonal average when it knows the target day&apos;s
            winds, waves and currents. Live forecasts have to use weather forecasts instead, which is what the 2027 season is now measuring.
          </li>
          <li>
            <strong>2026 was a record season.</strong> 35.9% of reported beach-days had moderate or worse sargassum, against 19.8% in 2025 and 9.2% in 2024.
            Calibrating on the quiet 2024 season led every model to under-forecast 2026.
          </li>
          <li>
            <strong>The drift simulation added no measurable skill</strong> on top of the other features (Brier change +0.0004 [−0.0004,
            +0.0012] when removed).
          </li>
          <li>
            <strong>Crew planning:</strong> in a simulated backtest across 21 combinations of crew budget and booking lead, planning from the
            forecast never beat planning from the seasonal average.
          </li>
        </ul>
        <DataTable
          caption="Exact values, 2025–2026 pooled over leads of 1–7 days."
          columns={["Model", "Inputs", "Brier skill [95% CI]", "ROC-AUC [95% CI]"]}
          rows={[
            ["Seasonal average", "forecast-time", "0 (reference)", "0.701 [0.651, 0.743]"],
            ["Persistence (latest report)", "forecast-time", "−0.011 [−0.029, 0.006]", "0.616 [0.578, 0.649]"],
            ["LightGBM, forecast-time inputs", "forecast-time", "−0.018 [−0.040, 0.005]", "0.671 [0.620, 0.716]"],
            ["Drift model alone", "observed conditions", "−0.025 [−0.057, 0.004]", "0.592 [0.551, 0.626]"],
            ["Physics-ML hybrid", "observed conditions", "0.064 [0.032, 0.096]", "0.724 [0.678, 0.767]"],
            ["Hybrid + calibration (served)", "observed conditions", "−0.034 [−0.058, −0.011]", "0.720 [0.676, 0.762]"],
          ]}
        />
      </CaseSection>

      <CaseSection id="planner" title="Crew planner">
        <p>
          Cities don&apos;t just need a probability, they need a plan. The planner takes a crew-hour budget and a booking lead, then picks the beaches
          that cover the most expected sargassum with an exact knapsack solver, shown side by side with the plan you&apos;d get from the calendar
          average alone.
        </p>
        <Figure caption="Planning crews two days ahead with an 8 crew-hour budget.">
          <BrowserFrame src="/work/sargassum-planner.jpg" alt="Crew planner: crew-hour allocation bar and plans from the forecast and from the calendar average" sizes="(max-width: 1024px) 100vw, 860px" className="!aspect-[1440/600]" />
        </Figure>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <Pipeline
          label="Sargassum Forecast pipeline"
          stages={[
            { title: "Ingest", items: ["NOAA/USF satellite AFAI", "Copernicus currents & winds", "Open-Meteo winds & waves", "NOAA tides", "FIU citizen beach reports"] },
            { title: "Features", items: ["Point-in-time feature store", "Availability timestamp on every group", "Frozen severity labels"] },
            { title: "Physics", items: ["OpenDrift ocean-drift simulation", "Seeded from satellite detections", "Arrivals within 5 km of each beach"] },
            { title: "Models", items: ["Baseline suite", "LightGBM hybrid", "Isotonic calibration", "Empirical 80% bands"] },
            { title: "Ship", items: ["Daily GitHub Action", "Frozen, versioned forecasts", "Static JSON API", "Next.js map + crew planner"] },
          ]}
        />
      </CaseSection>

      <CaseSection id="decisions" title="Key technical decisions">
        <Decisions
          items={[
            {
              title: "A point-in-time feature store",
              body: "Every feature group carries an \"available at\" timestamp, and a test asserts it's never later than the forecast's issue time. The model can't quietly train on information it wouldn't have had on the day.",
            },
            {
              title: "Ocean physics feeding the model",
              body: "OpenDrift simulates particles seeded from satellite-detected seaweed, driven by Copernicus currents and winds. Predicted arrivals near each beach become features for LightGBM alongside wind, waves, tides and recent beach reports.",
            },
            {
              title: "Probabilities that mean what they say",
              body: "Isotonic calibration turns model scores into probabilities, and every beach in the app shows an 80% band learned from how similar past forecasts actually turned out.",
            },
            {
              title: "No server to run",
              body: "A daily GitHub Action issues, freezes and scores forecasts, then publishes a static JSON API that the Next.js app (a static export on Vercel) reads. Every forecast is versioned in git before the outcome is known.",
            },
            {
              title: "Probabilities people can read",
              body: "Each beach shows its odds as 20 dots, standing for 20 days like this one, with a marker for what's usual on that date, so the forecast reads without knowing statistics.",
            },
            {
              title: "Evaluation built in from day one",
              body: "Season-based splits (train 2020–23, validate 2024, test 2025–26), models frozen under a git tag before the test seasons were unlocked, and 95% block-bootstrap intervals on every score.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="engineering" title="Engineering">
        <ul>
          <li>
            <strong>Reproducible end to end.</strong> A pinned <code>uv</code> lockfile, an idempotent <code>make data</code>, and{" "}
            <code>make results</code> rebuilds every table and figure from cached inputs.
          </li>
          <li>
            <strong>Guarded re-scoring.</strong> Test seasons are re-scored only if a retrained model&apos;s hash matches the frozen one.
          </li>
          <li>
            <strong>CI.</strong> pytest, ruff and mypy on the Python side, plus TypeScript tests for the planner.
          </li>
          <li>
            <strong>Runs unattended.</strong> The daily job has been issuing forecasts on its own since mid-November 2026.
          </li>
          <li>
            <strong>Monitoring.</strong> The daily job opens a GitHub issue automatically if any input goes stale for more than 3 days.
          </li>
          <li>
            <strong>Diagnostics.</strong> An automatically generated failure gallery explains individual forecasts, like the one below.
          </li>
        </ul>
        <Figure caption="One generated diagnostic: County Line beach, 22 Sep 2026, at a 5-day lead. Left to right: the satellite field that seeded the drift simulation, the simulated drift tracks, and onshore wind at the beach.">
          <FigurePlate src="/work/sargassum-figure.png" alt="Three-panel diagnostic: satellite AFAI anomaly map, OpenDrift particle tracks, onshore wind time series" sizes="(max-width: 1024px) 100vw, 860px" className="!aspect-[1680/528]" />
        </Figure>
      </CaseSection>

      <CaseSection id="api" title="Open API">
        <p>The whole site reads plain static JSON that anyone can use without a key, refreshed daily:</p>
        <ul>
          <li>
            <code>/api/v1/forecast/latest.json</code>: each beach and lead (1, 2, 3, 5, 7 days) with probability, 80% band, seasonal average and
            drift index
          </li>
          <li>
            <code>/api/v1/forecast/YYYY-MM-DD.json</code>: the forecast issued on any past date
          </li>
          <li>
            <code>/api/v1/track_record.json</code>: live scoring so far
          </li>
          <li>
            <code>/api/v1/results.json</code> and <code>sites.json</code>: held-out test results and beach coordinates
          </li>
          <li>
            <code>/api/v1/drift/latest.geojson</code>: simulated particle positions for each lead window
          </li>
        </ul>
        <p>
          <a href="https://sargassum-forecast.vercel.app/api/v1/forecast/latest.json" target="_blank" rel="noopener noreferrer" className="text-accent hover:brightness-110 font-medium">
            See today&apos;s forecast JSON ↗
          </a>
        </p>
      </CaseSection>

      <CaseSection id="next" title="What's next">
        <p>
          The live 2027 season: forecasts frozen every day before any observations arrive, with the track record updating automatically as they
          mature.
        </p>
        <p className="text-sm text-faint">
          Data: FIU Sargassum Watch (beach observations), NOAA AOML / USF Optical Oceanography Lab (satellite AFAI), E.U. Copernicus Marine
          Service, Open-Meteo, NOAA CO-OPS. Drift engine: OpenDrift (MET Norway). An experimental research forecast, not a warning system.
        </p>
      </CaseSection>
    </article>
  );
}
