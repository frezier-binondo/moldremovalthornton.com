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
    season: "Spring (March – May)",
    focus: "Snowmelt & Hydrostatic Basement Pressure",
    detail:
      "Clear melting snow away from basement egress window wells, confirm downspouts discharge 6+ feet past expansive clay soil, and test primary plus backup sump pumps before heavy April storms soak lower-level framing.",
  },
  {
    season: "Summer (June – August)",
    focus: "Evaporative Cooler Humidity & Hail Roof Leaks",
    detail:
      "Track indoor relative humidity with a digital hygrometer during July–August monsoons, keep relief windows open when running swamp coolers, and inspect attic decking after severe Adams County hailstorms.",
  },
  {
    season: "Fall (September – November)",
    focus: "Gutter Drainage & Plumbing Winterization",
    detail:
      "Flush clogged gutters, disconnect exterior garden hoses before the first freeze, insulate crawl space rim joists, and verify bathroom exhaust fans vent completely outdoors rather than into attic insulation.",
  },
  {
    season: "Winter (December – February)",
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

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section aria-labelledby="latest-articles-heading">
          <AnimatedSection className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
              Featured Local Articles
            </span>
            <h2
              id="latest-articles-heading"
              className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl"
            >
              In-Depth Mold Detection, Prevention &amp; Remediation Articles
            </h2>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post, idx) => (
              <AnimatedCard
                key={post.slug}
                delay={idx * 0.06}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:border-blue-300/70 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-sky-300 backdrop-blur-md">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-slate-950">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 border-t border-slate-100 pt-4">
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

        <div className="mt-16">
          <RichContentSections sections={BLOG_HUB_EDITORIAL} />
        </div>

        {/* Four-Season Prevention Grid */}
        <AnimatedSection className="mt-16">
          <section className="rounded-[2rem] border border-slate-200/80 bg-surface p-6 shadow-xs sm:p-10">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
              Year-Round Adams County Maintenance
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">
              Four-Season Mold Prevention Calendar for Thornton Properties
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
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
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {item.season}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950">
                    {item.focus}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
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
