import Image from "next/image";
import type { Project } from "@/types/project";
import ProjectVisual from "@/components/ui/ProjectVisuals";

interface ProjectCardProps {
  project: Project;
}

/**
 * One card design for every project. Stacked on mobile, side-by-side on
 * tablet (full-width rows), and three equal columns on desktop. Links are
 * only rendered when the project actually has them.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-border-subtle bg-bg-secondary transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-border-default hover:shadow-[var(--shadow-sm)] md:flex-row lg:flex-col">
      {/* Thumbnail — a real screenshot when provided, otherwise the concept visual */}
      <div className="border-b border-border-subtle bg-bg-primary/60 md:flex md:w-2/5 md:shrink-0 md:items-center md:border-b-0 md:border-r lg:block lg:w-full lg:border-b lg:border-r-0">
        {project.thumbnail ? (
          <div className="relative aspect-video w-full">
            <Image
              src={project.thumbnail}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-full">
            <ProjectVisual slug={project.slug} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="rounded-[6px] bg-accent-muted px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent">
              Featured
            </span>
          )}
          <span className="rounded-[6px] bg-accent-muted px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent">
            {project.status === "completed" ? "Completed" : "In Progress"}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold text-text-primary">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-[1.65] text-text-secondary">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-[6px] border border-border-default px-2.5 py-0.5 font-mono text-[0.75rem] text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {hasLinks && (
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border-subtle pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub`}
                  className="font-mono text-[0.8125rem] text-text-secondary transition-colors duration-150 hover:text-accent"
                >
                  GitHub →
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live demo`}
                  className="font-mono text-[0.8125rem] text-text-secondary transition-colors duration-150 hover:text-accent"
                >
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}