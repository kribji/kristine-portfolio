"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/casestudies";
import { braid, geometry, lanePath, overSpans } from "@/lib/lines";
import ContactModal from "./ContactModal";

// Stripe colours. The thin one can be swapped for an accent later.
const THEME = {
  bg: "#FFFFFF",
  thick: "#0A0A0A",
  mid: "#0A0A0A",
  thin: "#0A0A0A",
  text: "#0A0A0A",
  muted: "#4A4A4A",
  track: "#DDDDDD",
};

const ABOUT = [
  "At heart I\u2019m a frontend developer and product builder, working where UX, systems thinking, architecture and code meet. I have formal frontend training and a degree in project management.",
  "I design and build calm, minimal web experiences from concept to deployment, from focused websites and webshops to AI-powered SaaS products I\u2019ve built solo. I work with a limited number of clients, with direct communication and intentional decisions.",
];
const TOOLS = "Next.js · React · TypeScript · Tailwind · Supabase · Anthropic API · Three.js · Shopify Storefront API · Figma";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function LinesHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ W: 1440, H: 900 });
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);

    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = rootRef.current;
      if (!el) return;
      const W = el.clientWidth;
      const H = window.innerHeight;
      setSize((s) => (s.W === W && s.H === H ? s : { W, H }));
      const r = el.getBoundingClientRect();
      const span = r.height - H;
      setP(span > 0 ? clamp(-r.top / span) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const { W, H } = size;
  const g = useMemo(() => geometry(W, H), [W, H]);
  const paths = useMemo(() => {
    const b = braid(g);
    return {
      thick: lanePath(g.pts, g.dThick, g.R, []),
      mid: lanePath(g.pts, 0, g.R, b.mid),
      thin: lanePath(g.pts, g.dThin, g.R, b.thin),
      clipMid: overSpans(g.pts, b.mid),
      clipThin: overSpans(g.pts, b.thin),
    };
  }, [g]);

  if (reduced) {
    return (
      <>
        <StaticHome onContact={() => setContactOpen(true)} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </>
    );
  }

  // Where the head of the stripes is, and where the camera looks.
  const sHead = Math.max(0.015 * g.L, p * g.L);
  let seg = 0;
  while (seg < g.lens.length - 1 && sHead > g.cum[seg + 1]) seg++;
  const t = (sHead - g.cum[seg]) / g.lens[seg];
  const a = g.pts[seg];
  const b = g.pts[seg + 1];
  const hx = a[0] + (b[0] - a[0]) * t;
  const hy = a[1] + (b[1] - a[1]) * t;
  const camX = Math.min(g.camMaxX, Math.max(0, hx - g.anchor * W));
  const camY = Math.max(0, hy - g.aY * H);
  const off = 1 - sHead / g.L;

  const reveal = (row: number) => {
    const i = row * 2;
    const tt = (sHead - g.cum[i]) / g.lens[i];
    const o = clamp((tt - (row === 0 ? 0.3 : 0.4)) / 0.3);
    return {
      style: { opacity: o, transform: `translateY(${(1 - o) * 28}px)`, pointerEvents: o > 0.5 ? "auto" : "none" } as const,
      hidden: o < 0.5,
    };
  };
  const hero = reveal(0);
  const work = reveal(1);
  const about = reveal(2);
  const cases = reveal(3);
  const contact = reveal(4);

  const colW = (g.anchor - 0.07) * W - g.band + 0.07 * W - g.m;
  const colL = (X: number) => X - g.band - colW;
  const top = g.topGap + g.dThick;
  const tab = (hidden: boolean) => (hidden ? -1 : undefined);

  const stroke = (d: string, color: string, width: number) => (
    <path d={d} fill="none" stroke={color} strokeWidth={width} pathLength={1} strokeDasharray="1 1" strokeDashoffset={off} />
  );

  return (
    <div ref={rootRef} style={{ position: "relative", height: Math.round(g.L * 0.8 + H), background: THEME.bg, color: THEME.text }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute", left: 0, top: 0,
            width: Math.round(g.X[4] + 200), height: Math.round(g.Y[4] + H),
            transform: `translate3d(${-camX}px, ${-camY}px, 0)`, willChange: "transform",
          }}
        >
          <svg width={Math.round(g.X[4] + 200)} height={Math.round(g.Y[4] + H)} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <clipPath id="kb-over-thin"><path d={paths.clipThin} /></clipPath>
              <clipPath id="kb-over-mid"><path d={paths.clipMid} /></clipPath>
            </defs>
            {stroke(paths.thin, THEME.thin, g.wThin)}
            {stroke(paths.mid, THEME.mid, g.wMid)}
            {stroke(paths.thick, THEME.thick, g.wThick)}
            <g clipPath="url(#kb-over-mid)">{stroke(paths.mid, THEME.mid, g.wMid)}</g>
            <g clipPath="url(#kb-over-thin)">{stroke(paths.thin, THEME.thin, g.wThin)}</g>
          </svg>

          <section aria-label="Intro" style={{ position: "absolute", top: g.Y[0] + top, left: g.m, width: g.X[0] - g.band - g.m, ...hero.style }}>
            <h1 className="font-display" style={{ margin: 0, fontWeight: 400, fontSize: "clamp(56px, min(10vw, 17vh), 168px)", lineHeight: 0.88, letterSpacing: "-0.02em" }}>
              Kristine<br />Bjørgan
            </h1>
            <p style={{ margin: "32px 0 0", maxWidth: 440, fontSize: "clamp(15px, 1.2vw, 18px)", lineHeight: 1.6, color: THEME.muted }}>
              Frontend developer, AI builder and concept designer, working where UX, systems thinking and code meet.
            </p>
          </section>

          <section id="work" aria-label="Projects" style={{ position: "absolute", top: g.Y[1] + top, left: colL(g.X[1]), width: colW, ...work.style }}>
            <h2 className="small-caps" style={{ margin: "0 0 20px", fontSize: 12 }}>Projects</h2>
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                tabIndex={tab(work.hidden)}
                className="group flex items-baseline justify-between gap-4 py-[clamp(12px,2.2vh,20px)]"
                style={{ borderTop: `1px solid ${THEME.text}`, borderBottom: i === projects.length - 1 ? `1px solid ${THEME.text}` : undefined }}
              >
                <span className="flex flex-col gap-1.5">
                  <span className="font-display" style={{ fontSize: "clamp(28px, min(3.4vw, 6.5vh), 52px)", lineHeight: 1 }}>{project.name}</span>
                  <span style={{ fontSize: 14, color: THEME.muted }}>{project.summary}</span>
                </span>
                <span className="flex items-baseline gap-4 whitespace-nowrap" style={{ fontSize: 13, color: THEME.muted }}>
                  {project.category} · {project.year}
                  <span aria-hidden="true" className="text-[20px] transition-transform duration-200 group-hover:translate-x-1.5" style={{ color: THEME.text }}>→</span>
                </span>
              </Link>
            ))}
          </section>

          <section id="about" aria-label="About" style={{ position: "absolute", top: g.Y[2] + top, left: colL(g.X[2]), width: colW, ...about.style }}>
            {ABOUT.map((text, i) => (
              <p key={i} style={{ margin: i ? "16px 0 0" : 0, maxWidth: 560, fontSize: 16, lineHeight: 1.65, color: THEME.muted }}>{text}</p>
            ))}
            <p style={{ margin: "28px 0 0", fontSize: 13, lineHeight: 1.7, color: THEME.muted }}>{TOOLS}</p>
          </section>

          <section aria-label="Case studies" style={{ position: "absolute", top: g.Y[3] + top, left: colL(g.X[3]), width: colW, ...cases.style }}>
            <h2 className="small-caps" style={{ margin: "0 0 20px", fontSize: 12 }}>Case studies</h2>
            {caseStudies.map((study, i) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                tabIndex={tab(cases.hidden)}
                className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-[clamp(14px,2.6vh,24px)]"
                style={{ borderTop: `1px solid ${THEME.text}`, borderBottom: i === caseStudies.length - 1 ? `1px solid ${THEME.text}` : undefined }}
              >
                <span className="font-display" style={{ fontSize: "clamp(34px, min(4.6vw, 8vh), 72px)", lineHeight: 1 }}>{study.title}</span>
                <span className="flex items-baseline gap-4" style={{ fontSize: 13, color: THEME.muted }}>
                  {study.summary} · {study.year}
                  <span aria-hidden="true" className="text-[20px] transition-transform duration-200 group-hover:translate-x-1.5" style={{ color: THEME.text }}>→</span>
                </span>
              </Link>
            ))}
          </section>

          <section id="contact" aria-label="Contact" style={{ position: "absolute", top: g.Y[4] + top, left: g.camMaxX + g.m, width: W - 2 * g.m, ...contact.style }}>
            <h2 className="small-caps" style={{ margin: "0 0 20px", fontSize: 12 }}>Contact</h2>
            <p className="font-display" style={{ margin: 0, fontSize: "clamp(48px, min(8.5vw, 15vh), 140px)", lineHeight: 0.9, letterSpacing: "-0.01em" }}>
              Let&apos;s work<br />together.
            </p>
            <ContactLinks onContact={() => setContactOpen(true)} hidden={contact.hidden} />
          </section>
        </div>

        <div aria-hidden="true" style={{ position: "absolute", right: g.m, bottom: 32, width: 120, height: 1, background: THEME.track }}>
          <div style={{ height: 1, width: `${p * 100}%`, background: THEME.text }} />
        </div>
      </div>
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

