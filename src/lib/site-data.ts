export interface NavChildLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChildLink[];
}

export interface PersonaItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  highlights: string[];
  accentLabel: string;
}

export interface MembershipTier {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  tagline: string;
  features: string[];
  accessModel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export interface TrustStatItem {
  value: string;
  label: string;
}

export interface ServiceRegionItem {
  id: "ny" | "nj" | "fl";
  name: string;
  abbr: string;
  headline: string;
  coverage: string;
  modalities: string[];
  responseTime: string;
}

export interface BlogArticleItem {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  ctaLabel: string;
  visualTone: "editorial" | "diagnostic" | "preventive";
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Concierge medicine",
    href: "#memberships",
    children: [
      {
        label: "Concierge medicine",
        href: "#hero",
        description: "Direct provider access and proactive, unhurried care.",
      },
      {
        label: "Patient Experience",
        href: "#testimonials",
        description: "What members experience across NY, NJ, and FL.",
      },
    ],
  },
  {
    label: "Tailored care",
    href: "#goals",
    children: [
      { label: "Health optimisers", href: "#goals" },
      { label: "Busy professionals", href: "#goals" },
      { label: "Health-conscious individuals", href: "#goals" },
      { label: "Patients managing chronic conditions", href: "#goals" },
      { label: "Families & Household care", href: "#memberships" },
      { label: "Corporate & leadership teams", href: "#memberships" },
    ],
  },
  {
    label: "About",
    href: "#trust",
    children: [
      { label: "About us", href: "#trust" },
      { label: "Our locations", href: "#regions" },
    ],
  },
  {
    label: "Resources",
    href: "#resources",
  },
];

