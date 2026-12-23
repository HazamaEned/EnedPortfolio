import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { projects } from "@/content/projects";

export function ProjectGrid() {
  return (
    <section id="projects" className="mx-auto max-w-[1248px] px-6 pb-24">
      <h2 className="text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]">Projects</h2>
      <ul className="mt-6 grid gap-7 lg:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.slug}
            // A card alone on the last row spans both columns.
            className="group relative flex flex-col overflow-hidden rounded-md border border-line-strong bg-card transition-colors focus-within:border-accent hover:border-accent lg:last:odd:col-span-2 lg:last:odd:flex-row lg:last:odd:*:w-1/2"
          >
            <div className="p-7">
              <h3 className="text-[1.75rem] font-display leading-tight tracking-[-0.01em]">
                <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-lg leading-snug sm:text-xl sm:leading-snug">{project.summary}</p>
              <p className="mt-3 text-base text-body">{project.role}</p>
            </div>
            <div className="mt-auto h-72 overflow-hidden bg-wash">
              <ProjectVisual project={project} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
