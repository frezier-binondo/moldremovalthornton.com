"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function MobileStickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink-950 bg-alabaster/95 p-3 shadow-[0_-6px_20px_rgba(17,24,39,0.14)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-copper-600">
            <span className="h-2 w-2 rounded-full bg-copper-500 animate-pulse" />
            Thornton 24/7 Dispatch
          </p>
          <p className="truncate text-xs font-semibold text-ink-900">
            Phone-Only Immediate Triage
          </p>
        </div>
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call Now for Mold Removal Thornton"
          className="cta-pulse inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink-950 bg-copper-500 px-5 py-2.5 font-sans text-sm font-bold text-white shadow-[3px_3px_0px_#111827] active:scale-95"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{SITE_CONFIG.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
