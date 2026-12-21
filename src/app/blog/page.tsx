import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { BodyLink } from "@/components/BodyLink";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_HUB_EDITORIAL, BLOG_HUB_META, BLOG_POSTS } from "@/data/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: BLOG_HUB_META.title,
  description: BLOG_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

const SEASONAL_CHECKLIST = [
  {
    season: "Q1 // Spring (March – May)",
    focus: "Snowmelt & Hydrostatic Basement Pressure",
    detail:
      "Clear melting snow away from basement egress window wells, confirm downspouts discharge 6+ feet past expansive clay soil, and test primary plus backup sump pumps before heavy April storms soak lower-level framing.",
  },
  {
    season: "Q2 // Summer (June – August)",
    focus: "Evaporative Cooler Humidity & Hail Roof Leaks",
    detail:
      "Track indoor relative humidity with a digital hygrometer during July–August monsoons, keep relief windows open when running swamp coolers, and inspect attic decking after severe Adams County hailstorms.",
  },
  {
    season: "Q3 // Fall (September – November)",
    focus: "Gutter Drainage & Plumbing Winterization",
    detail:
      "Flush clogged gutters, disconnect exterior garden hoses before the first freeze, insulate crawl space rim joists, and verify bathroom exhaust fans vent completely outdoors rather than into attic insulation.",
  },
  {
    season: "Q4 // Winter (December – February)",
    focus: "Attic Frost Cycles & Frozen Pipe Prevention",
    detail:
      "Watch for foggy interior window condensation signaling excess household humidity, check north-facing attic sheathing for frost buildup on sunny afternoons, and keep utility rooms warm around exterior supply pipes.",
  },
];

export default function BlogHubPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_CONFIG.brandName} Blog`,
    description: BLOG_HUB_META.description,
    url: `${SITE_CONFIG.domain}/blog`,
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.publishedAt,
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      image: `${SITE_CONFIG.domain}${post.coverImage}`,
    })),
  };

  return (
    <>
      <JsonLd data={blogSchema} />

      <PageHero
        eyebrow="Thornton Mold Prevention & Air Quality Blog"
        title="Local Mold Guides Written Specifically for Thornton, CO Homes"
        subtitle="Explore field-tested articles on Front Range snowmelt seepage, evaporative swamp cooler humidity, attic frost staining, and certified IICRC S520 remediation standards."
        imageSrc="/images/blog-moisture-signs.jpg"
        imageAlt="Window condensation droplets representing indoor moisture monitoring in Thornton"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Blog Articles Grid */}
        <section aria-labelledby="latest-articles-heading">
          <AnimatedSection className="max-w-3xl border-b-2 border-ink-950 pb-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
              Featured Local Articles
            </p>
            <h2
              id="latest-articles-heading"
              className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl"
            >
              In-Depth Mold Detection, Prevention &amp; Remediation Articles
            </h2>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post, idx) => (
              <AnimatedCard
                key={post.slug}
                delay={idx * 0.06}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[6px_6px_0px_#162036]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-md border border-ink-950 bg-amber-300 px-3 py-1 font-mono text-[11px] font-bold text-ink-950">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-semibold text-ink-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-copper-500" aria-hidden="true" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-copper-500" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ink-950">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 border-t border-ink-950/10 pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>Read Full Local Guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Deep Editorial Section */}
        <div className="mt-16">
          <RichContentSections sections={BLOG_HUB_EDITORIAL} />
        </div>

        {/* Thornton Four-Season Mold Prevention Calendar */}
        <AnimatedSection className="mt-16">
          <section className="rounded-3xl border-2 border-ink-950 bg-sand-100 p-6 shadow-[8px_8px_0px_#162036] sm:p-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
              Year-Round Adams County Maintenance
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-950">
              Four-Season Mold Prevention Calendar for Thornton Properties
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-800 sm:text-base">
              Colorado moisture patterns shift sharply every quarter. Pairing routine seasonal
              checks with rapid{" "}
              <BodyLink href="/services/water-damage-mold-remediation">
                water damage mold remediation
              </BodyLink>{" "}
              or{" "}
              <BodyLink href="/services/attic-mold-removal">
                attic mold removal
              </BodyLink>{" "}
              whenever leaks occur keeps structural framing dry across Thornton,{" "}
              <BodyLink href="/locations/brighton-co">Brighton, CO</BodyLink>, and{" "}
              <BodyLink href="/locations/commerce-city-co">Commerce City, CO</BodyLink>.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {SEASONAL_CHECKLIST.map((item) => (
                <div
                  key={item.season}
                  className="rounded-2xl border-2 border-ink-950 bg-white p-6 shadow-[4px_4px_0px_#162036]"
                >
                  <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-copper-600">
                    {item.season}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink-950">{item.focus}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <PhoneOnlyReadiness
          contextTitle="Spotted Any Warning Signs From Our Guides? Call Now for Triage"
          cityLabel="Thornton, CO"
        />
      </div>
    </>
  );
}
