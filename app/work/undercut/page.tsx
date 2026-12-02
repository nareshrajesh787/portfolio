import { Metadata } from "next";
import { CaseSection, CaseStudyHeader, DataTable, Decisions, Figure, Pipeline } from "@/components/work/case-study";
import { CutoffExplorer } from "@/components/work/CutoffExplorer";
import { BrowserFrame, FigurePlate } from "@/components/ui/frames";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "undercut")!;
const SITE = "https://undercut-inky.vercel.app";

export const metadata: Metadata = {
  title: "Undercut: a probabilistic F1 race-strategy engine",
  description:
    "How I built Undercut: a Bayesian lap-time model that updates every lap, a safety-car-aware pit optimizer that also runs in your browser, forecasts registered before each race, and an evaluation on 62 held-out F1 races.",
  alternates: { canonical: "/work/undercut" },
};

// Facts and numbers come from the Undercut repo's README, committed reports/ and SPEC.md, as of 2026-12-02.
export default function UndercutPage() {
  return (
    <article className="w-full pb-20">
      <CaseStudyHeader project={project} subtitle="A probabilistic Formula 1 race-strategy engine that runs in your browser" role="Data, models, optimizer, web app" />

      <CaseSection id="overview" title="At a glance">
        <p>
          Undercut forecasts how the rest of a Formula 1 race will play out for every driver, then decides when to pit and what to do if a safety
          car comes out. I built the data pipeline over five seasons of public timing data, a Bayesian lap-time model that sharpens lap by lap, a
          closed-loop strategy optimizer, a forecast pipeline that registers predictions before races, and a website that runs the same engine
          client-side.
        </p>
        <Figure
          caption={
            <>
              The live site, replaying every driver&apos;s tyre stints from the 2025 Abu Dhabi Grand Prix.{" "}
              <a href={SITE} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
                Open the live site ↗
              </a>
            </>
          }
        >
          <BrowserFrame src="/work/undercut-site.jpg" alt="Undercut home page: a racetrack and a chart of every driver's tyre stints" sizes="(max-width: 1024px) 100vw, 860px" />
        </Figure>
      </CaseSection>

      <CaseSection id="results" title="Results">
        <CutoffExplorer />
        <ul>
          <li>
            <strong>Lowest lap error at every cutoff</strong>, and the lead over the prior-only model grows as the race goes on: lap error of
            0.767 s against 0.859 s at three-quarter distance, a 28% cut in remaining-time error.
          </li>
          <li>
            <strong>Well calibrated.</strong> 80% intervals cover 80.7% of held-out laps pooled across cutoffs, and 50% intervals cover 50.3–51.8%.
          </li>
          <li>
            <strong>Safety-car model</strong> narrowly beats a constant-rate baseline on the 2026 season (log-loss 0.0915 against 0.0920 over 22
            races).
          </li>
          <li>
            <strong>All seven acceptance targets met</strong>, including reproducing the feasibility baselines within 5%.
          </li>
        </ul>
        <Figure caption="Era-shift study on 2026, the first season of new regulations: forecast error with old-era priors (a), priors updated race by race (b), and in-race updating alone (c). At half distance, in-race data alone cuts remaining-time error to 6.74 s, against 8.65 s with old-era priors.">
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

      <CaseSection id="site" title="The website">
        <p>
          A static Next.js site where the strategy engine runs in your browser: a TypeScript port of the optimizer, simulator and Bayesian
          update, running in a web worker. It includes a race replay, a strategy sandbox where you drag pit stops, a tyre-wear explorer and a
          public forecast track record.
        </p>
        <Figure caption="Race replay: one bar per driver coloured by tyre, with safety-car periods shaded. Scrub through the laps to see what the advisor would say at each one.">
          <BrowserFrame src="/work/undercut-replay.jpg" alt="Undercut race replay of the 2026 Las Vegas Grand Prix showing every driver's stints" sizes="(max-width: 1024px) 100vw, 860px" />
        </Figure>
        <p>
          <a href={`${SITE}/replay`} target="_blank" rel="noopener noreferrer" className="text-accent hover:brightness-110 font-medium">
            Replay a race ↗
          </a>
          <span className="mx-3 text-faint">·</span>
          <a href={`${SITE}/sandbox`} target="_blank" rel="noopener noreferrer" className="text-accent hover:brightness-110 font-medium">
            Try the strategy sandbox ↗
          </a>
        </p>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <Pipeline
          label="Undercut data, model and product pipeline"
          stages={[
            { title: "Ingest", items: ["Public timing data, 2022–2026", "Commit-pinned sources", "Cleaning rules + data contracts", "Parquet lake"] },
            { title: "Models", items: ["Bayesian lap-time model", "Pit-loss distributions", "Safety-car hazard"] },
            { title: "Strategy", items: ["Closed-loop dynamic program", "Monte Carlo simulator", "Tyre rules as data"] },
            { title: "Forecast", items: ["Registered before the race", "Tagged with SHA-256", "Scored by a separate job"] },
            { title: "Product", items: ["Static Next.js site", "TypeScript engine in a web worker", "Replay, sandbox, track record"] },
          ]}
        />
        <p>
          The pipeline covers 112 races and 124,920 laps across 98 dry races. Models only ever see races that happened before the one they
          forecast.
        </p>
      </CaseSection>

      <CaseSection id="decisions" title="Key technical decisions">
        <Decisions
          items={[
            {
              title: "Closed-form Bayes instead of sampling",
              body: "The lap-time model is Gaussian-linear with a Gaussian prior, so each lap's update is an exact conjugate step instead of MCMC. It learns lap by lap, cheaply enough to run in a visitor's browser.",
            },
            {
              title: "Learn during the race, not from history",
              body: "A feasibility study over 112 races showed a circuit's tyre wear barely carries over between seasons (r fell from 0.82 to about 0.3). So history became a weak hierarchical prior, and the race's own laps do the work.",
            },
            {
              title: "A physics-informed fuel prior",
              body: "Early in a race, fuel burn and tyre wear look the same in lap times. Pinning fuel burn to −0.055 ± 0.005 s per lap, the slope measured across seasons, lets the model separate them.",
            },
            {
              title: "Strategy as a policy, not a plan",
              body: "Safety cars average 1.31 per race, so a fixed plan breaks easily. A stochastic dynamic program over lap, tyre, tyre age, compounds used and track state tells you what a stop is worth under green and under a safety car.",
            },
            {
              title: "One engine, two languages, proven identical",
              body: "The browser engine is a TypeScript port of the Python code, tested against golden cases exported from Python (50 optimizer and 12 model-update cases). Python stays the source of truth.",
            },
            {
              title: "Forecasts nobody can quietly edit",
              body: "Each pre-race forecast is written once, tagged and released with its SHA-256 before the race. CI rejects any change to an existing forecast file, and scoring happens in a separate job.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="engineering" title="Engineering">
        <ul>
          <li>
            <strong>Reproducible byte for byte.</strong> <code>make all</code> from a clean clone rebuilds the reports, site data and golden test
            cases identically.
          </li>
          <li>
            <strong>Leakage tests.</strong> Tests change future laps, later races and the target race&apos;s own future, and require the forecast
            not to move.
          </li>
          <li>
            <strong>Executable gates.</strong> Each build phase ends with an acceptance script, and CI re-runs earlier ones so later changes
            can&apos;t quietly break them.
          </li>
          <li>
            <strong>Data contracts.</strong> A pandera schema per table runs in CI, covering types, ranges, unique keys and allowed tyre
            compounds.
          </li>
          <li>
            <strong>Numbers come from files.</strong> Every number in the README and model card has to exist in a committed report.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="next" title="What's next">
        <p>
          The forecast pipeline has run end to end on a replay of a finished race. Next is the first counted pre-race forecast: Abu Dhabi 2026
          if its pre-race checks pass, otherwise the 2027 season opener.
        </p>
        <p className="text-sm text-faint">
          Timing data from TracingInsights (Apache-2.0). Unofficial: not affiliated with Formula 1, the FIA or any team.
        </p>
      </CaseSection>
    </article>
  );
}
