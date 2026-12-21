import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BodyLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
  className?: string;
}

export function BodyLink({
  href,
  children,
  external = false,
  light = false,
  className = "",
}: BodyLinkProps) {
  const linkClass = `${light ? "body-link-light" : "body-link"} ${className}`;

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkClass} inline-flex items-baseline gap-0.5`}
      >
        <span>{children}</span>
        <ArrowUpRight className="inline h-3.5 w-3.5 shrink-0 translate-y-[2px]" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}
