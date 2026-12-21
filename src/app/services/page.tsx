import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { ALL_SERVICES, SERVICES_HUB_META, SERVICES_HUB_SECTIONS } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: SERVICES_HUB_META.title,
  description: SERVICES_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

export default function ServicesHubPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mold Removal Services in Thornton, CO",
    itemListElement: ALL_SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${SITE_CONFIG.domain}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />

      <PageHero
        eyebrow="Thornton Remediation Silo • 9 Dedicated Services"
        title="Certified Mold Removal Services in Thornton, CO"
        subtitle="From thermal mold inspection and toxic black mold abatement to below-grade basements, winter attic sheathing, crawl spaces, and commercial containment—choose the exact remediation service your Thornton property requires."
        imageSrc="/images/mold-inspection.jpg"
        imageAlt="Mold remediation specialist inspecting moisture equipment in Thornton Colorado"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 9 Service Silo Editorial Cards */}
        <section aria-labelledby="all-services-grid">
          <AnimatedSection className="max-w-3xl border-b-2 border-ink-950 pb-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
              Complete 9-Service Architecture
            </p>
            <h2
              id="all-services-grid"
              className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl"
            >
              Every Mold &amp; Moisture Problem Requires Engineered Containment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              Select any specialized remediation discipline below to read full Thornton building
              science details, containment procedures, and caller readiness steps—or tap Call Now
              for direct phone guidance.
            </p>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service, idx) => (
              <AnimatedCard
                key={service.slug}
                delay={idx * 0.04}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[6px_6px_0px_#162036]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={service.heroImage}
                    alt={service.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md border border-ink-950 bg-amber-300 px-2.5 py-0.5 font-mono text-xs font-extrabold text-ink-950">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-ink-950">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {service.cardSummary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-ink-950/10 pt-4 text-xs text-ink-800">
                    {service.quickFacts.map((fact, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-500"
                          aria-hidden="true"
                        />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-ink-950/10 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>View {service.shortTitle} Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Deep Locally-Optimized Services Overview Content */}
        <div className="mt-16">
          <RichContentSections sections={SERVICES_HUB_SECTIONS} />
        </div>

        <PhoneOnlyReadiness
          contextTitle="Unsure Which Mold Removal Service Fits Your Situation?"
          cityLabel="Thornton, CO"
        />
      </div>
    </>
  );
}
