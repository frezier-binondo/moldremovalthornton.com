import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { ALL_SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{ url: service.heroImage, alt: service.heroAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = ALL_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
    areaServed: [
      { "@type": "City", name: "Thornton, CO" },
      { "@type": "City", name: "Northglenn, CO" },
      { "@type": "City", name: "Westminster, CO" },
      { "@type": "City", name: "Broomfield, CO" },
      { "@type": "City", name: "Brighton, CO" },
      { "@type": "City", name: "Commerce City, CO" },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <PageHero
        eyebrow={service.heroEyebrow}
        title={service.title}
        subtitle={service.heroSubtitle}
        imageSrc={service.heroImage}
        imageAlt={service.heroAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* Sleek Highlights Strip */}
      <section className="border-b border-slate-200/80 bg-surface/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {service.quickFacts.map((fact, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-slate-800">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <RichContentSections sections={service.sections} />

        <PhoneOnlyReadiness
          contextTitle={`Ready to Schedule ${service.shortTitle} in Thornton?`}
          cityLabel="Thornton, CO"
        />

        {/* Related Services in Silo */}
        <section className="mt-16" aria-labelledby="related-services-heading">
          <AnimatedSection className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                Related Remediation Services
              </span>
              <h2
                id="related-services-heading"
                className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl"
              >
                Explore Connected Thornton Mold Services
              </h2>
            </div>
            <Link href="/services" className="body-link text-sm">
              All 9 Mold Services →
            </Link>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel, idx) => (
              <AnimatedCard
                key={rel.slug}
                delay={idx * 0.05}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={rel.heroImage}
                    alt={rel.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-slate-950">{rel.shortTitle}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{rel.cardSummary}</p>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <Link
                      href={`/services/${rel.slug}`}
                      className="body-link inline-flex items-center gap-1 text-sm"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
