import { Metadata } from "next";
import { CaseSection, CaseStudyHeader, DataTable, Figure, ForestPlot } from "@/components/work/case-study";
import { BrowserFrame, FigurePlate } from "@/components/ui/frames";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "sargassum-forecast")!;

export const metadata: Metadata = {
  title: "Sargassum Forecast: beach-level seaweed forecasts, tested honestly",
  description:
    "Case study: satellite detections, an OpenDrift ocean-drift model and LightGBM forecast sargassum at 8 Florida beaches. On a frozen 2025–26 test, nothing beat seasonal climatology.",
  alternates: { canonical: "/work/sargassum-forecast" },
};

// Every number below is from the sargassum-forecast README and outputs/results_test.csv
// (2025–2026 pooled, leads 1–7 days pooled; 95% weekly block bootstrap, 1,000 resamples).
export default function SargassumPage() {
  return (
    <article className="w-full pb-20">
      <CaseStudyHeader project={project} subtitle="Beach-level seaweed forecasts for South Florida, tested honestly" role="Data, models, evaluation, app" />

      <CaseSection id="why" title="Why">
        <p>
          Mats of sargassum seaweed wash onto Florida&apos;s beaches from spring into fall, turning the water brown and smelling as they rot.
          Cities have to book cleanup crews days ahead. I wanted to know whether a forecast could tell them where to send those crews better than
          the simple answer: go where it usually happens this time of year.
        </p>
      </CaseSection>

      <CaseSection id="built" title="What I built">
        <Figure caption="The live app: chance of a moderate-or-worse sargassum day at each beach, with a lead-time slider, drift particles, and an 80% band from past performance.">
          <BrowserFrame src="/work/sargassum-app.png" alt="Sargassum Forecast map of 8 Broward County beaches" sizes="(max-width: 1024px) 100vw, 860px" />
        </Figure>
        <ul>
          <li>
            <strong>Labels</strong> from FIU Sargassum Watch citizen-science beach reports. An event is brown water or smell (severity ≥ 2), a rule
            frozen before any model was trained.
          </li>
          <li>
            <strong>Inputs:</strong> NOAA/USF satellite sargassum detections (AFAI), Copernicus currents and winds, Open-Meteo winds and waves, and
            NOAA tides.
          </li>
          <li>
            <strong>Physics:</strong> an OpenDrift ocean-drift model seeded from satellite detections, counting particles that arrive within 5 km of
            each beach.
          </li>
          <li>
            <strong>Models:</strong> persistence and climatology baselines, satellite-index baselines, a LightGBM hybrid, and an isotonic-calibrated
            version that the app serves.
          </li>
          <li>
            <strong>Decision tool:</strong> a crew planner that allocates a fixed budget of cleanup hours across beaches with an exact knapsack.
          </li>
          <li>
            <strong>Operations:</strong> a daily GitHub Action issues and freezes a forecast, scores matured ones, and publishes a static API that a
            Next.js app reads.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="testing" title="How it was tested">
        <ul>
          <li>
            <strong>Season splits, never shuffled:</strong> train 2020–2023, validate 2024, test 2025–2026.
          </li>
          <li>
            <strong>Frozen before testing.</strong> Models were tagged <code>v0.1-test-frozen</code> before the test seasons were unlocked, and
            scored once.
          </li>
          <li>
            <strong>No peeking at the future.</strong> Every feature group carries an &ldquo;available at&rdquo; timestamp, and a test asserts it is
            no later than the forecast&apos;s issue time. A leakage review ran before the test.
          </li>
          <li>
            <strong>Honest intervals:</strong> 95% weekly block bootstrap with 1,000 resamples. A difference counts only if its interval excludes
            zero.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="results" title="Results">
        <p>
          <strong>No model that uses only information available at forecast time beat a per-beach seasonal climatology.</strong> The one model
          that did (the LightGBM hybrid) needed the weather and ocean conditions actually observed on the target day, which a real forecast
          doesn&apos;t have.
        </p>
        <Figure caption="Brier skill relative to seasonal climatology on the held-out 2025–2026 seasons (leads of 1–7 days pooled), with 95% intervals. Right of the dashed line is better than climatology. Models in the second group are upper bounds: they were given the observed target-day weather and ocean conditions.">
          <ForestPlot
            domain={[-0.07, 0.11]}
            ticks={[-0.05, 0, 0.05, 0.1]}
            axisLabel="Brier skill vs. climatology (higher is better)"
            groups={[
              {
                title: "Forecast-time inputs only",
                rows: [
                  { label: "Seasonal climatology", estimate: 0, reference: true },
                  { label: "Persistence (latest report)", estimate: -0.011, low: -0.029, high: 0.006 },
                  { label: "LightGBM, forecast-time inputs", estimate: -0.018, low: -0.04, high: 0.005 },
                ],
              },
              {
                title: "Upper bound: observed target-day conditions",
                rows: [
                  { label: "Drift model alone", estimate: -0.025, low: -0.057, high: 0.004 },
                  { label: "LightGBM hybrid", estimate: 0.064, low: 0.032, high: 0.096 },
                  { label: "Hybrid + calibration (served)", estimate: -0.034, low: -0.058, high: -0.011 },
                ],
              },
            ]}
          />
        </Figure>
        <DataTable
          caption="Exact values. Brier skill: 0 = climatology, positive = better. ROC-AUC: how well each model ranks risky days."
          columns={["Model", "Inputs", "Brier skill [95% CI]", "ROC-AUC [95% CI]"]}
          rows={[
            ["Seasonal climatology", "forecast-time", "0 (reference)", "0.701 [0.651, 0.743]"],
            ["Persistence (latest report)", "forecast-time", "−0.011 [−0.029, 0.006]", "0.616 [0.578, 0.649]"],
            ["LightGBM, forecast-time inputs", "forecast-time", "−0.018 [−0.040, 0.005]", "0.671 [0.620, 0.716]"],
            ["Drift model alone", "upper bound", "−0.025 [−0.057, 0.004]", "0.592 [0.551, 0.626]"],
            ["LightGBM hybrid", "upper bound", "0.064 [0.032, 0.096]", "0.724 [0.678, 0.767]"],
            ["Hybrid + calibration (served)", "upper bound", "−0.034 [−0.058, −0.011]", "0.720 [0.676, 0.762]"],
          ]}
        />
        <p>What else the test showed:</p>
        <ul>
          <li>
            <strong>Validation results reversed on test.</strong> On 2024, even the forecast-time model beat climatology. Those scores were
            optimistic because tuning and calibration also used 2024.
          </li>
          <li>
            <strong>Calibrating on a quiet season hurt.</strong> 2024&apos;s event rate was 0.092; 2025 was 0.198 and 2026 was 0.359, the highest
            in the record. Every model under-forecast 2026.
          </li>
          <li>
            <strong>The drift physics added nothing detectable.</strong> Removing it from the hybrid changed the Brier score by +0.0004 [−0.0004,
            +0.0012].
          </li>
          <li>
            <strong>Planning from the forecast never beat planning from climatology</strong> in a simulated crew backtest, across all 21
            combinations of crew budget and booking lead.
          </li>
        </ul>
        <Figure caption="A diagnosed miss: County Line beach, 22 Sep 2026, at a 5-day lead. Left to right: the satellite field that seeded the drift model, the drift tracks, and onshore wind at the beach.">
          <FigurePlate src="/work/sargassum-figure.png" alt="Three-panel diagnostic figure: satellite AFAI anomaly map, OpenDrift particle tracks, onshore wind time series" sizes="(max-width: 1024px) 100vw, 860px" className="!aspect-[1680/528]" />
        </Figure>
      </CaseSection>

      <CaseSection id="limits" title="Limitations">
        <ul>
          <li>Validated only for these 8 beaches and only March–October.</li>
          <li>Citizen reports are noisy and uneven, and a missing report isn&apos;t a clean beach.</li>
          <li>
            Live forecasts use weather forecasts rather than observed conditions, so they should do worse than the upper-bound numbers above.
          </li>
          <li>The satellite record comes from MODIS, which NASA plans to retire in 2027.</li>
        </ul>
      </CaseSection>

      <CaseSection id="next" title="What's next">
        <p>
          The 2027 season is the next real test. Forecasts are frozen daily before any observations arrive and scored automatically in a public
          track record.
        </p>
        <p className="text-sm text-faint">
          Data: FIU Sargassum Watch (beach observations), NOAA AOML / USF Optical Oceanography Lab (satellite AFAI), E.U. Copernicus Marine
          Service, Open-Meteo, NOAA CO-OPS. Drift engine: OpenDrift (MET Norway). An experimental research forecast, not a warning system.
        </p>
      </CaseSection>
    </article>
  );
}
