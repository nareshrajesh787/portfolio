import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectImage, ProjectRow } from "@/components/work/ProjectRow";
import { moreWork, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Naresh Rajesh: Undercut (Bayesian F1 race strategy), Sargassum Forecast (satellite + ocean-drift seaweed forecasting), AI assistants for nonprofits, SpeechScore and Clarity.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const caseStudies = projects.filter((p) => p.caseStudy);
  const others = projects.filter((p) => !p.caseStudy);

  return (
    <div className="w-full pb-24">
      <PageHeader
        kicker="Work"
        title="Selected work"
        lede="Two in-depth case studies with held-out evaluations, then the products and tools I've built. Every project links to its code."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <section aria-labelledby="case-studies">
          <h2 id="case-studies" className="text-2xl md:text-3xl font-bold tracking-[-0.03em] mb-6">
            Case studies
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {caseStudies.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group flex flex-col gap-5 p-5 md:p-6 rounded-2xl bg-surface border border-line-strong hover:border-accent transition-colors"
              >
                <ProjectImage project={p} sizes="(max-width: 1024px) 100vw, 560px" />
                <div className="flex flex-col flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.035em] group-hover:text-accent transition-colors">{p.title}</h3>
                    <span className="text-sm text-faint">
                      {p.date} · {p.status}
                    </span>
                  </div>
                  <p className="text-muted leading-relaxed mt-2">{p.summary}</p>
                  <p className="text-ink leading-relaxed mt-3">{p.result}</p>
                  <span className="mt-6 md:mt-auto md:pt-6 inline-flex items-center text-sm font-semibold text-accent">
                    Read the case study <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="products">
          <h2 id="products" className="text-2xl md:text-3xl font-bold tracking-[-0.03em] mb-6">
            Products and tools
          </h2>
          <div className="space-y-5">
            {others.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </div>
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
