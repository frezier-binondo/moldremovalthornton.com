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
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      {/* Ultra-slim Modern Live Availability Bar */}
      <div className="bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-medium text-white">
              24/7 Live Phone Dispatch — Thornton &amp; Adams County, CO
            </span>
          </div>
          <span className="hidden text-sky-300 sm:inline">
            IICRC S520 Certified • Phone-Only Rapid Triage
          </span>
        </div>
      </div>

      {/* Sleek Glass Navigation Bar */}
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
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-slate-950 ${
                      isActive(item.href) ? "nav-link-active" : "text-slate-600"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                        <Link
                          href="/services"
                          className="block rounded-xl bg-sky-50 px-3.5 py-2.5 text-xs font-bold text-blue-700 hover:bg-sky-100"
                        >
                          All 9 Mold Services Overview →
                        </Link>
                        <div className="my-1.5 border-t border-slate-100" />
                        {SERVICE_SLUGS.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors hover:bg-slate-50 hover:text-blue-700 ${
                              pathname === `/services/${s.slug}`
                                ? "bg-sky-50 font-semibold text-blue-700 underline decoration-cyan-500 underline-offset-4"
                                : "text-slate-700"
                            }`}
                          >
                            {s.shortTitle}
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
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-slate-950 ${
                      isActive(item.href) ? "nav-link-active" : "text-slate-600"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </Link>
                  {locationsOpen && (
                    <div className="absolute left-0 top-full w-64 pt-2">
                      <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                        <Link
                          href="/locations"
                          className="block rounded-xl bg-sky-50 px-3.5 py-2.5 text-xs font-bold text-blue-700 hover:bg-sky-100"
                        >
                          Thornton &amp; 5 Nearby Markets →
                        </Link>
                        <div className="my-1.5 border-t border-slate-100" />
                        {LOCATION_SLUGS.map((l) => (
                          <Link
                            key={l.slug}
                            href={`/locations/${l.slug}`}
                            className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors hover:bg-slate-50 hover:text-blue-700 ${
                              pathname === `/locations/${l.slug}`
                                ? "bg-sky-50 font-semibold text-blue-700 underline decoration-cyan-500 underline-offset-4"
                                : "text-slate-700"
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
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-slate-950 ${
                  isActive(item.href) ? "nav-link-active" : "text-slate-600"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xs lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-2xl lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-base font-semibold ${
                  isActive(item.href)
                    ? "bg-sky-50 text-blue-700 underline decoration-cyan-500 decoration-2 underline-offset-4"
                    : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3">
              <p className="px-4 pb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                Mold Services
              </p>
              <div className="grid grid-cols-1 gap-0.5 pl-2">
                {SERVICE_SLUGS.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <p className="px-4 pb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                Service Areas
              </p>
              <div className="grid grid-cols-2 gap-1 pl-2">
                {LOCATION_SLUGS.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700"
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
