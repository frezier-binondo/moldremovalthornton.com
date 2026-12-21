import type { Metadata } from "next";
import { MapPin, Clock, ShieldCheck, PhoneCall, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RichContentSections } from "@/components/RichContent";
import { PhoneOnlyReadiness } from "@/components/PhoneOnlyReadiness";
import { CallNowButton } from "@/components/CallNowButton";
import { AnimatedSection } from "@/components/AnimatedSection";
import { BodyLink } from "@/components/BodyLink";
import { JsonLd } from "@/components/JsonLd";
import { CONTACT_SECTIONS } from "@/data/faq-contact-data";
import { SITE_CONFIG, LOCATION_SLUGS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Mold Removal Thornton, CO | 24/7 Phone-Only Dispatch & Map",
  description:
    "Phone-only 24/7 mold removal dispatch in Thornton, CO with service area map. Zero forms—call now for immediate local triage across Adams & Broomfield Counties.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_CONFIG.brandName}`,
    url: `${SITE_CONFIG.domain}/contact`,
    mainEntity: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.brandName,
      hasMap: SITE_CONFIG.mapShareUrl,
      areaServed: "Thornton, CO and Adams & Broomfield Counties",
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <PageHero
        eyebrow="Phone-Only Direct Dispatch • Zero Lead Forms"
        title="Contact Mold Removal Thornton — Speak Live With a Local Specialist"
        subtitle="Active moisture and indoor mold cannot wait on email forms. Tap Call Now directly from your mobile device for immediate triage, safety precautions, and rapid local scheduling across Thornton, CO."
        imageSrc="/images/emergency-dispatch.jpg"
        imageAlt="Thornton Colorado neighborhoods covered by 24/7 phone-only mold dispatch"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Direct Phone-Only Dispatch Card + Interactive Map */}
        <AnimatedSection>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Phone-Only Info Panel (NO LEAD FORM!) */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-ink-950 bg-white p-7 shadow-[8px_8px_0px_#162036] sm:p-10 lg:col-span-5">
              <div>
                <p className="inline-flex items-center gap-2 rounded-md border border-ink-950 bg-amber-300 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-950">
                  <span className="h-2 w-2 rounded-full bg-copper-600 animate-pulse" />
                  Live Phone Dispatch Open 24/7
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold text-ink-950">
                  Tap Below to Connect Immediately
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  We intentionally do not use web lead forms so urgent Thornton homeowners and
                  facility managers never sit waiting in an inbox while mold spreads. One quick
                  call connects you directly to local remediation guidance.
                </p>

                <div className="mt-7">
                  <CallNowButton size="lg" fullWidth showPulse />
                </div>

                <div className="mt-8 space-y-4 border-t-2 border-ink-950/10 pt-6 text-sm text-ink-800">
                  <div className="flex items-start gap-3">
                    <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-copper-500" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-ink-950">Direct Phone-Only Triage</p>
                      <p className="text-xs text-ink-600">
                        Immediate step-by-step containment advice and scheduling on the first call.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-ink-950">Service Hours</p>
                      <p className="text-xs text-ink-600">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-copper-500" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-ink-950">Primary Service Area</p>
                      <p className="text-xs text-ink-600">{SITE_CONFIG.serviceAreaSummary}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-ink-950">Certified Containment</p>
                      <p className="text-xs text-ink-600">
                        ANSI/IICRC S520 negative-air HEPA standards across residential &amp;
                        commercial sites.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t-2 border-ink-950/10 pt-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-600">
                  Nearby Markets Served
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  {LOCATION_SLUGS.map((l) => (
                    <BodyLink key={l.slug} href={`/locations/${l.slug}`}>
                      {l.city}, {l.state}
                    </BodyLink>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive Google Map Panel */}
            <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-ink-950 bg-white shadow-[8px_8px_0px_#162036] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink-950 bg-ink-950 px-6 py-4 text-alabaster">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Interactive Service Area Map
                  </p>
                  <h2 className="font-display text-xl font-bold">
                    Thornton, Colorado Dispatch Zone
                  </h2>
                </div>
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-light inline-flex items-center gap-1 text-xs"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative min-h-[420px] flex-1 bg-sand-100">
                <iframe
                  title="Mold Removal Thornton CO Location Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </AnimatedSection>

        <PhoneOnlyReadiness
          contextTitle="What To Have Ready Before Tapping Call Now"
          cityLabel="Thornton, CO"
        />

        <div className="mt-14">
          <RichContentSections sections={CONTACT_SECTIONS} />
        </div>
      </div>
    </>
  );
}
