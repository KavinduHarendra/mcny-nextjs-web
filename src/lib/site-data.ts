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
  detailDescription: string;
  ctaLabel: string;
  image: string;
  iconKey:
    | "briefcase"
    | "compass"
    | "activity"
    | "heart"
    | "building"
    | "users";
}

export interface MembershipTier {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  tagline: string;
  accessModel: string;
  features: string[];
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
  iconKey: "award" | "map" | "heart" | "clock";
}

export interface ServiceRegionItem {
  id: "ny" | "nj" | "fl";
  name: string;
  abbr: string;
  headline: string;
  coverage: string;
  pinX: number;
  pinY: number;
}

export interface InsightArticleItem {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Concierge Medicine",
    href: "#video-feature",
    children: [
      {
        label: "What is Concierge Medicine?",
        href: "#video-feature",
        description: "Unhurried, relationship-driven primary & preventive care.",
      },
      {
        label: "Patient Experience",
        href: "#testimonials",
        description: "How MCNY members experience proactive medical support.",
      },
    ],
  },
  {
    label: "Tailored Care",
    href: "#goals",
    children: [
      { label: "Busy Professionals & Executives", href: "#goals" },
      { label: "Clarity & Confidence", href: "#goals" },
      { label: "Proactive Health Optimization", href: "#goals" },
      { label: "Ongoing Condition Management", href: "#goals" },
      { label: "Corporate & Leadership Teams", href: "#goals" },
      { label: "Household & Loved Ones", href: "#goals" },
    ],
  },
  {
    label: "Membership",
    href: "#memberships",
    children: [
      { label: "Individual Membership", href: "#memberships" },
      { label: "Household Membership", href: "#memberships" },
      { label: "Corporate Memberships", href: "#memberships" },
    ],
  },
  {
    label: "Resources",
    href: "#insights",
    children: [
      { label: "Featured Insights", href: "#insights" },
      { label: "Service Regions (NY • NJ • FL)", href: "#regions" },
      { label: "About Our Practice", href: "#trust" },
    ],
  },
];

