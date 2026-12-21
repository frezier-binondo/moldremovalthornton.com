export const SITE_CONFIG = {
  brandName: "Mold Removal Thornton",
  domain: "https://moldremovalthornton.com",
  city: "Thornton",
  state: "CO",
  county: "Adams County",
  phoneHref: "tel:+17262689261",
  ctaLabel: "Call Now",
  mapShareUrl: "https://maps.app.goo.gl/dt9jvz2dSshEgZJa7",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Thornton,+CO+80229,+USA&t=&z=12&ie=UTF8&iwloc=&output=embed",
  serviceAreaSummary:
    "Serving Thornton, Northglenn, Westminster, Broomfield, Brighton, and Commerce City across Adams and Broomfield Counties.",
  hours: "24/7 Emergency Mold Dispatch & Rapid Inspections",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const SERVICE_SLUGS = [
  { slug: "mold-inspection-and-testing", shortTitle: "Mold Inspection & Testing" },
  { slug: "black-mold-removal", shortTitle: "Black Mold Removal" },
  { slug: "basement-mold-remediation", shortTitle: "Basement Mold Remediation" },
  { slug: "attic-mold-removal", shortTitle: "Attic Mold Removal" },
  { slug: "crawl-space-mold-removal", shortTitle: "Crawl Space Mold Removal" },
  { slug: "bathroom-and-kitchen-mold-removal", shortTitle: "Bathroom & Kitchen Mold Removal" },
  { slug: "water-damage-mold-remediation", shortTitle: "Water Damage Mold Remediation" },
  { slug: "commercial-mold-remediation", shortTitle: "Commercial Mold Remediation" },
  { slug: "mold-odor-removal-and-air-purification", shortTitle: "Mold Odor & Air Purification" },
] as const;

export const LOCATION_SLUGS = [
  { slug: "northglenn-co", city: "Northglenn", state: "CO" },
  { slug: "westminster-co", city: "Westminster", state: "CO" },
  { slug: "broomfield-co", city: "Broomfield", state: "CO" },
  { slug: "brighton-co", city: "Brighton", state: "CO" },
  { slug: "commerce-city-co", city: "Commerce City", state: "CO" },
] as const;
