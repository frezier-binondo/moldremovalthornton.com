import React from "react";
import Link from "next/link";
import { MapPin, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { CallNowButton } from "./CallNowButton";
import { SITE_CONFIG, SERVICE_SLUGS, LOCATION_SLUGS } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink-950 bg-ink-950 text-slate-200 pb-24 md:pb-0">
      {/* Upper Feature Band: Visible Interactive Map + Direct Dispatch Showcase */}
      <div className="border-b border-white/10 bg-ink-900">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Thornton CO • Live Coverage Area
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-alabaster sm:text-4xl">
                Immediate Phone-Only Mold Containment Across Adams County
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                No slow web forms or callbacks. Tap Call Now to connect straight with a local
                Thornton specialist for containment guidance, moisture triage, and rapid dispatch.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <CallNowButton variant="secondary" size="lg" showPulse />
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-light inline-flex items-center gap-1 text-sm"
                >
                  <span>Open Service Map on Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border-2 border-amber-400/50 bg-ink-950 shadow-[8px_8px_0px_rgba(245,158,11,0.3)]">
                <iframe
                  title="Mold Removal Thornton CO Google Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Typographic Directory */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300">
              Certified residential and commercial mold inspection, black mold abatement, basement
              and attic remediation, and HEPA air scrubbing serving Thornton, CO and five nearby
              Front Range markets.
            </p>
            <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Thornton, CO • Adams &amp; Broomfield Counties</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Phone-Only Dispatch • Zero Lead Forms</span>
              </div>
            </div>
          </div>

          {/* 9 Services Directory */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              01 // 9 Mold Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              <li className="sm:col-span-2">
                <Link href="/services" className="body-link-light">
                  All Services Silo Overview
                </Link>
              </li>
              {SERVICE_SLUGS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 Nearby Markets */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              02 // Locations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/locations" className="body-link-light">
                  Regional Hub
                </Link>
              </li>
              {LOCATION_SLUGS.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400"
                  >
                    {l.city}, {l.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              03 // Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 hover:text-amber-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 hover:text-amber-300">
                  Mold Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 hover:text-amber-300">
                  10 FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 hover:text-amber-300">
                  Contact &amp; Map
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="text-slate-300 underline decoration-amber-400/35 underline-offset-4 hover:text-amber-300">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono text-[11px] text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. Certified Local Mold Remediation — Thornton, CO.
          </p>
          <a
            href={SITE_CONFIG.mapShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-amber-400/40 underline-offset-4 hover:text-amber-300"
          >
            Thornton CO Map Reference
          </a>
        </div>
      </div>
    </footer>
  );
}
