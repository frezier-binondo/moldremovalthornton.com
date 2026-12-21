"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface CallNowButtonProps {
  variant?: "primary" | "secondary" | "outline" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  showPulse?: boolean;
  fullWidth?: boolean;
}

export function CallNowButton({
  variant = "primary",
  size = "md",
  className = "",
  showPulse = false,
  fullWidth = false,
}: CallNowButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full font-display font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/30 hover:from-blue-700 hover:to-sky-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/40",
    secondary:
      "bg-white text-slate-950 shadow-lg shadow-slate-950/15 ring-1 ring-slate-200 hover:bg-sky-50 hover:-translate-y-0.5",
    outline:
      "border border-blue-600/30 bg-blue-50/70 text-blue-700 hover:bg-blue-600 hover:text-white",
    dark: "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-0.5",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-6 py-3 text-sm sm:text-base",
    lg: "px-8 py-4 text-base sm:text-lg",
  };

  return (
    <a
      href={SITE_CONFIG.phoneHref}
      aria-label="Call Now for immediate mold removal help in Thornton, CO"
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        showPulse ? "cta-pulse" : ""
      } ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <PhoneCall className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} aria-hidden="true" />
      <span>{SITE_CONFIG.ctaLabel}</span>
    </a>
  );
}
