export type Fact = { label: string; value: string; href?: string };
export type StackItem = { label: string; value: string };

/** Every project uses the same five sections, in this order. */
export type ProjectSectionLabel = "Context" | "Challenge" | "Approach" | "Build" | "Outcome";

export type ProjectSection = {
  label: ProjectSectionLabel;
  body?: string;
  steps?: string[];
  image?: { src: string; alt: string };
  stack?: StackItem[];
  points?: string[];
  link?: { href: string; label: string };
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  year: number;
  /** Line under the title on the project page. */
  tagline: string;
  /** Short line on the homepage. */
  summary: string;
  /** Kicker above the title on the project page. */
  kicker: string;
  image: string;
  imageFit?: "cover" | "contain";
  url: string;
  facts: Fact[];
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "leados",
    name: "LeadOS",
    category: "AI SaaS",
    year: 2026,
    tagline: "An AI-powered B2B lead generation platform, built solo from concept to production.",
    summary: "AI-powered B2B lead generation, built solo.",
    kicker: "AI SaaS · Product · 2026",
    image: "/images/leados-agent.png",
    url: "https://www.leados.tech/",
    facts: [
      { label: "Role", value: "Solo founder, full stack developer" },
      { label: "Launched", value: "May 2026, paying users from day one" },
      { label: "Core stack", value: "Next.js, Supabase, Claude API" },
      { label: "Live", value: "leados.tech ↗", href: "https://www.leados.tech/" },
    ],
    sections: [
      {
        label: "Context",
        body: "Most prospecting tools optimise for volume. LeadOS bets that a short list of enriched, relevant contacts with real buying signals beats a long list of cold names.",
      },
      {
        label: "Challenge",
        body: "Sales teams spend too much time on prospecting that goes nowhere. Existing tools hand back raw data without context, need manual research on top, or barely work in markets with thin local data, like Norway.",
      },
      {
        label: "Approach",
        body: "One AI agent run takes a company from website to ready outreach:",
        steps: [
          "Builds an ideal customer profile from your website",
          "Finds matching companies and scans them for buying signals",
          "Enriches decision makers with verified emails",
          "Scores every lead and filters out disqualifiers",
          "Drafts outreach tailored to each signal",
        ],
        image: { src: "/images/leados-pipeline.png", alt: "LeadOS pipeline diagram" },
      },
      {
        label: "Build",
        body: "A full stack SaaS built alone: frontend, auth and database, AI and enrichment, email, payments through webhooks, and deployment. Norwegian company data from brreg.no gives it an edge in Scandinavia.",
        stack: [
          { label: "Frontend", value: "Next.js 14, TypeScript, Tailwind" },
          { label: "Data", value: "Supabase, PostgreSQL" },
          { label: "AI", value: "Claude API" },
          { label: "Enrichment", value: "Serper, FullEnrich, Hunter.io, brreg.no" },
          { label: "Email & payments", value: "Resend, Lemonsqueezy" },
          { label: "Hosting", value: "Vercel" },
        ],
      },
      {
        label: "Outcome",
        points: [
          "Product design from a blank page",
          "A multi source data pipeline",
          "Payments and plan limits",
          "Shipping to production, alone",
        ],
      },
    ],
  },
  {
    slug: "eveliina",
    name: "Eveliina",
    category: "Webshop",
    year: 2026,
    tagline: "Headless ceramics ecommerce and a digital presence for a ceramics artist.",
    summary: "Headless ceramics ecommerce.",
    kicker: "Webshop · E-commerce · 2026",
    image: "/images/eveliina1.png",
    url: "https://eveveliinastudio.com",
    facts: [
      { label: "Role", value: "Concept, UX/UI, frontend, Shopify integration" },
      { label: "Client", value: "A ceramics artist starting from zero" },
      { label: "Core stack", value: "Next.js, Shopify Storefront API" },
      { label: "Live", value: "eveveliinastudio.com ↗", href: "https://eveveliinastudio.com" },
    ],
    sections: [
      {
        label: "Context",
        body: "A calm, refined home for a ceramics artist, selling directly without the look of a default Shopify theme.",
      },
      {
        label: "Challenge",
        body: "There was no website. The goal was a digital space that feels like the artist's own work: quiet, tactile and unhurried.",
      },
      {
        label: "Approach",
        body: "Generous whitespace, restrained type, subtle motion and large images, so the ceramics lead and the usual ecommerce clutter falls away. Shaped over several rounds of feedback with the artist.",
        image: { src: "/images/eveliina2.png", alt: "Eveliina design approach" },
      },
      {
        label: "Build",
        body: "Shopify runs the commerce. Everything you see is custom:",
        steps: [
          "Next.js App Router with dynamic routes for collections and products",
          "Shopify Storefront API for inventory and checkout",
          "Custom API endpoints, so components only handle presentation",
          "Clean URLs in the form /shop/[collection]/[product]",
          "A normalised product data layer for a consistent UI",
        ],
        stack: [
          { label: "Frontend", value: "Next.js, TypeScript, Tailwind" },
          { label: "Commerce", value: "Shopify Storefront API" },
          { label: "Hosting", value: "Netlify" },
          { label: "Forms", value: "Formspree" },
        ],
      },
      {
        label: "Outcome",
        points: [
          "A production ready commerce base",
          "Editorial storytelling meets commerce",
          "New products without structural changes",
          "Ready for a CMS later",
        ],
        image: { src: "/images/eveliina3.png", alt: "Eveliina outcome" },
      },
    ],
  },
  {
    slug: "holidaze",
    name: "Holidaze",
    category: "Concept",
    year: 2024,
    tagline: "A conceptual travel platform exploring how digital services can evolve alongside digitally mature users.",
    summary: "Travel for digitally mature users.",
    kicker: "Concept · Travel · 2024",
    image: "/images/holidaze1.png",
    url: "https://holid4ze.netlify.app/",
    facts: [
      { label: "Role", value: "Concept, research, UX/UI, frontend" },
      { label: "Year", value: "2024" },
      { label: "Core stack", value: "React, Three.js, react-globe.gl" },
      { label: "Live", value: "holid4ze.netlify.app ↗", href: "https://holid4ze.netlify.app/" },
    ],
    sections: [
      {
        label: "Context",
        body: "A booking platform built as a critique: websites should empower users, not persuade them.",
      },
      {
        label: "Challenge",
        body: "Most booking sites lean on urgency, funnels and persuasion to push conversion. Holidaze asks what booking travel feels like when clarity and trust come first.",
      },
      {
        label: "Approach",
        body: "No strong visual hierarchy, no urgency cues, no funnel style calls to action. Instead a flat information structure, low contrast and gentle ambient motion, so clarity and trust come before conversion.",
        steps: [
          "A slowly rotating 3D globe is the main navigation",
          "Explore destinations spatially, country by country",
          "Scroll scaling and hover add quiet life",
          "Search and attribute filters on venue data",
          "Modular components keep logic apart from presentation",
        ],
        image: { src: "/images/holidaze2.png", alt: "Holidaze globe navigation" },
      },
      {
        label: "Build",
        body: "Some standard accessibility and performance optimisations were relaxed on purpose to protect the design. Lighthouse audits, WCAG checks and user testing confirmed it stayed usable.",
        stack: [
          { label: "Frontend", value: "React, Tailwind" },
          { label: "3D", value: "Three.js, react-globe.gl" },
          { label: "Data", value: "REST APIs" },
          { label: "Hosting", value: "Netlify" },
        ],
        link: { href: "https://github.com/Kristinebjorgan/holidaze", label: "View the code on GitHub ↗" },
      },
      {
        label: "Outcome",
        points: ["Effective without urgency", "Trust over conversion", "Calm by design", "A gentler idea of the web"],
        image: { src: "/images/holidaze3.png", alt: "Holidaze outcome" },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
