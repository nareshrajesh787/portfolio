import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectRow } from "@/components/work/ProjectRow";
import { moreWork, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Naresh Rajesh: Undercut (Bayesian F1 race strategy), Sargassum Forecast (satellite + ocean-drift seaweed forecasting), AI assistants for nonprofits, SpeechScore and Clarity.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="w-full pb-24">
      <PageHeader
        kicker="Work"
        title="Selected work"
        lede="Forecasting systems, AI tools and apps I've built. Every project links to its code, and two have full write-ups."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <section aria-label="Projects" className="space-y-5">
          {projects.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </section>

        <section aria-labelledby="more">
          <details className="group rounded-2xl border border-line-strong">
            <summary className="flex items-center justify-between cursor-pointer list-none px-5 md:px-6 py-4 [&::-webkit-details-marker]:hidden">
              <h2 id="more" className="text-lg font-semibold">
                More, including earlier work
              </h2>
              <span className="text-sm text-muted group-open:hidden">Show</span>
              <span className="text-sm text-muted hidden group-open:inline">Hide</span>
            </summary>
            <ul className="divide-y divide-line border-t border-line">
              {moreWork.map((w) => (
                <li key={w.title} className="px-5 md:px-6 py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-8">
                  <p>
                    <span className="text-ink font-medium">{w.title}</span>
                    <span className="text-muted"> · {w.detail}</span>
                  </p>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-ink hover:text-accent transition-colors whitespace-nowrap"
                  >
                    Code <ArrowUpRight className="ml-0.5 h-3.5 w-3.5 text-faint" />
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </section>
      </div>
    </div>
  );
}
