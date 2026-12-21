import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { AnimatedCard, AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    image: `${SITE_CONFIG.domain}${post.coverImage}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={postSchema} />

      <PageHero
        eyebrow={`${post.category} • ${post.readTime} • Published ${post.publishedAt}`}
        title={post.title}
        subtitle={post.excerpt}
        imageSrc={post.coverImage}
        imageAlt={post.coverAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RichContentSections sections={post.sections} />

        <PhoneOnlyReadiness
          contextTitle="Need Local Thornton Mold Guidance Right Now?"
          cityLabel="Thornton, CO"
        />

        {/* Related Blog Posts */}
        <section className="mt-16" aria-labelledby="more-guides-heading">
          <AnimatedSection className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink-950 pb-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-copper-600">
                Keep Reading
              </p>
              <h2 id="more-guides-heading" className="mt-1 font-display text-2xl font-bold text-ink-950">
                More Thornton Mold &amp; Moisture Guides
              </h2>
            </div>
            <Link href="/blog" className="body-link text-sm">
              Back to All Blog Articles →
            </Link>
          </AnimatedSection>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((rel, idx) => (
              <AnimatedCard
                key={rel.slug}
                delay={idx * 0.05}
                className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink-950 bg-white shadow-[5px_5px_0px_#162036]"
              >
                <div className="relative aspect-[16/10] w-full bg-sand-100">
                  <Image
                    src={rel.coverImage}
                    alt={rel.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-copper-600">
                    {rel.category} • {rel.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink-950">{rel.title}</h3>
                  <div className="mt-4 border-t border-ink-950/10 pt-3">
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="body-link inline-flex items-center gap-1 text-xs"
                    >
                      <span>Read Guide</span>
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
