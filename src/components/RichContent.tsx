import React from "react";
import Image from "next/image";
import { BodyLink } from "./BodyLink";
import { AnimatedSection } from "./AnimatedSection";
import { CallNowButton } from "./CallNowButton";
import { CheckCircle2 } from "lucide-react";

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
    <div className="space-y-12">
      {sections.map((sec, idx) => {
        const hasImage = Boolean(sec.imageSrc);
        const reverse = idx % 2 === 1;

        return (
          <AnimatedSection key={sec.id} className="scroll-mt-28">
            <section
              id={sec.id}
              className={`rounded-[2rem] border border-slate-200/75 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)] ${
                idx % 2 === 1 ? "bg-surface/80" : "bg-white"
              }`}
            >
              <div
                className={
                  hasImage
                    ? "grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
                    : "max-w-4xl"
                }
              >
                {/* Clean Modern Prose Column */}
                <div
                  className={
                    hasImage
                      ? `lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`
                      : ""
                  }
                >
                  {sec.eyebrow && (
                    <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                      {sec.eyebrow}
                    </span>
                  )}

                  <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-slate-950 sm:text-3xl lg:text-[2.05rem]">
                    {sec.heading}
                  </h2>

                  <div className="mt-5 space-y-4 text-[15.5px] leading-[1.82] text-slate-600">
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{renderTextParts(para)}</p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-7 space-y-3 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                      {sec.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                            aria-hidden="true"
                          />
                          <span>{renderTextParts(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.showInlineCta && (
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/70 bg-gradient-to-r from-sky-50 via-blue-50/70 to-white p-5">
                      <div>
                        <p className="font-display text-base font-bold text-slate-950">
                          Need Fast Mold Assessment in Thornton?
                        </p>
                        <p className="text-xs text-slate-500">
                          Speak directly with a certified specialist — zero forms required.
                        </p>
                      </div>
                      <CallNowButton size="sm" />
                    </div>
                  )}
                </div>

                {/* Sleek Floating Photo Card */}
                {hasImage && sec.imageSrc && (
                  <div
                    className={`lg:col-span-5 lg:sticky lg:top-28 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <figure className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_50px_-15px_rgba(15,23,42,0.14)]">
                      <div className="relative aspect-[4/3] w-full bg-slate-100">
                        <Image
                          src={sec.imageSrc}
                          alt={sec.imageAlt || sec.heading}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      {sec.imageCaption && (
                        <figcaption className="border-t border-slate-100 bg-white px-5 py-3.5 text-xs leading-relaxed text-slate-500">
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
