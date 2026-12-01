import { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import { activities, education, experience, honors, site, skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Naresh Rajesh: software engineering intern at iVue Robotics, co-founder of InnovateATL and LearnAI, FBLA chapter co-president, and Wharton Global Finalist in Atlanta.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="w-full pb-28">
      <PageHeader
        kicker={`About · ${site.location}`}
        title={
          <>
            I build ML and software systems, and the teams around them<span className="text-accent">.</span>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-20 md:space-y-24">
        {/* Story + photo */}
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5 text-lg text-muted leading-relaxed">
              <p>
                I&apos;m a software engineer in Atlanta, finishing high school at West Forsyth while taking Georgia Tech math and
                computer science through dual enrollment. Right now I&apos;m a software engineering intern at{" "}
                <span className="text-ink font-medium">iVue Robotics</span>, working on the data pipelines and backend behind a
                drone ground-control platform.
              </p>
              <p>
                On my own, I build forecasting systems and test them hard: a Bayesian F1 race-strategy engine and a satellite-driven
                seaweed forecast, both evaluated on data they never saw. Through LearnAI, I build AI tools now used by 110+ staff at
                four Georgia nonprofits.
              </p>
              <p>
                The business side matters to me too. I led the quantitative work for a Wharton Global Finalist investment team,
                co-founded InnovateATL, Georgia&apos;s largest high school startup competition, and lead one of the state&apos;s largest
                FBLA chapters.
              </p>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center h-12 px-6 mt-3 rounded-xl bg-accent text-on-accent font-semibold hover:brightness-110 transition"
              >
                View CV <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </div>
            <figure className="lg:col-span-6 rounded-2xl overflow-hidden border border-line-strong">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/innovateatl-demo.webp"
                  alt="Naresh Rajesh demoing a project with teammates at InnovateATL"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-[center_25%]"
                />
              </div>
            </figure>
          </div>
        </FadeIn>

        {/* Experience with outcomes */}
        <FadeIn>
          <section aria-labelledby="experience">
            <SectionTitle id="experience">Experience</SectionTitle>
            <ul className="divide-y divide-line border-y border-line">
              {experience.map((item) => (
                <li key={item.org} className="py-6 grid grid-cols-1 md:grid-cols-[minmax(0,18rem)_1fr] gap-2 md:gap-10">
                  <div>
                    <p className="text-lg font-semibold text-ink">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-line-strong hover:border-accent hover:text-accent transition-colors"
                        >
                          {item.org}
                        </a>
                      ) : (
                        item.org
                      )}
                    </p>
                    <p className="text-muted mt-0.5">{item.role}</p>
                    <p className="flex items-center gap-2 font-mono text-xs text-faint mt-1.5">
                      {item.current && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                      {item.date}
                    </p>
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-muted leading-relaxed marker:text-line-strong">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        {/* Leadership + honors side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          <FadeIn>
            <section aria-labelledby="leadership">
              <SectionTitle id="leadership">Leadership &amp; activities</SectionTitle>
              <ul className="divide-y divide-line border-y border-line">
                {activities.map((a) => (
                  <li key={a.org} className="py-4">
                    <p className="text-ink">
                      {a.role} · <span className="font-semibold">{a.org}</span>
                    </p>
                    <p className="text-sm text-muted mt-1">{a.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>

          <FadeIn delay={0.05}>
            <section aria-labelledby="honors">
              <SectionTitle id="honors">Honors</SectionTitle>
              <ul className="divide-y divide-line border-y border-line">
                {honors.map((h) => (
                  <li key={h.title + h.org} className="py-4">
                    <p className="text-ink font-medium">{h.title}</p>
                    <p className="text-sm text-muted mt-1">{h.org}</p>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        </div>

        {/* Education, skills, off-screen */}
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <SideCard title="Education">
              <p className="text-ink font-semibold">{education.school}</p>
              <p className="text-sm text-muted mt-1">{education.graduation}</p>
              <dl className="mt-4">
                <Stat label="Class rank" value={education.rank} />
              </dl>
              <div className="mt-5 pt-4 border-t border-line space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">Dual enrollment</p>
                {education.dualEnrollment.map((d) => (
                  <p key={d.school} className="text-sm text-muted">
                    <span className="text-ink font-medium">{d.school}</span>
                    {d.courses.length > 0 && <>: {d.courses.join(", ")}</>}
                  </p>
                ))}
              </div>
            </SideCard>

            <SideCard title="Skills">
              <div className="space-y-4">
                {skills.map((s) => (
                  <div key={s.group}>
                    <p className="text-sm text-ink font-medium mb-2">{s.group}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {s.items.map((item) => (
                        <li key={item} className="font-mono text-[11px] text-muted border border-line-strong px-2 py-0.5 rounded-md">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SideCard>

            <SideCard title="Off-screen">
              <p className="text-sm text-muted leading-relaxed">
                13 years of competitive soccer (captained my team to a regional league title), the gym, and too much time
                following Bayern Munich and the Atlanta Hawks.
              </p>
            </SideCard>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl md:text-3xl font-bold tracking-[-0.03em] mb-6">
      {children}
    </h2>
  );
}

function SideCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-surface border border-line-strong p-6 h-full">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-4">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-band border border-line px-3 py-2">
      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{label}</dt>
      <dd className="text-sm text-ink font-semibold mt-0.5">{value}</dd>
    </div>
  );
}
