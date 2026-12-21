"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CallNowButton } from "./CallNowButton";
import { NAV_LINKS, SERVICE_SLUGS, LOCATION_SLUGS } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink-950/15 bg-alabaster/95 backdrop-blur-md">
      {/* Editorial Technical Status Ticker */}
      <div className="border-b border-ink-950/10 bg-sand-100 text-ink-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-copper-500 animate-pulse" />
            <span>Thornton CO • 24/7 Phone-Only Rapid Dispatch</span>
          </div>
          <span className="hidden text-ink-700 sm:inline">
            No Lead Forms // HEPA Negative-Air Containment
          </span>
        </div>
      </div>

      {/* Main Architectural Masthead */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo variant="dark" compact />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((item) => {
            if (item.href === "/services") {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-sand-100 hover:text-ink-950 ${
                      isActive(item.href) ? "nav-link-active" : "text-ink-800"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <div className="rounded-2xl border-2 border-ink-950 bg-white p-2.5 shadow-[6px_6px_0px_#111827]">
                        <Link
                          href="/services"
                          className="block rounded-lg bg-sand-100 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-950 hover:bg-amber-200"
                        >
                          All 9 Mold Services →
                        </Link>
                        <div className="my-1.5 border-t border-sand-200" />
                        {SERVICE_SLUGS.map((s, idx) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-sand-100 hover:text-ink-950 ${
                              pathname === `/services/${s.slug}`
                                ? "bg-amber-100 font-bold text-ink-950 underline decoration-copper-500 underline-offset-4"
                                : "text-ink-800"
                            }`}
                          >
                            <span className="font-mono text-[10px] text-copper-600">
                              0{idx + 1}
                            </span>
                            <span>{s.shortTitle}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.href === "/locations") {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setLocationsOpen(true)}
                  onMouseLeave={() => setLocationsOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-sand-100 hover:text-ink-950 ${
                      isActive(item.href) ? "nav-link-active" : "text-ink-800"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {locationsOpen && (
                    <div className="absolute left-0 top-full w-64 pt-2">
                      <div className="rounded-2xl border-2 border-ink-950 bg-white p-2.5 shadow-[6px_6px_0px_#111827]">
                        <Link
                          href="/locations"
                          className="block rounded-lg bg-sand-100 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-950 hover:bg-amber-200"
                        >
                          Thornton &amp; 5 Markets →
                        </Link>
                        <div className="my-1.5 border-t border-sand-200" />
                        {LOCATION_SLUGS.map((l) => (
                          <Link
                            key={l.slug}
                            href={`/locations/${l.slug}`}
                            className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-sand-100 hover:text-ink-950 ${
                              pathname === `/locations/${l.slug}`
                                ? "bg-amber-100 font-bold text-ink-950 underline decoration-copper-500 underline-offset-4"
                                : "text-ink-800"
                            }`}
                          >
                            {l.city}, {l.state}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-sand-100 hover:text-ink-950 ${
                  isActive(item.href) ? "nav-link-active" : "text-ink-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CallNowButton size="sm" showPulse />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink-950 bg-white text-ink-950 shadow-[2px_2px_0px_#111827] lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-ink-950 bg-alabaster px-4 pb-6 pt-4 shadow-xl lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-2.5 text-base font-bold ${
                  isActive(item.href)
                    ? "bg-amber-200/80 text-ink-950 underline decoration-copper-500 decoration-2 underline-offset-4"
                    : "text-ink-900 hover:bg-sand-100"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3">
              <p className="px-4 pb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-700">
                9 Mold Services
              </p>
              <div className="grid grid-cols-1 gap-0.5 pl-2">
                {SERVICE_SLUGS.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-1.5 text-sm text-ink-800 hover:bg-sand-100"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <p className="px-4 pb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-700">
                5 Nearby Markets
              </p>
              <div className="grid grid-cols-2 gap-1 pl-2">
                {LOCATION_SLUGS.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-1.5 text-sm text-ink-800 hover:bg-sand-100"
                  >
                    {l.city}, {l.state}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <CallNowButton size="lg" fullWidth showPulse />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
