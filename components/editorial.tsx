import Link from "next/link";
import type { ReactNode } from "react";

// Shared building blocks for the project and case study pages.

export const container = "mx-auto max-w-[1280px] px-[clamp(20px,5vw,64px)]";
const label = "text-[12px] uppercase tracking-[0.12em] text-soft";

export function PageNav({ counter }: { counter: string }) {
  return (
    <nav className={`${container} flex items-center justify-between pt-7 text-[13px] uppercase tracking-[0.12em]`}>
      <Link href="/#work" className="inline-flex min-h-[44px] items-center transition-opacity hover:opacity-60">
        ← Work
      </Link>
      <span className="text-soft">{counter}</span>
    </nav>
  );
}

export function PageHeader({ kicker, title, tagline, children }: { kicker: string; title: string; tagline: string; children?: ReactNode }) {
  return (
    <header className={`${container} pt-[clamp(56px,9vw,120px)]`}>
      <p className="mb-6 text-[13px] uppercase tracking-[0.12em] text-soft">{kicker}</p>
      <h1 className="whitespace-nowrap font-display text-[clamp(34px,5.4vw,80px)] font-normal leading-none tracking-[-0.02em]">
        {title}
      </h1>
      <p className="mt-8 max-w-[640px] text-[clamp(19px,1.7vw,23px)] leading-[1.45] text-body">{tagline}</p>
      {children}
    </header>
  );
}

export function FactRow({ items }: { items: { label: string; value: string; href?: string }[] }) {
  return (
    <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-2">
          <span className={label}>{item.label}</span>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[16px] leading-normal underline underline-offset-[5px]">
              {item.value}
            </a>
          ) : (
            <span className="text-[16px] leading-normal">{item.value}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function Section({ n, label: name, children }: { n: number; label: string; children: ReactNode }) {
  return (
    <section className="flex flex-wrap gap-x-12 gap-y-6 pt-[88px]">
      <div className="flex flex-[1_1_240px] items-baseline gap-4">
        <span className="text-[13px] text-soft">{String(n).padStart(2, "0")}</span>
        <h2 className="text-[13px] font-normal uppercase tracking-[0.12em]">{name}</h2>
      </div>
      <div className="min-w-0 flex-[999_1_560px]">{children}</div>
    </section>
  );
}

export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-[680px] text-[18px] leading-[1.65] text-body ${className}`}>{children}</p>;
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="border-t border-ink">
      {items.map((item, i) => (
        <li key={item} className={`flex items-baseline gap-6 border-b py-[18px] ${i === items.length - 1 ? "border-ink" : "border-rule"}`}>
          <span className="min-w-[32px] text-[14px] text-soft">{"abcdefg"[i]}</span>
          <span className="text-[17px] leading-normal">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function StackGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="grid gap-x-8 border-t border-ink [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
      {items.map((item) => (
        <div key={item.label} className="border-b border-rule py-4">
          <div className={label}>{item.label}</div>
          <div className="mt-1.5 text-[16px]">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

export function Points({ items }: { items: string[] }) {
  return (
    <div className="grid gap-x-10 gap-y-7 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
      {items.map((item) => (
        <p key={item} className="border-t border-ink pt-4 text-[19px] leading-[1.4]">{item}</p>
      ))}
    </div>
  );
}

export function Figure({ src, alt, contain = false }: { src: string; alt: string; contain?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`mt-10 w-full bg-panel ${contain ? "object-contain" : "object-cover"} max-h-[640px]`} />
  );
}

export function NextLink({ href, kicker, title }: { href: string; kicker: string; title: string }) {
  return (
    <Link href={href} className="group mt-[120px] block border-t border-ink">
      <div className={`${container} flex flex-wrap items-end justify-between gap-4 pb-10 pt-8`}>
        <div>
          <div className="text-[13px] uppercase tracking-[0.12em] text-soft">{kicker}</div>
          <div className="mt-2.5 text-[clamp(24px,2.4vw,32px)] leading-[1.2] tracking-[-0.01em]">{title}</div>
        </div>
        <span aria-hidden="true" className="inline-block text-[clamp(24px,2.6vw,36px)] leading-none transition-transform duration-200 group-hover:translate-x-2.5">
          →
        </span>
      </div>
    </Link>
  );
}
