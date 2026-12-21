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
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
      aria-label="Mold Removal Thornton - Home"
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "ring-1 ring-white/25" : "ring-1 ring-blue-600/20"
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 2.75L4.5 6.25V11.8C4.5 16.7 7.7 21.1 12 22.25C16.3 21.1 19.5 16.7 19.5 11.8V6.25L12 2.75Z"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 12.25L11 14.5L15.5 9.75"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${
            compact ? "text-[17px] sm:text-[19px]" : "text-xl sm:text-[22px]"
          } ${isLight ? "text-white" : "text-slate-950"}`}
        >
          Mold Removal Thornton
        </span>
        <span
          className={`mt-1 text-[11px] font-medium tracking-wide ${
            isLight ? "text-sky-300" : "text-slate-500"
          }`}
        >
          Certified Remediation • CO
        </span>
      </span>
    </Link>
  );
}
