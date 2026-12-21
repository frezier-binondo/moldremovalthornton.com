import React from "react";
import Link from "next/link";
import { MapPin, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { CallNowButton } from "./CallNowButton";
import { SITE_CONFIG, SERVICE_SLUGS, LOCATION_SLUGS } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300 pb-24 md:pb-0">
      {/* Subtle Ambient Blue Mesh Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Modern Glass Map Showcase Band */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Thornton, CO Live Service Area
              </span>
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Immediate Phone-Only Dispatch Across Adams County
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Skip waiting on slow web forms. Speak directly with a certified Thornton mold
                specialist for fast containment steps and rapid local response.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <CallNowButton size="lg" showPulse />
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
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl shadow-black/40">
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

      {/* Sleek Modern Directory */}
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-slate-400">
              Certified residential and commercial mold inspection, black mold abatement, basement
              and attic remediation, and HEPA air purification serving Thornton, CO and five
              bordering Front Range markets.
            </p>
            <div className="space-y-2.5 pt-1 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Thornton, CO • Adams &amp; Broomfield Counties</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Phone-Only Dispatch • Zero Lead Forms</span>
              </div>
            </div>
          </div>

          {/* 9 Services */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Mold Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              <li className="sm:col-span-2">
                <Link href="/services" className="body-link-light">
                  All 9 Services Overview
                </Link>
              </li>
              {SERVICE_SLUGS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-slate-400 underline decoration-white/15 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-400"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 Nearby Markets */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/locations" className="body-link-light">
                  All Locations Hub
                </Link>
              </li>
              {LOCATION_SLUGS.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="text-slate-400 underline decoration-white/15 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-400"
                  >
                    {l.city}, {l.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 underline decoration-white/15 underline-offset-4 hover:text-sky-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-400 underline decoration-white/15 underline-offset-4 hover:text-sky-300">
                  Mold Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 underline decoration-white/15 underline-offset-4 hover:text-sky-300">
                  10 FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 underline decoration-white/15 underline-offset-4 hover:text-sky-300">
                  Contact &amp; Map
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="text-slate-400 underline decoration-white/15 underline-offset-4 hover:text-sky-300">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. Certified Local Mold Remediation — Thornton, CO.
          </p>
          <a
            href={SITE_CONFIG.mapShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 underline decoration-white/20 underline-offset-4 hover:text-sky-300"
          >
            Thornton, CO Google Maps Location
          </a>
        </div>
      </div>
    </footer>
  );
}
