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

      {/* Horizontal Midnight Indigo Process Band */}
      <section className="border-b-2 border-ink-950 bg-ink-950 text-alabaster">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Field Protocol // 01 → 04
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-alabaster sm:text-3xl">
                Four Disciplined Steps From Your First Call to Verified Clean Air
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-300">
              ANSI/IICRC S520 • ZERO SHORTCUTS
            </p>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_PROCESS_STEPS.map((item, idx) => (
              <AnimatedCard
                key={item.step}
                delay={idx * 0.06}
                className="relative rounded-2xl border border-white/15 bg-ink-900 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-11 items-center justify-center rounded-md border border-amber-400/50 bg-amber-300 font-mono text-xs font-extrabold text-ink-950">
                    {item.step}
                  </span>
                  <span className="h-[1px] flex-1 bg-white/15 ml-3" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-alabaster">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Main Locally-Optimized Editorial Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RichContentSections sections={HOME_SECTIONS.slice(0, 3)} />

        {/* Asymmetric Bento 9-Service Showcase */}
        <section
          className="my-16 rounded-3xl border-2 border-ink-950 bg-sand-100 p-6 sm:p-10 shadow-[8px_8px_0px_#162036]"
          aria-labelledby="services-silo-heading"
        >
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 border-b-2 border-ink-950/15 pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
                Complete 9-Service Thornton Silo
              </p>
              <h2
                id="services-silo-heading"
                className="mt-2 font-display text-2xl font-bold text-ink-950 sm:text-3xl"
              >
                Specialized Mold Removal Built for Every Thornton Building Zone
              </h2>
            </div>
            <BodyLink href="/services">Explore All 9 Services →</BodyLink>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service, idx) => {
              const isFeatured = idx === 0;
              return (
                <AnimatedCard
                  key={service.slug}
                  delay={idx * 0.04}
                  className={`group flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[5px_5px_0px_#162036] ${
                    isFeatured ? "md:col-span-2 lg:col-span-2 lg:flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-sand-200 ${
                      isFeatured ? "aspect-[16/10] lg:aspect-auto lg:w-1/2" : "aspect-[16/10] w-full"
                    }`}
                  >
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 1024px) 100vw, 45vw"
                          : "(max-width: 768px) 100vw, 33vw"
                      }
                      className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md border border-ink-950 bg-amber-300 px-2 py-0.5 font-mono text-[11px] font-bold text-ink-950">
                      0{idx + 1}
                    </span>
                  </div>
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isFeatured ? "lg:w-1/2 lg:p-7" : ""
                    }`}
                  >
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-copper-600">
                        Thornton, CO
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink-950">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-700">
                        {service.cardSummary}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-ink-950/10 pt-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="body-link inline-flex items-center gap-1.5 text-sm"
                      >
                        <span>Open Service Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Remaining Editorial Sections */}
        <RichContentSections sections={HOME_SECTIONS.slice(3)} />

        {/* Two-Tone Blueprint Phone-Only Readiness Ledger */}
        <PhoneOnlyReadiness
          contextTitle="When to Call Mold Removal Thornton & What to Have Ready"
          cityLabel="Thornton, CO"
        />

        {/* 5 Nearby Markets Architectural Directory */}
        <section className="my-16" aria-labelledby="nearby-markets-heading">
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 border-b-2 border-ink-950 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
                North Metro Dispatch Radius
              </p>
              <h2
                id="nearby-markets-heading"
                className="mt-1 font-display text-2xl font-bold text-ink-950 sm:text-3xl"
              >
                Serving Thornton Plus Five Bordering Front Range Cities
              </h2>
            </div>
            <BodyLink href="/locations">View All Service Areas →</BodyLink>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ALL_LOCATIONS.map((loc, idx) => (
              <AnimatedCard
                key={loc.slug}
                delay={idx * 0.05}
                className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[4px_4px_0px_#162036]"
              >
                <div className="relative aspect-[4/3] w-full bg-sand-100">
                  <Image
                    src={loc.heroImage}
                    alt={loc.heroAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-copper-600">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {loc.zipCodes[0]}+
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink-950">
                    {loc.city}, {loc.state}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-700">
                    {loc.cardSummary}
                  </p>
                  <div className="mt-4 border-t border-ink-950/10 pt-3">
                    <Link href={`/locations/${loc.slug}`} className="body-link text-xs">
                      {loc.city} Guide →
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Editorial Magazine Blog Feature (1 Lead + 3 Stacked) */}
        <section className="my-16" aria-labelledby="home-blog-heading">
          <AnimatedSection className="flex flex-col items-start justify-between gap-4 border-b-2 border-ink-950 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
                Thornton Field Notes &amp; Moisture Guides
              </p>
              <h2
                id="home-blog-heading"
                className="mt-1 font-display text-2xl font-bold text-ink-950 sm:text-3xl"
              >
                Latest Insights From Our Local Blog
              </h2>
            </div>
            <BodyLink href="/blog">Read All Articles →</BodyLink>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Lead Article */}
            {BLOG_POSTS[0] && (
              <AnimatedCard className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[6px_6px_0px_#162036] lg:col-span-6">
                <div className="relative aspect-[16/10] w-full bg-sand-100">
                  <Image
                    src={BLOG_POSTS[0].coverImage}
                    alt={BLOG_POSTS[0].coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-copper-600">
                    {BLOG_POSTS[0].category} • {BLOG_POSTS[0].readTime}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-ink-950">
                    {BLOG_POSTS[0].title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                    {BLOG_POSTS[0].excerpt}
                  </p>
                  <div className="mt-5 pt-2">
                    <Link href={`/blog/${BLOG_POSTS[0].slug}`} className="body-link text-sm">
                      Read Lead Guide →
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            )}

            {/* Right Stacked Articles */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {BLOG_POSTS.slice(1).map((post, idx) => (
                <AnimatedCard
                  key={post.slug}
                  delay={idx * 0.05}
                  className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[4px_4px_0px_#162036] sm:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 bg-sand-100 sm:aspect-auto sm:w-44">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-copper-600">
                        {post.category} • {post.readTime}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold leading-snug text-ink-950">
                        {post.title}
                      </h3>
                    </div>
                    <div className="mt-3">
                      <Link href={`/blog/${post.slug}`} className="body-link text-xs">
                        Read Full Guide →
                      </Link>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        {/* Bold Architectural Closing CTA */}
        <AnimatedSection>
          <div className="rounded-3xl border-2 border-ink-950 bg-amber-300 p-8 text-ink-950 shadow-[10px_10px_0px_#111827] sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-950">
                  <ShieldCheck className="h-4 w-4 text-copper-600" aria-hidden="true" />
                  Phone-Only Local Specialists • Thornton, Colorado
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Stop Hidden Mold Before It Compromises Framing or Indoor Air
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-900 sm:text-base">
                  No contact forms, no call-center runaround. Speak directly with our Thornton mold
                  remediation team for immediate containment guidance and fast on-site assessment.
                </p>
                <div className="mt-5 flex flex-wrap gap-4 font-mono text-xs font-bold text-ink-950">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-copper-600" aria-hidden="true" />
                    IICRC S520 Protocols
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-copper-600" aria-hidden="true" />
                    HEPA 99.97% Scrubbing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-copper-600" aria-hidden="true" />
                    Adams &amp; Broomfield Counties
                  </span>
                </div>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <CallNowButton size="lg" showPulse />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </>
  );
}
