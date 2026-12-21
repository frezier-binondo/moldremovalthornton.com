import type { ContentSection } from "@/components/RichContent";

export interface ServicePageData {
  slug: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  cardSummary: string;
  quickFacts: string[];
  sections: ContentSection[];
}

export const SERVICES_HUB_META = {
  title: "Mold Removal Services in Thornton, CO",
  description:
    "Explore 9 certified mold removal services in Thornton, CO: inspection, black mold, basement, attic, crawl space, bathroom, water damage, commercial & air purification.",
};

export const SERVICES_HUB_SECTIONS: ContentSection[] = [
  {
    id: "thornton-service-silo-overview",
    eyebrow: "Structured Remediation Silo",
    heading: "Complete Mold Removal & Moisture Control Engineered for Thornton Properties",
    imageSrc: "/images/mold-inspection.jpg",
    imageAlt: "Certified mold technician assessing moisture and remediation scope in Thornton home",
    imageCaption:
      "Every service starts with accurate moisture detection and strict negative-air HEPA containment.",
    showInlineCta: true,
    paragraphs: [
      [
        "Mold rarely behaves identically from one room to another. Fungal colonies thriving on wet paper-backed drywall behind a basement bar require completely different engineering controls than winter frost-induced wood staining across attic roof decking or hidden vapor buildup inside a dirt-floor crawl space. That is why Mold Removal Thornton organizes our fieldwork into nine dedicated service disciplines—each built around specific Colorado building assemblies, Adams County groundwater patterns, and ANSI/IICRC S520 containment protocols.",
      ],
      [
        "Every project begins by identifying and isolating the exact water pathway feeding microbial growth. Whether your home needs diagnostic ",
        { text: "mold inspection and testing in Thornton", href: "/services/mold-inspection-and-testing" },
        " before a real estate closing, urgent ",
        { text: "black mold removal", href: "/services/black-mold-removal" },
        " following an upstairs plumbing failure, or structural ",
        { text: "basement mold remediation", href: "/services/basement-mold-remediation" },
        " after spring snowmelt pushes hydrostatic pressure through concrete cove joints, our team deploys industrial HEPA filtration and commercial dehumidification to restore healthy indoor air safely.",
      ],
      [
        "The ",
        {
          text: "IICRC S520 Standard for Professional Mold Remediation",
          href: "https://iicrc.org/s520/",
          external: true,
        },
        " emphasizes physical source removal under controlled containment rather than surface spraying or ozone masking. Following this science-based framework protects your family from cross-contamination while preventing costly recurrences inside hidden framing cavities.",
      ],
    ],
    bullets: [
      [
        "Diagnostic moisture mapping using thermal cameras and calibrated hygrometers before demolition.",
      ],
      [
        "Six-mil polyethylene containment barriers with continuous negative-pressure HEPA air scrubbers.",
      ],
      [
        "Targeted remediation for ",
        { text: "Thornton attics", href: "/services/attic-mold-removal" },
        ", ",
        { text: "crawl spaces", href: "/services/crawl-space-mold-removal" },
        ", bathrooms, kitchens, and commercial buildings.",
      ],
      [
        "Phone-only rapid dispatch extending across ",
        { text: "Northglenn, CO", href: "/locations/northglenn-co" },
        ", ",
        { text: "Westminster, CO", href: "/locations/westminster-co" },
        ", and all surrounding Adams County neighborhoods.",
      ],
    ],
  },
  {
    id: "matching-the-right-service",
    eyebrow: "Choose the Right Remediation Path",
    heading: "How to Identify Which Mold Service Your Home or Business Needs Right Now",
    imageSrc: "/images/water-damage.jpg",
    imageAlt: "Water pipe inspection and moisture troubleshooting in residential home",
    imageCaption:
      "Stopping active water leaks and stabilizing indoor relative humidity are mandatory first steps in every job.",
    paragraphs: [
      [
        "Homeowners frequently call us uncertain whether they need air sampling, localized cleanup, or full structural containment. A reliable rule of thumb starts with location and water history. If you recently experienced a burst frozen pipe, overflowing washing machine, or heavy basement rain intrusion within the last 72 hours, rapid ",
        { text: "water damage mold remediation", href: "/services/water-damage-mold-remediation" },
        " extracts trapped moisture and dries structural framing before visible colonies mature. If staining has already darkened shower drywall or swelled vanity cabinetry, our ",
        { text: "bathroom and kitchen mold removal team", href: "/services/bathroom-and-kitchen-mold-removal" },
        " safely removes compromised backing and sanitizes plumbing cavities.",
      ],
      [
        "For property managers overseeing retail corridors, clinics, or multi-tenant offices along 104th Avenue, Grant Street, and Washington Street, discreet ",
        { text: "commercial mold remediation", href: "/services/commercial-mold-remediation" },
        " minimizes operational disruption with off-hours containment and clear clearance documentation. Even after damaged materials are removed, lingering musty smells often persist inside porous fabrics or stagnant air pockets; dedicated ",
        { text: "mold odor removal and air purification", href: "/services/mold-odor-removal-and-air-purification" },
        " pairs multi-stage HEPA scrubbing with activated-carbon filtration to strip airborne microbial VOCs permanently.",
      ],
      [
        "Not sure where your problem starts? Because Mold Removal Thornton is strictly phone-only with zero contact forms, a quick call connects you straight to a local technician who asks five focused questions about your property—whether you live in central Thornton, ",
        { text: "Broomfield, CO", href: "/locations/broomfield-co" },
        ", ",
        { text: "Brighton, CO", href: "/locations/brighton-co" },
        ", or ",
        { text: "Commerce City, CO", href: "/locations/commerce-city-co" },
        "—and recommends the safest, most cost-effective service immediately.",
      ],
    ],
  },
];
