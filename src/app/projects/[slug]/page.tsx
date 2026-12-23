import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { name: "My role", value: project.role },
    { name: "Context", value: project.context },
    { name: "When", value: project.when },
    { name: "Status", value: project.status },
  ];

  return (
    <article className="mx-auto max-w-[1248px] px-6 pb-24 pt-8 sm:pt-12">
      <Link href="/#projects" className="inline-flex items-center gap-2 py-2 text-base text-body underline-offset-4 hover:text-accent hover:underline">
        <ArrowLeft aria-hidden className="size-4" />
        All projects
      </Link>
      <h1 className="mt-4 text-[clamp(2.5rem,6.2vw,4.75rem)] font-display leading-[1.05] tracking-[-0.015em]">{project.name}</h1>
      <p className="mt-6 max-w-[46rem] text-xl leading-normal text-body sm:text-2xl sm:leading-normal">{project.intro}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        {project.live && (
          <ButtonLink href={project.live}>
            Visit {project.name}
            <ArrowUpRight aria-hidden className="size-5" />
          </ButtonLink>
        )}
        {project.code ? (
          <ButtonLink href={project.code} variant={project.live ? "secondary" : "primary"}>
            View the code
            <ArrowUpRight aria-hidden className="size-5" />
          </ButtonLink>
        ) : (
          <p className="inline-flex items-center gap-2 text-body">
            <Lock aria-hidden className="size-5" />
            {project.codeNote}
          </p>
        )}
      </div>

      <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.name}>
            <dt className="text-base text-body">{fact.name}</dt>
            <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ProjectGallery slug={project.slug} />

      <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h2 className="text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]">{project.team || project.code === null ? "What I did" : "What I built"}</h2>
          {project.team && <p className="mt-3 text-body">{project.team}</p>}
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {project.work.map((item) => (
            <div key={item.title} className="py-6">
              <dt className="text-xl font-display leading-snug sm:text-2xl">{item.title}</dt>
              <dd className="mt-1.5 max-w-[38rem] text-body">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.features.length > 0 && (
        <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 className="text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]">What it covers</h2>
          <ul className="list-disc space-y-2 pl-5 text-xl marker:text-accent">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className="text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]">Built with</h2>
        <p className="text-xl leading-relaxed">{project.stack.join(", ")}</p>
      </section>

      <Link href={`/projects/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 rounded-md bg-wash p-7 sm:p-10">
        <span>
          <span className="block text-body">Next project</span>
          <span className="mt-1 block text-2xl font-display tracking-[-0.01em] group-hover:text-accent sm:text-4xl">{next.name}</span>
        </span>
        <ArrowRight aria-hidden className="size-8 shrink-0 text-accent" />
      </Link>
    </article>
  );
}
