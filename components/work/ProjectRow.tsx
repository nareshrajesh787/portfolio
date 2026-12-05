import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { BrowserFrame, FigurePlate, PhoneFrame } from "@/components/ui/frames";
import type { Project, ProjectLink } from "@/lib/content";

/** A project as one row: image on the left, what it is and what it achieved on the right, then links. */
export function ProjectRow({ project }: { project: Project }) {
  const { image } = project;
  return (
    <article className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-8 p-5 md:p-6 rounded-2xl bg-surface border border-line-strong">
      <div className={image.kind === "phone" ? "flex justify-center items-center bg-band rounded-xl py-5" : ""}>
        <ProjectImage project={project} />
      </div>
      <div className="flex flex-col min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-xl md:text-2xl font-bold tracking-[-0.03em]">
            {project.caseStudy ? (
              <Link href={`/work/${project.slug}`} className="hover:text-accent transition-colors">
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <ProjectMeta project={project} />
        </div>
        <p className="text-muted leading-relaxed mt-2">{project.summary}</p>
        <p className="text-ink leading-relaxed mt-3">{project.result}</p>
        <p className="text-sm text-faint mt-3">{project.tags.join(" · ")}</p>
        <ProjectLinks links={project.links} className="mt-5 md:mt-auto md:pt-5" />
      </div>
    </article>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <span className="text-sm text-faint">
      {project.date}
      {project.status && ` · ${project.status}`}
    </span>
  );
}

/**
 * A larger card for the strongest projects: image on top, more room for the summary and result.
 * `wide` spans both columns with the image beside the text, at the same image width as its neighbours.
 */
export function FeaturedCard({ project, wide = false, sizes = "(max-width: 1024px) 100vw, 560px" }: { project: Project; wide?: boolean; sizes?: string }) {
  const layout = wide ? "lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-x-[68px]" : "";
  return (
    <article className={`flex flex-col gap-5 p-5 md:p-6 rounded-2xl bg-surface border border-line-strong ${layout}`}>
      <ProjectImage project={project} sizes={sizes} />
      <div className="flex flex-col flex-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-2xl md:text-[1.75rem] font-bold tracking-[-0.035em]">
            {project.caseStudy ? (
              <Link href={`/work/${project.slug}`} className="hover:text-accent transition-colors">
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <ProjectMeta project={project} />
        </div>
        <p className="text-muted leading-relaxed mt-2">{project.summary}</p>
        <p className="text-ink leading-relaxed mt-3">{project.result}</p>
        <p className="text-sm text-faint mt-3">{project.tags.join(" · ")}</p>
        <ProjectLinks links={project.links} className="mt-5 md:mt-auto md:pt-5" />
      </div>
    </article>
  );
}

/** Featured projects as large cards side by side (an odd last one spans the row), then the rest as rows. No group labels: size and order carry the ranking. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <div className="space-y-5">
      {featured.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} wide={featured.length % 2 === 1 && i === featured.length - 1} />
          ))}
        </div>
      )}
      {rest.map((p) => (
        <ProjectRow key={p.slug} project={p} />
      ))}
    </div>
  );
}

export function ProjectImage({ project, sizes = "(max-width: 768px) 100vw, 420px" }: { project: Project; sizes?: string }) {
  const { image } = project;
  if (image.kind === "phone") return <PhoneFrame src={image.src} alt={image.alt} sizes="160px" className="w-[130px]" />;
  if (image.kind === "figure") return <FigurePlate src={image.src} alt={image.alt} sizes={sizes} />;
  return <BrowserFrame src={image.src} alt={image.alt} sizes={sizes} />;
}

export function ProjectLinks({ links, className = "" }: { links: ProjectLink[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium ${className}`}>
      {links.map((link) => {
        const internal = link.href.startsWith("/");
        return (
          <li key={link.label}>
            {internal ? (
              <Link href={link.href} className="inline-flex items-center text-accent hover:brightness-110">
                {link.label} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            ) : (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-ink hover:text-accent transition-colors"
              >
                {link.label} <ArrowUpRight className="ml-0.5 h-3.5 w-3.5 text-faint" />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