export const PERSONAS: PersonaItem[] = [
  {
    id: "busy-professional",
    title: "A Busy Professional or Executive?",
    description:
      "Healthcare that fits around your schedule through home or office visits, telehealth, and direct provider access.",
    detailDescription:
      "Your calendar shouldn't dictate your standard of care. Medical Concierge NY brings experienced clinicians directly to your home, private office, or screen with same-day responsiveness and zero waiting rooms — built for executives who value both time and thoroughness.",
    ctaLabel: "Explore This Option",
    image: "/images/telehealth-consultation.jpg",
    iconKey: "briefcase",
  },
  {
    id: "clarity-confidence",
    title: "Looking for Clarity and Confidence?",
    description:
      "Get answers, reassurance, and ongoing healthcare guidance from a provider who truly knows your medical history.",
    detailDescription:
      "Stop navigating fragmented opinions and rushed 10-minute appointments. Enjoy unhurried clinical conversations, transparent diagnostic explanations, and a dedicated provider who follows up proactively until you have complete peace of mind.",
    ctaLabel: "Explore This Option",
    image: "/images/telehealth-consultation.jpg",
    iconKey: "compass",
  },
  {
    id: "proactive-health",
    title: "Seeking a More Proactive Approach to Health?",
    description:
      "Prevention-first diagnostics, personalized health roadmaps, and continuous optimization before issues arise.",
    detailDescription:
      "Move beyond reactive sick-care with comprehensive annual baselines, cardiometabolic risk evaluation, and longitudinal health tracking designed to keep you performing at your best across every decade.",
    ctaLabel: "Explore This Option",
    image: "/images/nyc-lifestyle-video.jpg",
    iconKey: "activity",
  },
  {
    id: "focused-condition",
    title: "Currently Focused on a Condition?",
    description:
      "Steady clinical oversight, specialist coordination, and responsive adjustments for ongoing health needs.",
    detailDescription:
      "Managing a chronic or complex condition requires consistent attention, not waiting weeks for a portal reply. Our team coordinates directly with top specialists and adjusts your care plan in real time.",
    ctaLabel: "Explore This Option",
    image: "/images/telehealth-consultation.jpg",
    iconKey: "heart",
  },
  {
    id: "leadership-team",
    title: "Seeking Healthcare Solutions for Your Leadership Team?",
    description:
      "Tailored executive health programs designed around leadership continuity, discretion, and multi-state access.",
    detailDescription:
      "Protect your organization's most valuable decision-makers with on-site office visits, travel-ready telehealth across NY, NJ, and FL, and confidential executive wellness assessments.",
    ctaLabel: "Explore This Option",
    image: "/images/nyc-lifestyle-video.jpg",
    iconKey: "building",
  },
  {
    id: "loved-one",
    title: "Supporting a Loved One's Health?",
    description:
      "Coordinated medical guidance for spouses, aging parents, and young adult family members with one trusted team.",
    detailDescription:
      "Give the people closest to you direct access to attentive clinicians who know their full medical picture, simplifying complex care decisions and providing calm reassurance when it matters most.",
    ctaLabel: "Explore This Option",
    image: "/images/telehealth-consultation.jpg",
    iconKey: "users",
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "individual",
    title: "Individual Membership",
    description:
      "Our Signature and Elite Memberships provide personalized concierge healthcare with direct provider access, preventive care, and ongoing health support.",
    ctaLabel: "Explore Individual Memberships",
    tagline: "Signature & Elite Individual Plans",
    accessModel: "Direct 24/7 provider access • Home, office & telehealth",
    features: [
      "Direct phone, secure text & video access to your clinical team",
      "Unhurried comprehensive preventive exams & personalized roadmaps",
      "In-home and office visits across eligible NY, NJ, and FL regions",
      "Coordinated specialist referrals and diagnostic follow-through",
    ],
  },
  {
    id: "household",
    title: "Household Membership",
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
    title: "Corporate Memberships",
    description:
      "Support your leadership team with tailored executive healthcare designed around performance, accessibility, and continuity of care.",
    ctaLabel: "Explore Corporate Programs",
    tagline: "Executive & Leadership Health Programs",
    accessModel: "On-site, private office & tri-region executive access",
    features: [
      "Tailored medical access aligned with demanding executive calendars",
      "Discreet on-site corporate office visits & rapid clinical triage",
      "Proactive longevity, travel readiness, and annual assessments",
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
    id: "ck-manhattan",
    quote:
      "What sets Medical Concierge NY apart is the relationship you build with the team. They know my medical history, anticipate questions before appointments, and are genuinely available when I need them most. It feels like having a trusted physician in the family.",
    author: "C. K.",
    location: "Manhattan, NY",
    rating: 5,
  },
  {
    id: "sl-palmbeach",
    quote:
      "Splitting time between New York and Florida used to mean fragmented care and endless portal messages. With MCNY, my care team stays seamlessly connected no matter where I am.",
    author: "S. L.",
    location: "Palm Beach, FL",
    rating: 5,
  },
  {
    id: "rk-bergen",
    quote:
      "Having an experienced clinician come directly to our home in New Jersey when my parents needed urgent evaluation spared us an unnecessary ER trip and gave our entire family tremendous peace of mind.",
    author: "R. K.",
    location: "Bergen County, NJ",
    rating: 5,
  },
];

export const TRUST_STATS: TrustStatItem[] = [
  {
    value: "27+",
    label: "years of combined clinical experience",
    iconKey: "award",
  },
  {
    value: "NY • NJ • FL",
    label: "Membership Available",
    iconKey: "map",
  },
  {
    value: "Personalized",
    label: "Membership-Based Healthcare",
    iconKey: "heart",
  },
  {
    value: "Flexible",
    label: "Home, Office & Telehealth",
    iconKey: "clock",
  },
];

export const SERVICE_REGIONS: ServiceRegionItem[] = [
  {
    id: "ny",
    name: "New York",
    abbr: "NY",
    headline: "Manhattan, Westchester, Rockland & Long Island",
    coverage:
      "In-home and private office concierge visits paired with direct provider access and hospital specialist coordination across New York.",
    pinX: 525,
    pinY: 132,
  },
  {
    id: "nj",
    name: "New Jersey",
    abbr: "NJ",
    headline: "Bergen County, Northern & Central New Jersey",
    coverage:
      "Personalized care delivered at home or office throughout New Jersey with seamless tri-state clinical continuity.",
    pinX: 520,
    pinY: 152,
  },
  {
    id: "fl",
    name: "Florida",
    abbr: "FL",
    headline: "South Florida, Palm Beach & Seasonal Residences",
    coverage:
      "Uninterrupted year-round and seasonal concierge healthcare across Florida, keeping your trusted team connected wherever you reside.",
    pinX: 486,
    pinY: 316,
  },
];

export const FEATURED_INSIGHTS: InsightArticleItem[] = [
  {
    id: "better-care-1",
    tag: "Article",
    title: "Your health deserves better care",
    excerpt:
      "Medicine built around you, not schedules. A personal physician who knows your history, your goals, and what matters most to your health.",
    image: "/images/telehealth-consultation.jpg",
    readTime: "4 min read",
  },
  {
    id: "better-care-2",
    tag: "Article",
    title: "Proactive prevention over rushed visits",
    excerpt:
      "How unhurried annual assessments and direct clinician relationships uncover risks early and replace fragmented urgent care.",
    image: "/images/nyc-lifestyle-video.jpg",
    readTime: "5 min read",
  },
  {
    id: "better-care-3",
    tag: "Article",
    title: "Seamless care across NY, NJ & FL",
    excerpt:
      "Maintaining one continuous clinical relationship whether you are at home in New York, in the office in New Jersey, or wintering in Florida.",
    image: "/images/telehealth-consultation.jpg",
    readTime: "3 min read",
  },
];

export const FOOTER_LINKS_COL_1 = [
  { label: "Home", href: "#hero" },
  { label: "Concierge Medicine", href: "#video-feature" },
  { label: "Tailored Care", href: "#goals" },
  { label: "About Us", href: "#trust" },
  { label: "Individual & Household", href: "#memberships" },
  { label: "Corporate Programs", href: "#memberships" },
];

export const FOOTER_LINKS_COL_2 = [
  { label: "Memberships", href: "#memberships" },
  { label: "Patient Experience", href: "#testimonials" },
  { label: "Our Locations", href: "#regions" },
  { label: "Featured Insights", href: "#insights" },
  { label: "Contact Us", href: "#footer" },
  { label: "Privacy Policy", href: "#privacy" },
];
