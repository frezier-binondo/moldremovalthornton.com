import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 rounded-md"
      aria-label="Mold Removal Thornton - Home"
    >
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 transition-transform duration-200 group-hover:-rotate-3 ${
          isLight
            ? "border-amber-400/70 bg-ink-800 shadow-[3px_3px_0px_#f59e0b]"
            : "border-ink-950 bg-ink-950 shadow-[3px_3px_0px_#c83e2b]"
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Architectural House Monogram + Clean Airflow Wave */}
          <path
            d="M4 13L14 5L24 13"
            stroke="#FBF8F3"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <path
            d="M7.5 12V22.5H20.5V12"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <path
            d="M11 17.5C12.2 16 13.4 16 14.5 17.5C15.6 19 16.8 19 18 17.5"
            stroke="#FBF8F3"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${
            compact ? "text-lg sm:text-[21px]" : "text-xl sm:text-2xl"
          } ${isLight ? "text-alabaster" : "text-ink-950"}`}
        >
          Mold Removal Thornton
        </span>
        <span
          className={`mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
            isLight ? "text-amber-300" : "text-copper-600"
          }`}
        >
          Adams County • IICRC S520
        </span>
      </span>
    </Link>
  );
}
