import type { TextPart } from "@/components/RichContent";

export interface FaqItem {
  id: string;
  question: string;
  answer: TextPart[][];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How quickly can mold start growing after a leak or basement snowmelt in Thornton, CO?",
    answer: [
      [
        "Under typical indoor temperatures between 65°F and 80°F, airborne mold spores can colonize damp drywall paper, carpet backing, or unfinished wood framing within 24 to 48 hours of water intrusion. Even though Thornton has a semi-arid outdoor climate, trapped moisture behind basement baseboards or beneath bathroom flooring creates a high-humidity microclimate that sustains rapid fungal growth. Calling promptly for ",
        { text: "water damage mold remediation in Thornton", href: "/services/water-damage-mold-remediation" },
        " stops secondary colonies before porous materials must be torn out.",
      ],
    ],
  },
  {
    id: "faq-2",
    question: "Can I clean black mold myself with household bleach or vinegar?",
    answer: [
      [
        "Household bleach only removes surface pigment on non-porous materials like glazed tile or glass; on porous surfaces such as gypsum drywall, wood studs, concrete block, or ceiling insulation, bleach evaporates on the surface while its water base penetrates deeper and feeds remaining roots. Scrubbing dry dark colonies without containment also launches high concentrations of spores into household air. According to the ",
        {
          text: "CDC Mold Cleanup and Remediation Guidance",
          href: "https://www.cdc.gov/mold-health/about/clean-up.html",
          external: true,
        },
        ", areas larger than 10 square feet, hidden cavity growth, or suspected sewage-related contamination require professional containment and removal. For dark spotting on walls or ceilings, contact our ",
        { text: "black mold removal specialists", href: "/services/black-mold-removal" },
        " directly by phone.",
      ],
    ],
  },
  {
    id: "faq-3",
    question: "How do I know if mold is hiding behind drywall or inside my Thornton basement?",
    answer: [
      [
        "Common clues include persistent musty or damp cellar odors that strengthen when your furnace or air conditioner runs, bubbling or peeling paint near floor trim, warped laminate planks, white chalky efflorescence along concrete foundation walls, or recurring allergy symptoms that ease when you leave home. Our ",
        { text: "mold inspection and testing service", href: "/services/mold-inspection-and-testing" },
        " uses infrared thermal imaging and calibrated pinless moisture meters to detect concealed damp zones behind drywall before opening walls.",
      ],
    ],
  },
  {
    id: "faq-4",
    question: "Why do Thornton attics develop mold during Colorado winters?",
    answer: [
      [
        "Thornton experiences dramatic winter temperature swings where warm, humid household air from showers, cooking, and unsealed recessed lights rises into a freezing attic space. When warm vapor meets icy north-facing plywood roof sheathing, frost forms and melts during sunny afternoons, saturating wood decking until dark fungal staining spreads across rafters. Improperly routed bathroom exhaust fans discharging into attic insulation accelerate the problem. Our ",
        { text: "attic mold removal service", href: "/services/attic-mold-removal" },
        " removes sheathing contamination and identifies the ventilation failure causing recurring condensation.",
      ],
    ],
  },
  {
    id: "faq-5",
    question: "Do we need to leave our home while mold remediation is underway?",
    answer: [
      [
        "For many contained single-room projects—such as a localized bathroom vanity, utility closet, or isolated basement corner—homeowners can safely remain in unaffected parts of the house because we seal the work zone under negative HEPA air pressure. However, for extensive multi-room remediation, heavy HVAC involvement, or households with infants, elderly residents, asthma, or immune sensitivities, temporary relocation during active demolition is recommended for maximum comfort and safety. When you call, we will explain exact containment boundaries for your property.",
      ],
    ],
  },
  {
    id: "faq-6",
    question: "How long does professional mold removal usually take?",
    answer: [
      [
        "Most residential projects in Thornton take between two and five days from initial containment setup through final HEPA air scrubbing and moisture verification. Smaller localized bathroom or closet remediations can often be completed in one to two days, whereas large finished ",
        { text: "basement mold remediation projects", href: "/services/basement-mold-remediation" },
        " or full ",
        { text: "crawl space mold removal and drying", href: "/services/crawl-space-mold-removal" },
        " require additional structural drying hours so wood framing drops safely below 15 percent moisture content.",
      ],
    ],
  },
  {
    id: "faq-7",
    question: "Will homeowner insurance cover mold removal in Thornton, Colorado?",
    answer: [
      [
        "Coverage depends on your specific policy language and the underlying cause of moisture. Colorado property insurance policies frequently cover mold remediation when it directly results from a sudden and accidental covered peril—such as a burst frozen supply pipe, sudden water heater rupture, or storm-damaged roof leak—up to policy mold sub-limits. Gradual maintenance leaks or unaddressed groundwater seepage are often excluded. We document moisture readings, affected square footage, and photographic evidence clearly so you can submit accurate records to your adjuster.",
      ],
    ],
  },
  {
    id: "faq-8",
    question: "How do you stop mold spores from spreading into clean bedrooms and ductwork?",
    answer: [
      [
        "We strictly follow ANSI/IICRC S520 engineering controls: isolating the work area with 6-mil polyethylene sheeting, installing zippered entry chambers, shutting down and sealing nearby HVAC vents, and running commercial negative-air HEPA scrubbers that filter 99.97 percent of airborne particles down to 0.3 microns. Pairing containment with ",
        { text: "mold odor removal and HEPA air purification", href: "/services/mold-odor-removal-and-air-purification" },
        " prevents cross-contamination and leaves indoor air clean.",
      ],
    ],
  },
  {
    id: "faq-9",
    question: "Which cities near Thornton do your mold remediation technicians serve?",
    answer: [
      [
        "In addition to every neighborhood inside Thornton—including Eastlake, Original Thornton, Todd Creek, Woodglen, and Signal Creek—our local crews provide fast phone-dispatched remediation throughout ",
        { text: "Northglenn, CO", href: "/locations/northglenn-co" },
        ", ",
        { text: "Westminster, CO", href: "/locations/westminster-co" },
        ", ",
        { text: "Broomfield, CO", href: "/locations/broomfield-co" },
        ", ",
        { text: "Brighton, CO", href: "/locations/brighton-co" },
        ", and ",
        { text: "Commerce City, CO", href: "/locations/commerce-city-co" },
        ".",
      ],
    ],
  },
  {
    id: "faq-10",
    question: "Why don't you have a contact form, and what should I have ready when I call?",
    answer: [
      [
        "Active water intrusion and spreading mold spores cannot wait in an email inbox. Operating strictly by phone connects you directly to a local specialist who gives immediate safety steps (like turning off fans blowing on visible mold) and rapid scheduling. Before tapping Call Now, note the room affected, whether water is still actively leaking, the rough size of visible staining, your Thornton neighborhood or nearby city, and whether young children or sensitive individuals live on-site.",
      ],
    ],
  },
];

