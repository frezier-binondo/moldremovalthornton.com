import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CallNowButton } from "@/components/CallNowButton";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/data/faq-contact-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Thornton Mold Removal FAQ | 10 Answers on Cost, Safety & Remediation",
  description:
    "Read 10 clear answers about mold removal in Thornton, CO: bleach myths, black mold safety, timelines, winter attics, insurance, and phone-only dispatch.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

function flattenParts(parts: (string | { text: string })[][]) {
  return parts
    .map((p) => p.map((seg) => (typeof seg === "string" ? seg : seg.text)).join(""))
    .join(" ");
}

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: flattenParts(item.answer),
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <PageHero
        eyebrow="Frequently Asked Questions • 10 Essential Answers"
        title="10 Mold Removal Questions Answered for Thornton, CO Homeowners"
        subtitle="Clear, straightforward guidance on how fast mold grows after Colorado leaks, why bleach fails on porous drywall, containment safety, insurance records, and rapid phone dispatch."
        imageSrc="/images/air-purification.jpg"
        imageAlt="Clean sunlit Thornton home interior protected by certified mold remediation"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main 10 FAQs Column */}
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>

          {/* Sticky Architectural Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <AnimatedSection className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[7px_7px_0px_#162036]">
                <div className="relative aspect-[4/3] w-full bg-sand-100">
                  <Image
                    src="/images/mold-inspection.jpg"
                    alt="Mold specialist ready to answer Thornton homeowner questions by phone"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t-2 border-ink-950 p-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-copper-600">
                    Direct Phone Triage
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-ink-950">
                    Speak Live With a Thornton Remediation Specialist
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    Skip guessing from online forums. Tap Call Now to describe your basement,
                    attic, or bathroom issue and get immediate local containment guidance.
                  </p>
                  <div className="mt-5">
                    <CallNowButton size="md" fullWidth showPulse />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </aside>
        </div>

        <PhoneOnlyReadiness
          contextTitle="Still Unsure Whether Your Mold Needs Professional Containment?"
          cityLabel="Thornton, CO"
        />
      </div>
    </>
  );
}
