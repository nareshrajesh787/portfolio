import { Metadata } from "next";
import { CaseSection, CaseStudyHeader, DataTable, Figure, StatTiles } from "@/components/work/case-study";
import { FigurePlate } from "@/components/ui/frames";
import { projects } from "@/lib/content";

const project = projects.find((p) => p.slug === "undercut")!;

export const metadata: Metadata = {
  title: "Undercut: a probabilistic F1 race-strategy engine",
  description:
    "Case study: a Bayesian lap-time model that updates lap by lap, a safety-car hazard model and a closed-loop pit optimizer, evaluated on 62 held-out F1 races.",
  alternates: { canonical: "/work/undercut" },
};

// Every number below is read from the Undercut repo's committed reports/ files
// (summary_lap.csv, summary_hazard.csv, era_shift.md) and SPEC.md, as of 2026-12-01.
export default function UndercutPage() {
  return (
    <article className="w-full pb-20">
      <CaseStudyHeader project={project} subtitle="A probabilistic Formula 1 race-strategy engine" role="Data, models, evaluation" />

      <CaseSection id="numbers" title="Headline numbers">
        <StatTiles
          stats={[
            { value: "9.2 s", label: "Error on remaining race time at half distance", compare: "Flat-pace baseline: 30.5 s" },
            { value: "0.81 s", label: "Lap-time error (RMSE) at half distance", compare: "Flat-pace baseline: 1.58 s" },
            { value: "80.8%", label: "Laps inside the 80% interval", compare: "Target band: 75–85%" },
          ]}
        />
        <p className="text-sm text-faint">Medians over 62 dry races from 2024–2026, forecasting every later lap from the laps run so far.</p>
      </CaseSection>

      <CaseSection id="problem" title="The problem">
        <p>
          Every F1 strategy call (when to pit, which tyre, whether to react to a safety car) rests on a forecast of how fast each car
          will be for the rest of the race. History is a weak guide: a circuit&apos;s tyre wear correlated at r = 0.82 from 2022 to 2023,
          then only about 0.3 in later seasons. Practice long runs are no better (r = 0.41).
        </p>
        <p>
          So the useful signal arrives during the race. Undercut is built to learn from it: it updates its beliefs about every driver
          after every lap, carries honest uncertainty, and plans pit stops as a policy that reacts to safety cars rather than a fixed plan.
        </p>
      </CaseSection>

      <CaseSection id="how" title="How it works">
        <ul>
          <li>
            <strong>Data.</strong> Free public timing data (TracingInsights) for 2022–2026: 112 races and 124,920 laps, cleaned to 87,656
            clean laps in 98 dry races. Each season is pinned to a commit so rebuilds are byte-identical, and schema contracts run in CI.
          </li>
          <li>
            <strong>Lap-time model.</strong> A Gaussian linear model of each lap: driver pace, compound offset, tyre wear with a team
            deviation and a tyre cliff, fuel burn, track temperature and traffic. It updates with exact conjugate (closed-form Bayesian)
            updates, designed to be fast enough to run in a browser.
          </li>
          <li>
            <strong>Priors.</strong> Learned only from earlier races (empirical Bayes), with a physics-informed fuel prior of −0.055 ± 0.005
            s/lap. Without it, early-race fuel burn and tyre wear can&apos;t be told apart.
          </li>
          <li>
            <strong>Calibration.</strong> Intervals come from the posterior, then split-conformal recalibration if coverage drifts outside
            75–85%.
          </li>
          <li>
            <strong>Race events.</strong> A per-lap safety-car hazard model (with the lap-1 spike) and a pit-loss model with a slow-stop tail.
          </li>
          <li>
            <strong>Strategy.</strong> A stochastic dynamic program over lap, compound, tyre age, compounds used and track state that
            outputs a pit policy, a safety-car reaction map and pit windows drawn from posterior uncertainty. This part is in progress.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="testing" title="How it was tested">
        <p>The evaluation rules were written into the spec before any model was fit:</p>
        <ul>
          <li>
            <strong>Rolling cutoffs.</strong> At 25%, 50% and 75% of race distance, fit on the laps so far and forecast every later clean lap.
          </li>
          <li>
            <strong>No leakage.</strong> Priors for race R never use a lap from race R; dedicated leakage tests enforce it.
          </li>
          <li>
            <strong>Targets set in advance.</strong> Beat the prior-only model at 50% and 75%; remaining-time error at most 10 s at half
            distance; 80% intervals covering 75–85%; hazard log-loss below a constant rate on 2026.
          </li>
          <li>
            <strong>Numbers come from files.</strong> Every number in the README or on a site must exist in a committed report, and CI checks
            it.
          </li>
        </ul>
      </CaseSection>

      <CaseSection id="results" title="Results">
        <p>
          All seven acceptance targets were met. The Bayesian model (M1) beats both baselines at every cutoff, and its advantage over the
          prior-only model grows as the race goes on.
        </p>
        <DataTable
          caption="Median over races. M0: driver's flat average pace. M0b: same model structure with shared parameters left at the prior. M1: full in-race Bayesian update."
          columns={["Model · cutoff", "Races", "Lap RMSE (s)", "Remaining-time error (s)", "80% coverage"]}
          rows={[
            ["M0 · 50%", 62, "1.582", "30.54", "–"],
            ["M0b · 50%", 62, "0.852", "9.23", "81.8%"],
            ["M1 · 50%", 62, "0.811", "9.17", "80.8%"],
            ["M0 · 75%", 62, "1.414", "15.19", "–"],
            ["M0b · 75%", 62, "0.859", "5.60", "81.5%"],
            ["M1 · 75%", 62, "0.767", "4.03", "80.2%"],
          ]}
        />
        <Figure caption="Era-shift study on 2026, the first season of new regulations. Forecast error under three prior settings: priors from 2022–2025 only (a), priors updated race by race through 2026 (b), and in-race updating only (c). Past half distance, in-race data alone matches or beats priors from the old era.">
          <FigurePlate src="/work/undercut-era-shift.png" alt="Line charts of M1 lap RMSE and remaining-time error on 2026 races by prior setting and race-distance cutoff" sizes="(max-width: 1024px) 100vw, 860px" className="!aspect-[1170/468]" />
        </Figure>
      </CaseSection>

      <CaseSection id="limits" title="What I'd flag">
        <ul>
          <li>
            <strong>The prior does most of the work early.</strong> At half distance the prior-only model is already at 9.23 s against M1&apos;s
            9.17 s. The in-race update pays off late: 0.767 s against 0.859 s lap RMSE at 75%.
          </li>
          <li>
            <strong>The safety-car model barely beats a constant rate</strong> on 2026 (log-loss 0.0915 against 0.0920). It passes its target,
            but that&apos;s a thin margin.
          </li>
          <li>Dry races only, one driver at a time, and no live timing data. Wet races are flagged and scored as out of scope.</li>
        </ul>
      </CaseSection>

      <CaseSection id="next" title="What's next">
        <p>
          Finishing the strategy engine and a static site with an in-browser engine. Then the real test: forecasts frozen before each race and
          scored in public afterward, starting with Abu Dhabi 2026 if the pre-race checks pass, otherwise the 2027 season opener.
        </p>
        <p className="text-sm text-faint">
          Timing data from TracingInsights (Apache-2.0). Not affiliated with Formula 1, the FIA or any team.
        </p>
      </CaseSection>
    </article>
  );
}
