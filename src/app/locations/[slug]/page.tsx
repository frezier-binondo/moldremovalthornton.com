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

      {/* Sleek Neighborhood & Zip Band */}
      <section className="border-b border-slate-200/80 bg-surface/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {loc.city} Neighborhoods Served
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-full bg-surface px-3.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {loc.city} ZIP Codes &amp; Dispatch Coverage
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.zipCodes.map((z) => (
                  <span
                    key={z}
                    className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-3.5 py-1 text-xs font-bold text-white shadow-xs"
                  >
                    {z}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Direct phone-dispatched HEPA containment from our nearby Thornton headquarters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <RichContentSections sections={loc.sections} />

        <PhoneOnlyReadiness
          contextTitle={`Call Now for Rapid Mold Removal in ${loc.city}, ${loc.state}`}
          cityLabel={`${loc.city}, ${loc.state}`}
        />

        {/* Core Services Available in This Market */}
        <section className="my-16" aria-labelledby="city-services-heading">
          <AnimatedSection>
            <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
              Full Remediation Silo in {loc.city}
            </span>
            <h2
              id="city-services-heading"
              className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl"
            >
              All 9 Mold Services Available in {loc.city}, {loc.state}
            </h2>
          </AnimatedSection>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((svc, idx) => (
              <AnimatedCard
                key={svc.slug}
                delay={idx * 0.03}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <p className="text-[11px] font-bold text-blue-600">0{idx + 1}</p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-950">
                  {svc.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{svc.tagline}</p>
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
        <section className="mt-14 rounded-3xl border border-slate-200/80 bg-surface p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-950">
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
