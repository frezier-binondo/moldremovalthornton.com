import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { CallNowButton } from "@/components/CallNowButton";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { BodyLink } from "@/components/BodyLink";
import { JsonLd } from "@/components/JsonLd";
import { HOME_HERO, HOME_PROCESS_STEPS, HOME_SECTIONS } from "@/data/home-content";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mold Removal Thornton, CO",
  description:
    "Fast, phone-only certified mold removal in Thornton, CO. 24/7 HEPA containment for black mold, basements, attics, crawl spaces & water damage across Adams County.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
};

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    image: `${SITE_CONFIG.domain}/images/hero-thornton-home.jpg`,
    description:
      "Certified residential and commercial mold removal, black mold abatement, basement and attic remediation, and HEPA air purification in Thornton, CO and Adams County.",
    areaServed: [
      { "@type": "City", name: "Thornton, CO" },
      { "@type": "City", name: "Northglenn, CO" },
      { "@type": "City", name: "Westminster, CO" },
      { "@type": "City", name: "Broomfield, CO" },
      { "@type": "City", name: "Brighton, CO" },
      { "@type": "City", name: "Commerce City, CO" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Thornton",
      addressRegion: "CO",
      addressCountry: "US",
    },
    hasMap: SITE_CONFIG.mapShareUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />

      <PageHero
        eyebrow={HOME_HERO.eyebrow}
        title={HOME_HERO.title}
        subtitle={HOME_HERO.subtitle}
        imageSrc={HOME_HERO.imageSrc}
        imageAlt={HOME_HERO.imageAlt}
      />

      {/* Sleek Modern 4-Step Process Band */}
      <section className="border-b border-slate-200/80 bg-surface/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                Proven 4-Step Protocol
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                From First Phone Call to Verified Clean Indoor Air
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              ANSI/IICRC S520 Certified Standards
            </p>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_PROCESS_STEPS.map((item, idx) => (
              <AnimatedCard
                key={item.step}
                delay={idx * 0.06}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 font-display text-sm font-bold text-white shadow-md shadow-blue-600/25">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Main Locally-Optimized Content */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <RichContentSections sections={HOME_SECTIONS.slice(0, 3)} />

        {/* Sleek Modern 9-Service Showcase Grid */}
        <section className="my-20" aria-labelledby="services-silo-heading">
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                9 Specialized Services
              </span>
              <h2
                id="services-silo-heading"
                className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl"
              >
                Engineered Mold Removal for Every Zone of Your Thornton Property
              </h2>
            </div>
            <BodyLink href="/services">Explore All 9 Services →</BodyLink>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service, idx) => (
              <AnimatedCard
                key={service.slug}
                delay={idx * 0.04}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:border-blue-300/70 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.heroImage}
                    alt={service.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.cardSummary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>Open Service Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="text-[11px] font-medium text-slate-400">Thornton, CO</span>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Remaining Content Sections */}
        <RichContentSections sections={HOME_SECTIONS.slice(3)} />

        {/* Modern Dark Glass Phone-Only Readiness Card */}
        <PhoneOnlyReadiness
          contextTitle="When to Call Mold Removal Thornton & What to Have Ready"
          cityLabel="Thornton, CO"
        />

        {/* 5 Nearby Markets Sleek Cards */}
        <section className="my-20" aria-labelledby="nearby-markets-heading">
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                North Metro Denver Coverage
              </span>
              <h2
                id="nearby-markets-heading"
                className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl"
              >
                Serving Thornton &amp; Five Bordering Markets
              </h2>
            </div>
            <BodyLink href="/locations">View All Service Areas →</BodyLink>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ALL_LOCATIONS.map((loc, idx) => (
              <AnimatedCard
                key={loc.slug}
                delay={idx * 0.05}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={loc.heroImage}
                    alt={loc.heroAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-sky-400" aria-hidden="true" />
                    {loc.zipCodes[0]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {loc.city}, {loc.state}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {loc.cardSummary}
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <Link href={`/locations/${loc.slug}`} className="body-link text-xs">
                      {loc.city} Guide →
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Sleek Modern Blog Strip */}
        <section className="my-20" aria-labelledby="home-blog-heading">
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                Local Moisture &amp; Air Quality Blog
              </span>
              <h2
                id="home-blog-heading"
                className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl"
              >
                Practical Guides for Thornton Homeowners
              </h2>
            </div>
            <BodyLink href="/blog">Read All Articles →</BodyLink>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post, idx) => (
              <AnimatedCard
                key={post.slug}
                delay={idx * 0.05}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold text-blue-700">
                    {post.category} • {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-950">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 pt-2">
                    <Link href={`/blog/${post.slug}`} className="body-link text-xs">
                      Read Full Guide →
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Sleek Gradient Closing Conversion Banner */}
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-slate-950 p-8 text-white shadow-2xl shadow-blue-900/25 sm:p-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-200">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Phone-Only Local Specialists • Thornton, Colorado
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Stop Hidden Mold Before It Compromises Framing or Indoor Air
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-100/90 sm:text-base">
                  No contact forms, no call-center runaround. Speak directly with our Thornton mold
                  remediation team for immediate containment guidance and fast on-site assessment.
                </p>
                <div className="mt-5 flex flex-wrap gap-5 text-xs font-medium text-sky-100">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    IICRC S520 Protocols
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    HEPA 99.97% Scrubbing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    Adams &amp; Broomfield Counties
                  </span>
                </div>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <CallNowButton variant="secondary" size="lg" showPulse />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </>
  );
}
