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
    <section className="relative overflow-hidden border-b border-slate-200/70 hero-mesh">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="underline decoration-sky-400/50 underline-offset-4 hover:text-blue-700 hover:decoration-blue-600"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-slate-900">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Sleek Modern Left Column */}
          <AnimatedSection className="lg:col-span-6" direction="up">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-xs backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem]">
              {title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <CallNowButton size="lg" showPulse />
              <div className="text-xs leading-relaxed text-slate-500">
                <p className="font-semibold text-slate-900">Direct Specialist Line</p>
                <p>No forms • Instant Thornton triage</p>
              </div>
            </div>

            {/* Clean Glass Trust Pills */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 py-3 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-sm"
                >
                  {i === 0 ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  ) : i === 1 ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" aria-hidden="true" />
                  ) : (
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  )}
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Floating High-Impact Photo + Glassmorphic Overlay Card */}
          <AnimatedSection className="lg:col-span-6" direction="right" delay={0.1}>
            <div className="relative">
              {/* Soft ambient blue-cyan halo */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-500/20 via-cyan-400/15 to-transparent blur-2xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-900 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.22)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                </div>

                {/* Floating Apple-style Frosted Glass Telemetry Card */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-slate-950/75 px-5 py-3.5 text-white backdrop-blur-xl">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                      99.97% HEPA Negative Air
                    </p>
                    <p className="text-xs font-medium text-slate-200">
                      Certified Thornton Containment Crew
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
