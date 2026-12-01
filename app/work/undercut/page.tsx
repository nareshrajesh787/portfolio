import { Metadata } from "next";
import { BarCompare, CaseSection, CaseStudyHeader, DataTable, Decisions, Figure, Pipeline, StatTiles } from "@/components/work/case-study";
import { FigurePlate } from "@/components/ui/frames";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "undercut")!;

export const metadata: Metadata = {
  title: "Undercut: a probabilistic F1 race-strategy engine",
  description:
    "How I built Undercut: a Bayesian lap-time model that updates every lap, calibrated intervals, safety-car and pit-loss models, and a closed-loop pit-strategy optimizer, evaluated on 62 held-out F1 races.",
  alternates: { canonical: "/work/undercut" },
};

// Numbers come from the Undercut repo's committed reports/ (summary_lap.csv, summary_hazard.csv,
// era_shift.md) and SPEC.md (feasibility study), as of 2026-12-01.
export default function UndercutPage() {
  return (
    <article className="w-full pb-20">
      <CaseStudyHeader project={project} subtitle="A probabilistic Formula 1 race-strategy engine" role="Data, models, evaluation" />

      <CaseSection id="overview" title="At a glance">
        <p>
          Undercut forecasts how the rest of a Formula 1 race will play out for every driver. I built the data pipeline over five seasons of
          public timing data, a Bayesian lap-time model that updates after every lap, models for safety cars and pit-stop losses, and an
          optimizer that turns all of it into a pit strategy that reacts to safety cars.
        </p>
      </CaseSection>

      <CaseSection id="results" title="Results">
        <StatTiles
          stats={[
            { value: "9.2 s", label: "Error on remaining race time at half distance", compare: "Flat-pace baseline: 30.5 s" },
            { value: "0.81 s", label: "Lap-time error (RMSE) at half distance", compare: "Flat-pace baseline: 1.58 s" },
            { value: "80.8%", label: "Laps inside the 80% interval", compare: "Target band: 75–85%" },
          ]}
        />
        <p className="text-sm text-faint">Medians over 62 dry races from 2024–2026, forecasting every later lap from the laps run so far.</p>
        <BarCompare
          label="Median error on a driver's remaining race time, by model and race-distance cutoff"
          unit="s"
          panels={[
            {
              title: "Remaining-race-time error at half distance",
              rows: [
                { label: "Flat pace (M0)", value: 30.54 },
                { label: "Prior only (M0b)", value: 9.23 },
                { label: "Bayesian update (M1)", value: 9.17, highlight: true },
              ],
            },
            {
              title: "Remaining-race-time error at three-quarter distance",
              rows: [
                { label: "Flat pace (M0)", value: 15.19 },
                { label: "Prior only (M0b)", value: 5.6 },
                { label: "Bayesian update (M1)", value: 4.03, highlight: true },
              ],
            },
          ]}
        />
        <ul>
          <li>
            <strong>Lowest lap error at every cutoff</strong>, and the lead over the prior-only model grows as the race goes on: lap error of
            0.767 s against 0.859 s at three-quarter distance, a 28% cut in remaining-time error.
          </li>
          <li>
            <strong>Well calibrated.</strong> 80% intervals cover 80.7% of held-out laps pooled across cutoffs, and 50% intervals cover 50.3–51.8%.
          </li>
          <li>
            <strong>Safety-car model</strong> beats a constant-rate baseline on the 2026 season (log-loss 0.0915 against 0.0920 over 22 races).
          </li>
          <li>
            <strong>All seven acceptance targets met</strong>, including reproducing the feasibility baselines within 5%.
          </li>
        </ul>
        <Figure caption="Era-shift study on 2026, the first season of new regulations: forecast error with old-era priors (a), priors updated race by race (b), and in-race updating alone (c). Past half distance, in-race data alone matches or beats priors from the old era.">
          <FigurePlate src="/work/undercut-era-shift.png" alt="Line charts of lap RMSE and remaining-time error on 2026 races by prior setting and race-distance cutoff" sizes="(max-width: 1024px) 100vw, 860px" className="!aspect-[1170/468]" />
        </Figure>
        <DataTable
          caption="Exact values. Median over races. M0: driver's flat average pace. M0b: same model structure with shared parameters left at the prior. M1: full in-race Bayesian update."
          columns={["Model · cutoff", "Races", "Lap RMSE (s)", "Remaining-time error (s)", "80% coverage"]}
          rows={[
            ["M0 · 25%", 61, "1.603", "44.57", "–"],
            ["M0b · 25%", 61, "0.915", "15.80", "80.3%"],
            ["M1 · 25%", 61, "0.908", "15.81", "80.7%"],
            ["M0 · 50%", 62, "1.582", "30.54", "–"],
            ["M0b · 50%", 62, "0.852", "9.23", "81.8%"],
            ["M1 · 50%", 62, "0.811", "9.17", "80.8%"],
            ["M0 · 75%", 62, "1.414", "15.19", "–"],
            ["M0b · 75%", 62, "0.859", "5.60", "81.5%"],
            ["M1 · 75%", 62, "0.767", "4.03", "80.2%"],
          ]}
        />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <Pipeline
          label="Undercut data and model pipeline"
          stages={[
            { title: "Ingest", items: ["Public timing data, 2022–2026", "Pinned, byte-identical rebuilds", "Cleaning rules + data contracts", "Parquet lake"] },
            { title: "Priors", items: ["Hierarchical empirical Bayes", "Earlier races only", "Physics-informed fuel prior"] },
            { title: "In-race model", items: ["Gaussian lap-time model", "Exact update every lap", "Conformal intervals"] },
            { title: "Race events", items: ["Safety-car hazard model", "Pit-loss model with slow-stop tail"] },
            { title: "Strategy", items: ["Stochastic dynamic program", "Safety-car reaction map", "Pit windows from uncertainty"] },
          ]}
        />
        <p>
          The pipeline covers 112 races and 124,920 laps, cleaned down to 87,656 clean laps from 98 dry races. Every step runs from one{" "}
          <code>make</code> target, and models only ever see races that happened before the one they forecast.
        </p>
      </CaseSection>

      <CaseSection id="decisions" title="Key technical decisions">
        <Decisions
          items={[
            {
              title: "Closed-form Bayes instead of sampling",
              body: "The lap-time model is Gaussian-linear with a Gaussian prior, so each lap's update is an exact precision-weighted least-squares step instead of MCMC. That keeps updates in milliseconds, fast enough to target live use in a browser.",
            },
            {
              title: "Learn during the race, not from history",
              body: "A feasibility study over 112 races showed a circuit's tyre wear barely carries over between seasons (r fell from 0.82 to about 0.3). So history became a weak hierarchical prior (global, compound, circuit cluster, era), and the race's own laps do the work.",
            },
            {
              title: "A physics-informed fuel prior",
              body: "Early in a race, fuel burn and tyre wear look the same in lap times. Pinning fuel burn to −0.055 ± 0.005 s per lap, the slope measured across seasons, lets the model separate them; a loose prior cost about 0.08 s of lap error at quarter distance.",
            },
            {
              title: "Calibrated, not just accurate",
              body: "Prediction intervals come from the posterior, then split-conformal recalibration using residuals from earlier races only. On held-out races, 80% intervals cover 80.8% of laps.",
            },
            {
              title: "Strategy as a policy, not a plan",
              body: "Safety cars average 1.31 per race, so a fixed pit plan breaks easily. The optimizer I'm building is a stochastic dynamic program with track state (green, safety car, virtual safety car) in its state space, vectorized in NumPy, so it says what to do if a safety car comes out on any lap.",
            },
            {
              title: "Pit windows from real uncertainty",
              body: "Instead of a hand-picked range, the strategy is designed to be solved across posterior draws, with each stop's lap reported as a P10–P50–P90 window, so a window is a statement about uncertainty, not a guess.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="engineering" title="Engineering">
        <ul>
          <li>
            <strong>Reproducible data.</strong> Sparse git checkouts pinned to commit SHAs, rebuilt byte-for-byte, with the Parquet lake published as a
            release asset.
          </li>
          <li>
            <strong>Data contracts.</strong> A pandera schema for every table runs in CI, covering types, ranges, unique keys and allowed tyre compounds.
          </li>
          <li>
            <strong>Tests first.</strong> Unit tests, property-based tests for the dynamic program&apos;s transitions, and dedicated leakage tests
            that fail if a race&apos;s own laps reach its priors.
          </li>
          <li>
            <strong>An evaluation harness.</strong> <code>make eval</code> forecasts every race from 25%, 50% and 75% distance and checks the results
            against acceptance targets written into the spec in advance. All seven are met.
          </li>
          <li>
            <strong>Numbers come from files.</strong> Every number published about the model has to exist in a committed report.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="next" title="What's next">
        <p>
          Finishing the strategy engine and a static site that runs it in the browser. Then public forecasts: each one frozen and tagged in git
          before the race, and scored afterward, starting with Abu Dhabi 2026 if the pre-race checks pass, otherwise the 2027 season opener.
        </p>
        <p className="text-sm text-faint">Timing data from TracingInsights (Apache-2.0). Not affiliated with Formula 1, the FIA or any team.</p>
      </CaseSection>
    </article>
  );
}
