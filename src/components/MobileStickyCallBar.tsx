"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function MobileStickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/90 bg-white/90 p-3 shadow-[0_-10px_30px_rgba(15,23,42,0.1)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Thornton 24/7 Dispatch
          </p>
          <p className="truncate text-xs text-slate-500">
            Tap for immediate local help
          </p>
        </div>
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call Now for Mold Removal Thornton"
          className="cta-pulse inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 font-display text-sm font-bold text-white shadow-lg shadow-blue-600/30 active:scale-95"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{SITE_CONFIG.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