export const CONTACT_SECTIONS = [
  {
    id: "phone-only-dispatch-process",
    eyebrow: "Direct Phone-Only Dispatch",
    heading: "What Happens the Moment You Call Mold Removal Thornton",
    imageSrc: "/images/emergency-dispatch.jpg",
    imageAlt: "Thornton Colorado residential area served by rapid mold removal dispatch",
    imageCaption:
      "Immediate live telephone triage across Thornton, Northglenn, Westminster, Broomfield, Brighton, and Commerce City.",
    showInlineCta: true,
    paragraphs: [
      [
        "We intentionally eliminate slow web forms, automated ticket queues, and multi-day email back-and-forth. When mold growth or active dampness appears inside a basement, attic, bathroom, or commercial suite, a three-minute phone call gives you clear answers immediately. Our Thornton dispatch coordinator walks through your symptoms, identifies urgent containment precautions so spores do not spread through your HVAC system, and schedules on-site moisture mapping at the earliest available window.",
      ],
      [
        "Whether you need urgent ",
        { text: "black mold removal in Thornton", href: "/services/black-mold-removal" },
        ", diagnostic ",
        { text: "mold inspection and testing", href: "/services/mold-inspection-and-testing" },
        ", structural ",
        { text: "basement mold remediation", href: "/services/basement-mold-remediation" },
        ", or emergency ",
        { text: "water damage mold remediation", href: "/services/water-damage-mold-remediation" },
        ", one direct call routes the right equipment—thermal cameras, negative-air HEPA scrubbers, and LGR dehumidifiers—to your door.",
      ],
      [
        "For general public health guidance while awaiting your on-site inspection, the ",
        {
          text: "Colorado Department of Public Health & Environment (CDPHE) Indoor Air Quality Portal",
          href: "https://cdphe.colorado.gov/indoor-air-quality",
          external: true,
        },
        " recommends keeping indoor relative humidity below 50 percent, stopping active water sources immediately, and avoiding dry scraping of suspected fungal colonies. Our crews also respond promptly across neighboring ",
        { text: "Northglenn, CO", href: "/locations/northglenn-co" },
        " and ",
        { text: "Westminster, CO", href: "/locations/westminster-co" },
        " neighborhoods.",
      ],
    ],
  },
];
