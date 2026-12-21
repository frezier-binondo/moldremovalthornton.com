import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { ALL_LOCATIONS, LOCATIONS_HUB_META, LOCATIONS_HUB_SECTIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: LOCATIONS_HUB_META.title,
  description: LOCATIONS_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/locations`,
  },
};

export default function LocationsHubPage() {
  const areaSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mold Removal Thornton Service Areas",
    itemListElement: ALL_LOCATIONS.map((loc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `Mold Removal ${loc.city}, ${loc.state}`,
      url: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={areaSchema} />

      <PageHero
        eyebrow="Thornton Hub + 5 Bordering Markets"
        title="Mold Removal Service Areas Across Thornton & North Metro Denver"
        subtitle="Rapid phone-only containment dispatched from Thornton to Northglenn, Westminster, Broomfield, Brighton, and Commerce City across Adams and Broomfield Counties."
        imageSrc="/images/westminster-market.jpg"
        imageAlt="Colorado Front Range residential communities bordering Thornton, CO"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 5 Nearby Markets Cards Grid */}
        <section aria-labelledby="nearby-cities-grid">
          <AnimatedSection className="max-w-3xl border-b-2 border-ink-950 pb-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
              Five Dedicated Neighboring Cities
            </p>
            <h2
              id="nearby-cities-grid"
              className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl"
            >
              Local Mold Removal Guides for Five Communities Bordering Thornton
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              Select your city below to review local soil, housing era, zip-code coverage, and
              rapid phone-only mold remediation dispatch details.
            </p>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {ALL_LOCATIONS.map((loc, idx) => (
              <AnimatedCard
                key={loc.slug}
                delay={idx * 0.05}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[6px_6px_0px_#162036]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={loc.heroImage}
                    alt={loc.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-md border border-ink-950 bg-amber-300 px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-950">
                    {loc.distanceFromThornton}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-copper-600">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {loc.county}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-ink-950">
                    Mold Removal {loc.city}, {loc.state}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">
                    {loc.cardSummary}
                  </p>
                  <p className="mt-3 font-mono text-[11px] font-semibold text-ink-600">
                    ZIP: {loc.zipCodes.join(" • ")}
                  </p>
                  <div className="mt-5 border-t border-ink-950/10 pt-4">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>Explore {loc.city} Service Area</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Full ~2000+ word Locally-Optimized Regional Guide */}
        <div className="mt-16">
          <RichContentSections sections={LOCATIONS_HUB_SECTIONS} />
        </div>

        <PhoneOnlyReadiness
          contextTitle="Need Fast Mold Removal Anywhere in North Metro Denver?"
          cityLabel="Thornton & Adams County"
        />
      </div>
    </>
  );
}
