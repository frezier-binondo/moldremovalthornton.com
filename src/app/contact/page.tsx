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

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sleek Phone-Only Dispatch Card (NO LEAD FORM!) */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/10 sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Phone Dispatch Open 24/7
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-slate-950">
                  Tap Below to Connect Immediately
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  We intentionally do not use web lead forms so urgent Thornton homeowners and
                  facility managers never sit waiting in an inbox while mold spreads. One quick
                  call connects you directly to local remediation guidance.
                </p>

                <div className="mt-7">
                  <CallNowButton size="lg" fullWidth showPulse />
                </div>

                <div className="mt-8 space-y-4 border-t border-slate-100 pt-6 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-950">Direct Phone-Only Triage</p>
                      <p className="text-xs text-slate-500">
                        Immediate step-by-step containment advice and scheduling on the first call.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-950">Service Hours</p>
                      <p className="text-xs text-slate-500">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-950">Primary Service Area</p>
                      <p className="text-xs text-slate-500">{SITE_CONFIG.serviceAreaSummary}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-950">Certified Containment</p>
                      <p className="text-xs text-slate-500">
                        ANSI/IICRC S520 negative-air HEPA standards across residential &amp;
                        commercial sites.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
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

            {/* Interactive Map Card */}
            <div className="flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/10 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-950 px-6 py-4 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                    Interactive Service Area Map
                  </p>
                  <h2 className="font-display text-lg font-bold">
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
              <div className="relative min-h-[420px] flex-1 bg-slate-100">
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
