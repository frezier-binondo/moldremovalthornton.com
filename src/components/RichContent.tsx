import React from "react";
import Image from "next/image";
import { BodyLink } from "./BodyLink";
import { AnimatedSection } from "./AnimatedSection";
import { CallNowButton } from "./CallNowButton";

export type TextPart =
  | string
  | {
      text: string;
      href: string;
      external?: boolean;
    };

export interface ContentSection {
  id: string;
  eyebrow?: string;
  heading: string;
  paragraphs: TextPart[][];
  bullets?: TextPart[][];
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  showInlineCta?: boolean;
}

export function renderTextParts(parts: TextPart[]) {
  return parts.map((part, idx) => {
    if (typeof part === "string") {
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    }
    return (
      <BodyLink key={idx} href={part.href} external={part.external}>
        {part.text}
      </BodyLink>
    );
  });
}

interface RichContentSectionsProps {
  sections: ContentSection[];
}

export function RichContentSections({ sections }: RichContentSectionsProps) {
  return (
    <div className="divide-y-2 divide-ink-950/10">
      {sections.map((sec, idx) => {
        const hasImage = Boolean(sec.imageSrc);
        const reverse = idx % 2 === 1;
        const sectionNum = String(idx + 1).padStart(2, "0");

        return (
          <AnimatedSection key={sec.id} className="scroll-mt-28 py-12 first:pt-4 last:pb-4">
            <section id={sec.id}>
              <div
                className={
                  hasImage
                    ? "grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
                    : "max-w-4xl"
                }
              >
                {/* Editorial Prose Column */}
                <div
                  className={
                    hasImage
                      ? `lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`
                      : ""
                  }
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 items-center rounded-md border border-ink-950 bg-amber-300 px-2 font-mono text-xs font-bold text-ink-950">
                      {sectionNum}
                    </span>
                    {sec.eyebrow && (
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-copper-600">
                        {sec.eyebrow}
                      </p>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-ink-950 sm:text-3xl lg:text-[2.1rem]">
                    {sec.heading}
                  </h2>

                  <div className="mt-6 space-y-4 text-[16px] leading-[1.82] text-ink-800">
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{renderTextParts(para)}</p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-7 space-y-3.5 border-l-4 border-cobalt-600 bg-white p-6 shadow-xs ring-1 ring-ink-950/10">
                      {sec.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-900"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-copper-500" />
                          <span>{renderTextParts(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.showInlineCta && (
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink-950 bg-sand-100 p-5 shadow-[5px_5px_0px_#111827]">
                      <div>
                        <p className="font-display text-lg font-bold text-ink-950">
                          Need Fast Mold Assessment in Thornton?
                        </p>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-700">
                          Direct phone triage • No forms required
                        </p>
                      </div>
                      <CallNowButton size="sm" />
                    </div>
                  )}
                </div>

                {/* Sticky Architectural Photo Frame */}
                {hasImage && sec.imageSrc && (
                  <div
                    className={`lg:col-span-5 lg:sticky lg:top-28 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <figure className="overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[8px_8px_0px_#162036]">
                      <div className="relative aspect-[4/3] w-full bg-sand-100">
                        <Image
                          src={sec.imageSrc}
                          alt={sec.imageAlt || sec.heading}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      {sec.imageCaption && (
                        <figcaption className="border-t-2 border-ink-950 bg-sand-100 px-4 py-3 font-mono text-[11px] leading-relaxed text-ink-800">
                          <span className="mr-1.5 font-bold text-copper-600">FIG {sectionNum} —</span>
                          {sec.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  </div>
                )}
              </div>
            </section>
          </AnimatedSection>
        );
      })}
    </div>
  );
}
