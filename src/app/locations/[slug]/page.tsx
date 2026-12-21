import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
    },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      images: [{ url: loc.heroImage, alt: loc.heroAlt }],
    },
  };
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const otherLocations = ALL_LOCATIONS.filter((l) => l.slug !== loc.slug);

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: `${SITE_CONFIG.brandName} — ${loc.city}, ${loc.state}`,
    url: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
    areaServed: {
      "@type": "City",
      name: `${loc.city}, ${loc.state}`,
    },
    description: loc.metaDescription,
  };

  return (
    <>
      <JsonLd data={localSchema} />

      <PageHero
        eyebrow={loc.heroEyebrow}
        title={loc.heroTitle}
        subtitle={loc.heroSubtitle}
        imageSrc={loc.heroImage}
        imageAlt={loc.heroAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: `${loc.city}, ${loc.state}` },
        ]}
        badges={[
          loc.distanceFromThornton,
          `Serving ${loc.county}`,
          "24/7 Phone-Only Containment",
        ]}
      />

      {/* Local Neighborhood & Zip Band */}
      <section className="border-b-2 border-ink-950 bg-ink-950 text-alabaster">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-ink-900 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {loc.city} Neighborhoods Served
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-md border border-white/15 bg-ink-950 px-3 py-1 text-xs font-semibold text-alabaster"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-ink-900 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {loc.city} ZIP Codes &amp; Dispatch Coverage
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.zipCodes.map((z) => (
                  <span
                    key={z}
                    className="rounded-md bg-amber-300 px-3 py-1 font-mono text-xs font-extrabold text-ink-950"
                  >
                    {z}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-300">
                Direct phone-dispatched HEPA containment from our nearby Thornton headquarters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RichContentSections sections={loc.sections} />

        <PhoneOnlyReadiness
          contextTitle={`Call Now for Rapid Mold Removal in ${loc.city}, ${loc.state}`}
          cityLabel={`${loc.city}, ${loc.state}`}
        />

        {/* Core Services Available in This Market */}
        <section className="my-16" aria-labelledby="city-services-heading">
          <AnimatedSection className="border-b-2 border-ink-950 pb-4">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
              Full Remediation Silo in {loc.city}
            </p>
            <h2
              id="city-services-heading"
              className="mt-1 font-display text-2xl font-bold text-ink-950 sm:text-3xl"
            >
              All 9 Mold Services Available in {loc.city}, {loc.state}
            </h2>
          </AnimatedSection>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((svc, idx) => (
              <AnimatedCard
                key={svc.slug}
                delay={idx * 0.03}
                className="rounded-2xl border-2 border-ink-950 bg-white p-5 shadow-[4px_4px_0px_#162036]"
              >
                <p className="font-mono text-[10px] font-bold text-copper-600">0{idx + 1}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink-950">
                  {svc.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-700">{svc.tagline}</p>
                <div className="mt-3 pt-1">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="body-link inline-flex items-center gap-1 text-xs"
                  >
                    <span>View Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Neighboring Locations Cross-Links */}
        <section className="mt-14 rounded-2xl border-2 border-ink-950 bg-sand-100 p-6 sm:p-8 shadow-[6px_6px_0px_#162036]">
          <h2 className="font-display text-xl font-bold text-ink-950">
            Other Nearby Markets We Serve Around Thornton
          </h2>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href="/locations" className="body-link text-sm">
              Thornton &amp; Regional Hub
            </Link>
            {otherLocations.map((other) => (
              <Link
                key={other.slug}
                href={`/locations/${other.slug}`}
                className="body-link text-sm"
              >
                Mold Removal {other.city}, {other.state}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