function ContactLinks({ onContact, hidden = false }: { onContact: () => void; hidden?: boolean }) {
  const tab = hidden ? -1 : undefined;
  const link = "inline-flex min-h-[52px] items-center text-[15px] underline underline-offset-[6px]";
  return (
    <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3">
      <button
        type="button"
        onClick={onContact}
        tabIndex={tab}
        className="inline-flex min-h-[52px] items-center rounded-full bg-ink px-[30px] text-[15px] text-white transition-opacity hover:opacity-85"
      >
        Get in touch
      </button>
      <a href="https://www.linkedin.com/in/kristinebjorgan" target="_blank" rel="noopener noreferrer" tabIndex={tab} className={link}>LinkedIn</a>
      <a href="https://github.com/kribji" target="_blank" rel="noopener noreferrer" tabIndex={tab} className={link}>GitHub</a>
    </div>
  );
}

/** Same content, no motion: for people who ask for reduced motion. */
function StaticHome({ onContact }: { onContact: () => void }) {
  return (
    <main className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,64px)] py-24 text-ink">
      <h1 className="font-display text-[clamp(56px,10vw,140px)] font-normal leading-[0.9]">Kristine<br />Bjørgan</h1>
      <p className="mt-8 max-w-[440px] text-[17px] leading-relaxed text-soft">
        Frontend developer, AI builder and concept designer, working where UX, systems thinking and code meet.
      </p>
      <section id="work" className="mt-24">
        <h2 className="small-caps mb-5">Projects</h2>
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="flex items-baseline justify-between gap-4 border-t border-ink py-5 last:border-b">
            <span className="font-display text-[40px] leading-none">{project.name}</span>
            <span className="text-[13px] text-soft">{project.category} · {project.year} →</span>
          </Link>
        ))}
      </section>
      <section id="about" className="mt-24 max-w-[560px] text-[16px] leading-[1.65] text-soft">
        {ABOUT.map((text) => <p key={text} className="mt-4 first:mt-0">{text}</p>)}
        <p className="mt-7 text-[13px]">{TOOLS}</p>
      </section>
      <section className="mt-24">
        <h2 className="small-caps mb-5">Case studies</h2>
        {caseStudies.map((study) => (
          <Link key={study.slug} href={`/case-studies/${study.slug}`} className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink py-6 last:border-b">
            <span className="font-display text-[44px] leading-none">{study.title}</span>
            <span className="text-[13px] text-soft">{study.summary} · {study.year} →</span>
          </Link>
        ))}
      </section>
      <section id="contact" className="mt-24">
        <h2 className="small-caps mb-5">Contact</h2>
        <p className="font-display text-[clamp(48px,8vw,120px)] leading-[0.9]">Let&apos;s work<br />together.</p>
        <ContactLinks onContact={onContact} />
      </section>
    </main>
  );
}
