import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock, MapPin } from "lucide-react";
import { CallNowButton } from "./CallNowButton";
import { AnimatedSection } from "./AnimatedSection";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
  badges?: string[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  breadcrumbs,
  badges = [
    "24/7 Phone-Only Rapid Dispatch",
    "IICRC S520 Containment Protocols",
    "Serving Thornton & Adams County, CO",
  ],
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink-950 bg-alabaster editorial-grid-bg text-ink-950">
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-700"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-copper-500" aria-hidden="true" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="underline decoration-cobalt-500/50 underline-offset-4 hover:text-ink-950 hover:decoration-copper-500"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-bold text-ink-950">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <AnimatedSection className="lg:col-span-7" direction="up">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-ink-950/20 bg-sand-100 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-900">
              <span className="h-2 w-2 rounded-full bg-copper-500 animate-pulse" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl border-l-4 border-copper-500 pl-5 text-base leading-relaxed text-ink-800 sm:text-lg">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <CallNowButton size="lg" showPulse />
              <div className="font-mono text-[11px] leading-relaxed text-ink-700">
                <p className="font-bold uppercase tracking-wider text-ink-950">
                  Direct Specialist Phone Line
                </p>
                <p>No forms • No waiting • Immediate Thornton triage</p>
              </div>
            </div>

            {/* Crisp Architectural Telemetry Strip */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t-2 border-ink-950/15 pt-6 sm:grid-cols-3">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-ink-950/10 bg-white/85 px-3.5 py-2.5 text-xs font-semibold text-ink-900 shadow-xs"
                >
                  {i === 0 ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" aria-hidden="true" />
                  ) : i === 1 ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" aria-hidden="true" />
                  ) : (
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  )}
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Architectural Framed Right Image Column */}
          <AnimatedSection className="lg:col-span-5" direction="right" delay={0.1}>
            <div className="relative">
              {/* Decorative offset brass/indigo architectural block */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-ink-950 bg-amber-300/80"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border-2 border-ink-950 bg-ink-950">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-transparent to-transparent" />
                </div>

                {/* Floating Technical Stamp */}
                <div className="flex items-center justify-between gap-3 border-t-2 border-ink-950 bg-ink-950 px-5 py-4 text-alabaster">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                      HEPA 99.97% // 0.3 MICRONS
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200">
                      Thornton Certified Containment Crew
                    </p>
                  </div>
                  <CallNowButton variant="secondary" size="sm" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
