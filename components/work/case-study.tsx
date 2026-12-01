import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";
import { ProjectLinks } from "@/components/work/ProjectRow";
import type { Project } from "@/lib/content";

/** Top of a case-study page: back link, title, one-line result, and project facts. */
export function CaseStudyHeader({ project, subtitle, role }: { project: Project; subtitle: string; role: string }) {
  return (
    <header className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 md:pt-36 pb-12">
      <Link href="/work" className="inline-flex items-center text-sm text-muted hover:text-ink transition-colors">
        <ArrowLeft className="mr-1.5 h-4 w-4" /> All work
      </Link>
      <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent mt-8 mb-4">
        Case study{project.status ? ` · ${project.status}` : ""}
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.03]">{project.title}</h1>
      <p className="text-xl md:text-2xl text-muted leading-snug mt-3 max-w-3xl">{subtitle}</p>
      <p className="text-lg md:text-xl text-ink leading-relaxed mt-8 max-w-3xl border-l-2 border-accent pl-5">{project.result}</p>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4 mt-10 pt-6 border-t border-line text-sm">
        <Fact label="When">{project.date}</Fact>
        <Fact label="Role">{role}</Fact>
        <Fact label="Stack">{project.tags.join(", ")}</Fact>
        <Fact label="Links">
          <ProjectLinks links={project.links.filter((l) => !l.href.startsWith("/work"))} />
        </Fact>
      </dl>
    </header>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-faint mb-1">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

/** A numbered section of the write-up. Prose stays at a readable width; wide children can break out. */
export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
        <h2 id={id} className="lg:col-span-3 text-xl md:text-2xl font-bold tracking-[-0.03em]">
          {title}
        </h2>
        <div className="lg:col-span-9 min-w-0 space-y-5 text-[1.0625rem] text-muted leading-relaxed [&_strong]:text-ink [&_strong]:font-semibold [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-ink">
          {children}
        </div>
      </div>
    </section>
  );
}

/** Headline numbers. Each tile shows the value, what it measures, and what it is compared against. */
export function StatTiles({ stats }: { stats: { value: string; label: string; compare: string }[] }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl bg-surface border border-line-strong p-5">
          <dd className="text-4xl font-bold tracking-[-0.04em] text-accent tabular-nums">{s.value}</dd>
          <dt className="text-ink font-medium mt-2">{s.label}</dt>
          <p className="text-sm text-faint mt-1">{s.compare}</p>
        </div>
      ))}
    </dl>
  );
}

/** Plain data table, used as the exact-numbers view under every chart. */
export function DataTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line-strong">
      <table className="w-full text-sm text-left tabular-nums">
        <caption className="text-left text-faint px-4 pt-3 pb-2">{caption}</caption>
        <thead>
          <tr className="border-b border-line-strong">
            {columns.map((c, i) => (
              <th key={c} scope="col" className={`px-4 py-2.5 font-medium text-ink whitespace-nowrap ${i > 0 ? "text-right" : ""}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[0]) + String(row[1])} className="border-b border-line last:border-0">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-2.5 font-normal text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-2.5 text-right text-muted whitespace-nowrap">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A figure with a caption. */
export function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="!mt-8">
      {children}
      <figcaption className="text-sm text-faint mt-3 leading-relaxed">{caption}</figcaption>
    </figure>
  );
}

/**
 * Left-to-right data-flow diagram (stacks vertically on small screens). Each stage lists the components in it.
 * Built from HTML so it stays sharp, themed and readable at any width.
 */
export function Pipeline({ stages, label }: { stages: { title: string; items: string[] }[]; label: string }) {
  return (
    <ol aria-label={label} className="!mt-2 flex flex-col lg:flex-row lg:items-stretch gap-2">
      {stages.map((s, i) => (
        <li key={s.title} className="flex flex-col lg:flex-row lg:items-center gap-2 flex-1 min-w-0">
          <div className="flex-1 h-full rounded-xl bg-surface border border-line-strong p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent mb-2">
              {i + 1}. {s.title}
            </p>
            <ul className="!list-none !pl-0 !space-y-1 text-sm text-ink leading-snug">
              {s.items.map((item) => (
                <li key={item} className="!pl-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {i < stages.length - 1 && (
            <span className="self-center text-faint text-lg leading-none rotate-90 lg:rotate-0" aria-hidden>
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** One technical decision: what was chosen, and why. */
export function Decisions({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="!mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((d) => (
        <div key={d.title} className="rounded-xl bg-surface border border-line-strong p-5">
          <h3 className="text-ink font-semibold leading-snug">{d.title}</h3>
          <p className="text-[0.95rem] text-muted leading-relaxed mt-2">{d.body}</p>
        </div>
      ))}
    </div>
  );
}
