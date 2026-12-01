import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Section } from "@/components/ui/section";
import { ProjectRow } from "@/components/work/ProjectRow";
import { NowLine, NowPanel, NowProvider } from "@/components/home/Now";
import { experience, homeProjects, now, proof, site } from "@/lib/content";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 md:pt-36">
        <NowProvider items={now}>
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-20 items-center pb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent mb-6">
                Applied ML · Software Engineering · {site.location}
              </p>
              <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4rem] xl:text-[4.5rem] font-bold tracking-[-0.045em]">
                I build ML and software systems, <span className="text-accent">and the teams around them.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl mt-7">
                I&apos;m {site.name}, a software engineering intern at iVue Robotics. I build forecasting models, full-stack apps and AI
                tools for nonprofits, and I co-founded Georgia&apos;s largest high school startup competition.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-9">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-accent text-on-accent font-semibold hover:brightness-110 transition group"
                >
                  See my work <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-line-strong text-ink font-semibold hover:border-ink transition-colors"
                >
                  CV <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
            <NowPanel src="/innovateatl-speaking.jpg" alt="Naresh Rajesh speaking at InnovateATL" />
          </div>

          {/* Now + recognition share one row on wide screens */}
          <div className="flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-10 py-6 border-t border-line">
            <div className="flex-1 min-w-0">
              <NowLine />
            </div>
            <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-1 text-sm text-muted" aria-label="Recognition">
              {proof.map((p) => (
                <li key={p.strong}>
                  <span className="text-ink font-medium">{p.strong}</span> {p.rest}
                </li>
              ))}
            </ul>
          </div>
        </NowProvider>
      </section>

      <Section
        id="selected-work"
        title="Selected work"
        aside={
          <>
            <p>A race-strategy engine, a seaweed forecast, AI tools for nonprofits, and a speech coach.</p>
            <Link href="/work" className="inline-block mt-4 text-ink font-medium hover:text-accent transition-colors">
              All work →
            </Link>
          </>
        }
      >
        <div className="space-y-5">
          {homeProjects.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.05}>
              <ProjectRow project={p} />
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        id="experience"
        title="Experience & leadership"
        aside={
          <Link href="/about" className="inline-block text-ink font-medium hover:text-accent transition-colors">
            Full background →
          </Link>
        }
      >
        <ul className="divide-y divide-line border-y border-line">
          {experience.map((e) => (
            <li key={e.org} className="py-5 grid grid-cols-1 md:grid-cols-[minmax(0,15rem)_1fr] gap-1 md:gap-8">
              <div>
                <p className="text-ink font-semibold">{e.org}</p>
                <p className="text-sm text-faint mt-0.5">
                  {e.role} · {e.date}
                </p>
              </div>
              <p className="text-muted leading-relaxed">{e.highlight}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact" aside={<p>Open to research, internships, and interesting problems.</p>}>
        <p className="text-muted text-lg">The fastest way to reach me is email.</p>
        <a
          href={`mailto:${site.email}`}
          className="inline-block mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em] break-all sm:break-normal underline decoration-accent decoration-2 underline-offset-[8px] hover:text-accent transition-colors"
        >
          {site.email}
        </a>
        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-8 text-muted">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            LinkedIn ↗
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            GitHub ↗
          </a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            CV ↗
          </a>
        </div>
      </Section>
    </div>
  );
}
