import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border-subtle py-14 md:py-20 lg:py-32">
      <Container>
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.08em] text-text-tertiary">
            <span className="font-semibold text-accent">04</span> — Projects
          </h2>

          {projects.length === 0 ? (
            <p className="mt-6 max-w-[520px] text-base leading-[1.6] text-text-tertiary">
              Projects are currently in development and will be added here soon.
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}