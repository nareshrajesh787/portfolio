import { Metadata } from "next";
import { CaseSection, CaseStudyHeader, Decisions, Figure, Pipeline, StatTiles } from "@/components/work/case-study";
import { BrowserFrame, FigurePlate } from "@/components/ui/frames";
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
        <Figure caption="The live app: each beach's chance of a moderate-or-worse sargassum day, with a lead-time slider, simulated drift particles, and an 80% band from past performance.">
          <BrowserFrame src="/work/sargassum-app.png" alt="Sargassum Forecast map of 8 Broward County beaches" sizes="(max-width: 1024px) 100vw, 860px" />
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
              title: "A decision tool, not just a map",
              body: "The crew planner allocates a fixed budget of cleanup hours across beaches with an exact knapsack solver, implemented in both Python and TypeScript with tests on each.",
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

      <CaseSection id="results" title="Results">
        <p>
          I benchmarked six models, from simple persistence up to the physics-ML hybrid, against each beach&apos;s seasonal average on the held-out
          2025–2026 seasons. Given observed conditions, the hybrid scored best (Brier skill +0.064 [0.032, 0.096], ROC-AUC 0.724). With forecast-time
          inputs alone, no model yet separates from the seasonal average, so the 2027 season is being forecast live and scored automatically in a
          public track record.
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
