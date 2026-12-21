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
    "inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-bold tracking-wide transition-all duration-200 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper-500";

  const variants = {
    primary:
      "border-2 border-ink-950 bg-copper-500 text-white shadow-[4px_4px_0px_#111827] hover:bg-copper-600 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111827]",
    secondary:
      "border-2 border-ink-950 bg-amber-300 text-ink-950 shadow-[4px_4px_0px_#111827] hover:bg-amber-200 hover:-translate-y-0.5",
    outline:
      "border-2 border-copper-500 text-copper-600 bg-white hover:bg-copper-500 hover:text-white",
    dark: "border-2 border-amber-400/70 bg-ink-900 text-white shadow-[4px_4px_0px_#f59e0b] hover:bg-ink-800 hover:-translate-y-0.5",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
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
