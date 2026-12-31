/** Every case study uses the same five sections, in this order. */
export type CaseStudySectionLabel = "Abstract" | "Context" | "Problem" | "Analysis" | "Outcome";

export type CaseStudySection = {
  label: CaseStudySectionLabel;
  body?: string;
  steps?: string[];
  cards?: { title: string; body: string }[];
  quote?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  year: number;
  /** Kept for older components: "CASE STUDY · year". */
  category: string;
  tagline: string;
  /** Short line on the homepage. */
  summary: string;
  readTime: string;
  tags: string[];
  pdf: string;
  pdfNote: string;
  lens: string;
  focus: string;
  outcome: string;
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ronin",
    title: "Ronin",
    year: 2024,
    category: "CASE STUDY · 2024",
    tagline: "A blockchain gaming case study on scalability, cost and infrastructure in play to earn games.",
    summary: "Blockchain gaming",
    readTime: "6 min read",
    tags: ["Infrastructure", "Scalability", "Web3"],
    pdf: "/pdf/ronin.pdf",
    pdfNote: "The complete analysis, with flows and references.",
    lens: "Infrastructure decisions become UX decisions",
    focus: "Scalability, cost and economic feedback loops",
    outcome: "A clear model for sustainable play to earn systems",
    sections: [
      {
        label: "Abstract",
        body: "When every move in a game is a transaction, the network becomes part of the gameplay. This study looks at what that means for design.",
      },
      {
        label: "Context",
        body: "Play to earn games turn every action into a transaction, so the chain underneath shapes how the game feels. The study asks:",
        steps: [
          "How transaction fees and latency act as design constraints",
          "Where economic friction breaks the gameplay loop",
          "Why cheap and fast isn't enough without trust and consistency",
          "How chain architecture shapes retention and pacing",
        ],
      },
      {
        label: "Problem",
        body: "High transaction fees and slow confirmations made gameplay feel unreliable. Players felt the infrastructure every time they acted.",
      },
      {
        label: "Analysis",
        body: "User flows were mapped against network bottlenecks to find where the biggest pain points actually sat.",
      },
      {
        label: "Outcome",
        quote: "Layer 2 chains make play cheaper and more responsive, but only when the UX makes that reliability visible.",
      },
    ],
  },
  {
    slug: "conserving-knowledge",
    title: "Conserving Knowledge",
    year: 2023,
    category: "CASE STUDY · 2023",
    tagline: "How teams retain insight in collaborative, project based work.",
    summary: "Organisational learning",
    readTime: "7 min read",
    tags: ["Systems thinking", "Organisational learning", "Collaboration"],
    pdf: "/pdf/conserving-knowledge.pdf",
    pdfNote: "The complete study, with method and sources.",
    lens: "Knowledge loss is a leadership and design problem, not a documentation problem",
    focus: "Tacit knowledge transfer across project based organisations",
    outcome: "A framework for designing learning into culture",
    sections: [
      {
        label: "Abstract",
        body: "A systems level study of how organisations can keep and reuse what they learn from projects, and why documentation first approaches fall short.",
      },
      {
        label: "Context",
        body: "Project based organisations produce huge amounts of knowledge, and still keep repeating the same mistakes.",
      },
      {
        label: "Problem",
        body: "The most valuable knowledge is tacit. It lives in people and relationships, while reports mostly capture what is explicit.",
      },
      {
        label: "Analysis",
        body: "Learning should be treated as infrastructure, process and culture, and prioritised alongside time, cost and delivery.",
        cards: [
          { title: "Roundtables", body: "Dialogue across roles and projects" },
          { title: "Simulations", body: "Practising decisions before they matter" },
          { title: "Reflection", body: "Structured time to look back" },
          { title: "Continuity", body: "Keeping people who carry knowledge together" },
        ],
      },
      {
        label: "Outcome",
        body: "Learning depends on reflection, trust and openness. Performance improves as a result of learning, not the other way round.",
        quote: "Organisations that design for learning gain adaptability, resilience and the capacity to innovate.",
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy {
  const i = caseStudies.findIndex((s) => s.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
