import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import {
  Body, FactRow, Figure, NextLink, PageHeader, PageNav, Points, Section, StackGrid, Steps, container,
} from "@/components/editorial";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Kristine Bjørgan`,
    description: project.tagline,
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = getNextProject(project.slug);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <PageNav counter={`${pad(index + 1)} / ${pad(projects.length)}`} />
      <PageHeader kicker={project.kicker} title={project.name} tagline={project.tagline} />

      <div className={`${container} pt-14`}>
        <FactRow items={project.facts} />
      </div>

      <div className={`${container} mt-[72px]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.name}
          className={`aspect-video w-full bg-panel ${project.imageFit === "contain" ? "object-contain" : "object-cover"}`}
        />
      </div>

      <main className={container}>
        {project.sections.map((section, i) => (
          <Section key={section.label} n={i + 1} label={section.label}>
            {section.body && <Body className={section.steps || section.stack ? "mb-8" : ""}>{section.body}</Body>}
            {section.steps && <Steps items={section.steps} />}
            {section.stack && (
              <div className={section.steps ? "mt-10" : ""}>
                <StackGrid items={section.stack} />
              </div>
            )}
            {section.points && <Points items={section.points} />}
            {section.link && (
              <a
                href={section.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center text-[16px] underline underline-offset-[5px]"
              >
                {section.link.label}
              </a>
            )}
            {section.image && <Figure src={section.image.src} alt={section.image.alt} />}
          </Section>
        ))}
      </main>

      <NextLink href={`/projects/${next.slug}`} kicker="Next project" title={next.name} />
      <Footer />
    </>
  );
}
