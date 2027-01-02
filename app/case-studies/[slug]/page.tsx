import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { Body, NextLink, PageHeader, PageNav, Section, Steps, container } from "@/components/editorial";
import { caseStudies, getCaseStudyBySlug, getNextCaseStudy } from "@/data/casestudies";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: Props) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: `${study.title} — Kristine Bjørgan`,
    description: study.tagline,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const next = getNextCaseStudy(study.slug);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <PageNav counter={`Case study ${pad(index + 1)} / ${pad(caseStudies.length)}`} />
      <PageHeader kicker={`Case study · ${study.year} · ${study.readTime}`} title={study.title} tagline={study.tagline}>
        <ul className="mt-8 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <li key={tag} className="inline-flex min-h-[32px] items-center rounded-full border border-ink px-3.5 text-[13px]">
              {tag}
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className={`${container} grid gap-8 pt-20 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]`}>
        {[
          { label: "Lens", body: study.lens },
          { label: "Focus", body: study.focus },
          { label: "Outcome", body: study.outcome },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-2.5 border-t border-ink pt-4">
            <span className="text-[12px] uppercase tracking-[0.12em] text-soft">{item.label}</span>
            <span className="text-[17px] leading-normal">{item.body}</span>
          </div>
        ))}
      </div>

      <main className={container}>
        {study.sections.map((section, i) => (
          <Section key={section.label} n={i + 1} label={section.label}>
            {section.body && <Body className={section.steps ? "mb-8" : ""}>{section.body}</Body>}
            {section.steps && <Steps items={section.steps} />}
            {section.cards && (
              <div className="mt-10 grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
                {section.cards.map((card, j) => (
                  <div key={card.title} className="border-t border-ink pt-4">
                    <div className="text-[13px] text-soft">{String(j + 1).padStart(2, "0")}</div>
                    <div className="mt-3 whitespace-nowrap font-display text-[22px] font-light leading-[1.2]">{card.title}</div>
                    <p className="mt-2.5 text-[15px] leading-[1.55] text-soft">{card.body}</p>
                  </div>
                ))}
              </div>
            )}
            {section.quote && (
              <p className={`max-w-[820px] font-display font-light text-[clamp(24px,2.4vw,32px)] leading-[1.3] ${section.body ? "mt-8" : ""}`}>
                {section.quote}
              </p>
            )}
          </Section>
        ))}

        <div className="mt-[88px] flex flex-wrap items-center justify-between gap-6 bg-panel p-10">
          <div>
            <div className="whitespace-nowrap font-display text-[clamp(22px,2vw,28px)] font-light">Read the full study</div>
            <p className="mt-2 text-[15px] text-soft">{study.pdfNote}</p>
          </div>
          <a
            href={study.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-full bg-ink px-7 text-[15px] text-white transition-opacity hover:opacity-85"
          >
            Open PDF ↗
          </a>
        </div>
      </main>

      <NextLink href={`/case-studies/${next.slug}`} kicker="Next case study" title={next.title} />
      <Footer />
    </>
  );
}