export const PERSONAS: PersonaItem[] = [
  {
    id: "busy-professional",
    title: "I’m a busy professional",
    description:
      "Healthcare that fits around your schedule through home or office visits, telehealth, and direct provider access.",
    badge: "Executive & Schedule-First",
    accentLabel: "Home • Office • Telehealth",
    highlights: [
      "Same-day or next-day appointments",
      "Direct provider phone & text access",
      "On-site executive office or home visits",
    ],
  },
  {
    id: "clarity-confidence",
    title: "I’m Looking for Clarity & Confidence",
    description:
      "Get answers, reassurance, and ongoing healthcare guidance from a provider who knows you.",
    badge: "Relationship-Driven Care",
    accentLabel: "Unhurried Consultations",
    highlights: [
      "Comprehensive review of labs & history",
      "Clear second-opinion & specialist guidance",
      "Proactive follow-ups after every visit",
    ],
  },
  {
    id: "health-optimiser",
    title: "I Want Proactive Prevention & Longevity",
    description:
      "Stay ahead of future risks with personalized preventive planning, advanced diagnostics, and long-term health optimization.",
    badge: "Preventive Strategy",
    accentLabel: "Long-Term Wellness",
    highlights: [
      "Annual comprehensive wellness baselines",
      "Cardiometabolic & lifestyle optimization",
      "Continuous preventive tracking",
    ],
  },
  {
    id: "chronic-conditions",
    title: "I’m Managing an Ongoing Condition",
    description:
      "Steady, attentive care and coordinated specialist management for complex or chronic health needs.",
    badge: "Continuity of Care",
    accentLabel: "Coordinated Management",
    highlights: [
      "Direct coordination with top specialists",
      "Timely medication & care-plan adjustments",
      "Consistent clinical oversight without wait times",
    ],
  },
  {
    id: "family-household",
    title: "I’m Caring for My Family & Loved Ones",
    description:
      "Dependable medical guidance for you, your spouse, and eligible young adult family members with one trusted team.",
    badge: "Household Coverage",
    accentLabel: "Multi-Generational Support",
    highlights: [
      "Coordinated care across household members",
      "Rapid clinical triage when illness strikes",
      "Seamless guidance for young adults away at school",
    ],
  },
  {
    id: "corporate-leadership",
    title: "I’m Supporting a Leadership Team",
    description:
      "Tailored executive healthcare built around leadership continuity, discretion, and travel-ready access across NY, NJ, and FL.",
    badge: "Corporate & Executive",
    accentLabel: "Leadership Continuity",
    highlights: [
      "Multi-state access across NY, NJ & FL",
      "Confidential executive wellness reviews",
      "Priority scheduling & dedicated care navigation",
    ],
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "individual",
    title: "Individual membership",
    description:
      "Our Signature and Elite Memberships provide personalized concierge healthcare with direct provider access, preventive care, and ongoing health support.",
    ctaLabel: "Explore Individual Memberships",
    tagline: "Signature & Elite Individual Plans",
    accessModel: "Direct 24/7 provider access • Home, office & telehealth",
    features: [
      "Direct phone, secure messaging & video access to your clinical team",
      "Unhurried comprehensive preventive exams & personalized health roadmaps",
      "Home and office visits across eligible NY, NJ, and FL service areas",
      "Coordinated specialist referrals and diagnostic follow-through",
    ],
  },
  {
    id: "household",
    title: "Household membership",
    description:
      "Extend personalized healthcare to your spouse and eligible young adult family members with exclusive family membership benefits.",
    ctaLabel: "Explore Household Memberships",
    tagline: "Coordinated Family & Spouse Benefits",
    accessModel: "Unified household continuity • Multi-region support",
    features: [
      "Preferred household enrollment rates for spouses & partners",
      "Coverage extension for eligible young adult family members",
      "Centralized clinical familiarity across your entire household",
      "Same-day telehealth triage wherever family members travel or study",
    ],
  },
  {
    id: "corporate",
    title: "Corporate & Executive memberships",
    description:
      "Support your leadership team with tailored executive healthcare designed around performance, accessibility, and continuity of care.",
    ctaLabel: "Explore Executive Programs",
    tagline: "Executive & Leadership Health Programs",
    accessModel: "On-site, private office & tri-region executive access",
    features: [
      "Tailored medical access aligned with demanding executive calendars",
      "Discreet on-site corporate office visits & rapid clinical triage",
      "Proactive longevity, travel readiness, and annual executive assessments",
      "Dedicated account coordination for leadership teams",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dm-rockland",
    quote:
      "PA Adam Tilson and the MCNY team have exceeded every expectation. The level of responsiveness, professionalism, and personalized attention is unlike anything I have experienced in healthcare. I always feel heard, supported, and confident knowing my care is being managed proactively.",
    author: "D. M.",
    location: "Rockland County",
    rating: 5,
  },
  {
    id: "rk-manhattan",
    quote:
      "Having direct access to a clinician who truly knows my history has transformed how my family approaches healthcare. Whether it is a late-evening telehealth check-in or an in-home visit before travel, MCNY delivers calm, attentive medicine without friction.",
    author: "R. K.",
    location: "Manhattan, NY",
    rating: 5,
  },
  {
    id: "sl-palmbeach",
    quote:
      "Splitting time between New York and Florida used to mean fragmented care and endless portal messages. With Medical Concierge NY, my care team stays seamlessly connected no matter where I am.",
    author: "S. L.",
    location: "Palm Beach, FL",
    rating: 5,
  },
];

export const TRUST_STATS: TrustStatItem[] = [
  {
    value: "27+",
    label: "years of combined clinical experience",
  },
  {
    value: "NY • NJ • FL",
    label: "Membership Available",
  },
  {
    value: "Personalised",
    label: "Membership-Based Healthcare",
  },
  {
    value: "Home, Office & Telehealth",
    label: "Care Designed Around Your Lifestyle",
  },
];

export const SERVICE_REGIONS: ServiceRegionItem[] = [
  {
    id: "ny",
    name: "New York",
    abbr: "NY",
    headline: "Manhattan, Westchester, Rockland & Long Island",
    coverage:
      "In-home and private office visits paired with direct provider access and rapid hospital specialist coordination across New York.",
    modalities: ["Home Visits", "Office Visits", "24/7 Telehealth"],
    responseTime: "Direct clinician response",
  },
  {
    id: "nj",
    name: "New Jersey",
    abbr: "NJ",
    headline: "Bergen County, Northern & Central New Jersey",
    coverage:
      "Personalized concierge visits in the comfort of your home or office, backed by seamless tri-state diagnostic and specialty coordination.",
    modalities: ["Home Visits", "Telehealth", "Care Coordination"],
    responseTime: "Same-day clinical triage",
  },
  {
    id: "fl",
    name: "Florida",
    abbr: "FL",
    headline: "South Florida, Palm Beach & Seasonal Residences",
    coverage:
      "Uninterrupted continuity of care for year-round and seasonal Florida residents, keeping one trusted medical team connected to your health.",
    modalities: ["Seasonal Continuity", "Home Visits", "Secure Telehealth"],
    responseTime: "Year-round continuity",
  },
];

export const BLOG_POSTS: BlogArticleItem[] = [
  {
    id: "built-around-you",
    category: "Concierge Care",
    readTime: "4 min read",
    title: "Your health deserves better care",
    excerpt:
      "Medicine built around you, not schedules. A personal physician who knows your history, your goals, and what matters most to your health.",
    ctaLabel: "Learn more",
    visualTone: "editorial",
  },
  {
    id: "proactive-prevention",
    category: "Preventive Health",
    readTime: "5 min read",
    title: "Your health deserves better care",
    excerpt:
      "Medicine built around you, not schedules. A personal physician who knows your history, your goals, and what matters most to your health.",
    ctaLabel: "Learn more",
    visualTone: "diagnostic",
  },
  {
    id: "continuity-across-regions",
    category: "Member Experience",
    readTime: "3 min read",
    title: "Your health deserves better care",
    excerpt:
      "Medicine built around you, not schedules. A personal physician who knows your history, your goals, and what matters most to your health.",
    ctaLabel: "Learn more",
    visualTone: "preventive",
  },
];

export const FOOTER_LINKS_COL_1 = [
  { label: "MCNY Home", href: "#hero" },
  { label: "Concierge medicine", href: "#goals" },
  { label: "Tailored care", href: "#memberships" },
  { label: "About", href: "#trust" },
];

export const FOOTER_LINKS_COL_2 = [
  { label: "Our locations", href: "#regions" },
  { label: "Patient experience", href: "#testimonials" },
  { label: "Contact us", href: "#footer" },
  { label: "Privacy policy", href: "#privacy" },
];
