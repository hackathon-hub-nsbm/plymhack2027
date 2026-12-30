import type { CountryCode } from "@/lib/country";

export type ThemeMode = "comic" | "university";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
  featured?: boolean;
}

export interface CriteriaItem {
  code: string;
  title: string;
  description: string;
  assetKey: string;
  gridColor: string;
}

export interface TimelineMilestone {
  caseNumber: string;
  date: string;
  title: string;
  description: string;
  position: "above" | "below" | "center";
  leftVw: number;
  bgAssetKey: string;
  bgLeftVw: number;
  isGrandFinal?: boolean;
}

export interface AwardItem {
  rank: string;
  title: string;
  prize: string;
  sublabel: string;
  assetKey: string;
  tier: "gold" | "silver" | "bronze";
  colors: string;
  accentHex: string;
  glowRgba: string;
  borderRgba: string;
}

export interface OrganizerLogoItem {
  name: string;
  href: string;
  src: string;
  width: number;
  height: number;
  className: string;
}

export interface PartnerUniversityItem {
  name: string;
  href: string;
  src: string;
  width: number;
  height: number;
  className: string;
}

export interface PartnerSlot {
  key: string;
  name: string;
  href?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  curveY: number;
}

export interface FaqCampusFact {
  label: string;
  value: string;
}

export interface FaqCampusCard {
  heading: string;
  institution: string;
  location: string;
  facts: readonly FaqCampusFact[];
  websiteLabel?: string;
  websiteHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface SocialItem {
  name: "instagram" | "linkedin" | "facebook" | "github" | "youtube";
  label: string;
  href: string;
}

export interface LegalLinkItem {
  label: string;
  href: string;
}

export interface AiPromptItem {
  label: string;
  question: string;
}

export interface RegistrationPlaceholders {
  leaderEmail: string;
  teamCode: string;
  teamName: string;
  university: string;
  memberName: string;
  memberEmail: string;
  whatsapp: string;
}

export const SITE_LOGOS = {
  plymhack: "/logos/plymhack-lattice.svg",
  favicon: "/logos/plymhack-favicon.svg",
  nsbm: "/logos/nsbm-logo.svg",
  nsbmDark: "/logos/nsbm-logo-dark.svg",
  plymouth: "/logos/plymouth-logo.svg",
  plymouthDark: "/logos/plymouth-logo-dark.svg",
  deltaUniversity: "/logos/delta-university-logo.svg",
  peninsulaCollege: "/logos/peninsula-college-logo.svg",
  universityOfLahore: "/logos/uol-logo.svg",
  hackathonHub: "/logos/hackathon-hub-logo.svg",
} as const;

export interface SiteConfig {
  country: CountryCode;
  countryName: string;
  basePath: `/${CountryCode}`;
  themeMode: ThemeMode;
  showContact: boolean;
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
    siteName: string;
  };
  logos: typeof SITE_LOGOS;
  logoAlt: string;
  nav: readonly NavItem[];
  registerCta: {
    id: string;
    label: string;
    portalLabel: string;
    href: string;
  };
  hero: {
    line1: string;
    line2: string;
    line3: string;
    organizersLabel: string;
    organizers: readonly OrganizerLogoItem[];
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    portalCtaLabel: string;
    scrollLabel: string;
    bgAssetKey: string;
    frontAssetKey: string;
  };
  registration: {
    heading: string;
    subtitle: string;
    portalEyebrow: string;
    portalHeading: string;
    portalSubtitle: string;
    devpostUrl: string;
    defaultUniversity: string;
    placeholders: RegistrationPlaceholders;
    bgAssetKey: string;
    dossierAssetKey: string;
    accentTopRightAssetKey: string;
    accentBottomLeftAssetKey: string;
  };
  about: {
    headingPrefix: string;
    headingBrand: string;
    paragraphs: readonly string[];
    bookletLabel: string;
    stats: readonly StatItem[];
    floatingArtifacts: {
      topLeft: string;
      topRight: string;
      bottomCenter: string;
    };
    video: {
      caption: string;
      placeholderTitle: string;
      placeholderSubtitle: string;
    };
  };
  criteria: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: readonly CriteriaItem[];
  };
  timeline: {
    heading: string;
    subtitleLine1: string;
    subtitleLine2: string;
    skipLabel: string;
    mountainKey: string;
    ruinsMidKey: string;
    ruinsEndKey: string;
    milestones: readonly TimelineMilestone[];
  };
  rewards: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: readonly AwardItem[];
  };
  marquee: {
    topRow: readonly string[];
    bottomRow: readonly string[];
  };
  memories: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaPrompt: string;
    ctaLabel: string;
    ctaHref: string;
  };
  oc: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    bgAssetKey: string;
    cardBgAssetKeys: readonly string[];
  };
  partners: {
    heading: string;
    subtitle: string;
    topRow: readonly PartnerUniversityItem[];
    secondaryRow: readonly PartnerUniversityItem[];
    slots: readonly PartnerSlot[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    characterAssetKey: string;
    items: readonly FaqItem[];
    campusCard?: FaqCampusCard;
  };
  askAi: {
    heading: string;
    subtitle: string;
    headerTitle: string;
    assistantStatusLabel: string;
    placeholder: string;
    greetingPrefix: string;
    greetingBrand: string;
    greetingSuffix: string;
    prompts: readonly AiPromptItem[];
  };
  footer: {
    circleAssetKey: string;
    pillarAssetKey: string;
    statueAssetKey: string;
    leftDescription: string;
    rightDescription: string;
    copyright: string;
    showHackathonHubWordmark: boolean;
    wordmarkText?: string;
    legalLinks: readonly LegalLinkItem[];
    socials: readonly SocialItem[];
  };
}

export const siteConfig: SiteConfig = {
  country: "lk",
  countryName: "Sri Lanka",
  basePath: "/lk",
  themeMode: "comic",
  showContact: true,
  meta: {
    title: "PlymHack 2027 | International inter-university hackathon",
    description:
      "The University of Plymouth runs PlymHack 2027 on March 13, 2027 across its partner universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "University of Plymouth",
      "NSBM Green University",
      "Hackathon Hub NSBM",
      "international hackathon",
      "student developers",
    ],
    siteName: "PlymHack 2027",
  },
  logos: SITE_LOGOS,
  logoAlt: "PlymHack 2027 logo",
  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Timeline", href: "#timeline", id: "timeline" },
    { label: "Rewards", href: "#rewards", id: "rewards" },
    { label: "Memories", href: "#memories", id: "memories" },
    { label: "FAQ", href: "#faq", id: "faq" },
    { label: "Contact", href: "#oc", id: "oc" },
  ],
  registerCta: {
    id: "register",
    label: "Register",
    portalLabel: "Team portal",
    href: "#register",
  },
  hero: {
    line1: "International",
    line2: "inter-university",
    line3: "hackathon.",
    organizersLabel: "Organized by",
    organizers: [
      {
        name: "University of Plymouth",
        href: "https://www.plymouth.ac.uk",
        src: SITE_LOGOS.plymouthDark,
        width: 866,
        height: 179,
        className:
          "h-[34px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:h-[74px] w-auto select-none",
      },
      {
        name: "NSBM Green University Town",
        href: "https://www.nsbm.ac.lk",
        src: SITE_LOGOS.nsbmDark,
        width: 448,
        height: 202,
        className:
          "h-[46px] sm:h-[64px] md:h-[72px] lg:h-[80px] xl:h-[96px] w-auto -translate-y-0.5 sm:-translate-y-1 select-none",
      },
    ],
    subtitle:
      "Teams of 3 to 4 undergraduates across five countries build a working prototype in 24 hours on March 13, 2027.",
    ctaLabel: "Register your team",
    ctaHref: "#register",
    portalCtaLabel: "Open team portal",
    scrollLabel: "Scroll down",
    bgAssetKey: "hero.bg",
    frontAssetKey: "hero.front",
  },
  registration: {
    heading: "Register your team",
    subtitle:
      "Register a team of 3 to 4 undergraduates to receive your team code for Devpost.",
    portalEyebrow: "Signed in",
    portalHeading: "Team portal",
    portalSubtitle:
      "Use your team code on Devpost or update your team details below.",
    devpostUrl: "https://plymhack-2027.devpost.com/",
    defaultUniversity: "",
    placeholders: {
      leaderEmail: "kavindu@nsbm.ac.lk",
      teamCode: "PH27-7X4K2",
      teamName: "Example: Plymouth Devs",
      university: "Example: NSBM Green University",
      memberName: "Full name",
      memberEmail: "amaya@plymouth.ac.uk",
      whatsapp: "+94 77 418 2930",
    },
    bgAssetKey: "registration.bg",
    dossierAssetKey: "registration.dossier",
    accentTopRightAssetKey: "registration.accentTopRight",
    accentBottomLeftAssetKey: "registration.accentBottomLeft",
  },
  about: {
    headingPrefix: "What is",
    headingBrand: "PlymHack?",
    paragraphs: [
      "The University of Plymouth runs PlymHack 2027 on March 13, 2027 across its partner universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University. Undergraduates from any degree program at the University of Plymouth or a partner university can compete.",
      "Teams of 3 to 4 students have 24 hours to build and submit a working prototype on Devpost. Judges review every team's submitted code from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
    ],
    bookletLabel: "Delegate booklet",
    stats: [
      {
        value: "MAR 13",
        label: "Hackathon day",
        sublabel: "Judging March 13 to 20, 2027",
      },
      {
        value: "24H",
        label: "Build sprint",
        sublabel: "Teams of 3 to 4 students",
      },
      {
        value: "5",
        label: "Countries",
        sublabel: "UK, Sri Lanka, Egypt, Malaysia, and Pakistan",
        featured: true,
      },
    ],
    floatingArtifacts: {
      topLeft: "about.topLeft",
      topRight: "about.topRight",
      bottomCenter: "about.bottomCenter",
    },
    video: {
      caption: "PlymHack 2027 teaser video",
      placeholderTitle: "Video coming soon",
      placeholderSubtitle:
        "We will publish the official highlight video here before March 13, 2027.",
    },
  },
  criteria: {
    eyebrow: "Eligibility",
    heading: "Who can compete",
    subtitle:
      "Three core requirements apply to every team joining from the UK, Sri Lanka, Egypt, Malaysia, or Pakistan.",
    items: [
      {
        code: "01",
        title: "Form your team",
        description:
          "Undergraduates from any degree program at the University of Plymouth or a partner university in the UK, Sri Lanka, Egypt, Malaysia, or Pakistan can compete.",
        assetKey: "criteria.icon1",
        gridColor: "#89D95724",
      },
      {
        code: "02",
        title: "Build a working prototype",
        description:
          "We announce the theme at the opening ceremony. Your team has 24 hours to build a working prototype and submit the code on Devpost.",
        assetKey: "criteria.icon2",
        gridColor: "#229A482E",
      },
      {
        code: "03",
        title: "Free to enter",
        description:
          "Entry is free for every round. Register with your team leader email to receive a team code and access the submission portal.",
        assetKey: "criteria.icon3",
        gridColor: "#1B7A3B28",
      },
    ],
  },
  timeline: {
    heading: "Event timeline",
    subtitleLine1: "Five stages cover registration, workshops,",
    subtitleLine2: "the 24-hour sprint, and judging week.",
    skipLabel: "Skip timeline",
    mountainKey: "timeline.mountain",
    ruinsMidKey: "timeline.ruinsMid",
    ruinsEndKey: "timeline.ruinsEnd",
    milestones: [
      {
        caseNumber: "Stage 01",
        date: "Stage 01",
        title: "Registrations open",
        description:
          "Form a team of 3 to 4 undergraduates from a participating university and register to get your team code.",
        position: "above",
        leftVw: 90,
        bgAssetKey: "timeline.bg1",
        bgLeftVw: 69,
      },
      {
        caseNumber: "Stage 02",
        date: "Stage 02",
        title: "Proposal screening",
        description:
          "Submit your project proposal so organizers can confirm your team for the main hackathon.",
        position: "below",
        leftVw: 115,
        bgAssetKey: "timeline.bg2",
        bgLeftVw: 94,
      },
      {
        caseNumber: "Stage 03",
        date: "Stage 03",
        title: "Pre-hack workshops",
        description:
          "Join technical and presentation sessions led by university lecturers and industry mentors before sprint day.",
        position: "above",
        leftVw: 140,
        bgAssetKey: "timeline.bg3",
        bgLeftVw: 119,
      },
      {
        caseNumber: "Stage 04",
        date: "March 13, 2027",
        title: "24-hour build sprint",
        description:
          "Build a working prototype during the 24-hour sprint on March 13, 2027 and submit your code on Devpost.",
        position: "below",
        leftVw: 165,
        bgAssetKey: "timeline.bg4",
        bgLeftVw: 144,
      },
      {
        caseNumber: "Final stage",
        date: "March 13 to 20, 2027",
        title: "Code review and judging",
        description:
          "Judges review each team's submitted code from March 13 to March 20, 2027 and select the winning teams.",
        position: "center",
        leftVw: 230,
        bgAssetKey: "timeline.bg5",
        bgLeftVw: 179,
        isGrandFinal: true,
      },
    ],
  },
  rewards: {
    eyebrow: "Prizes and recognition",
    heading: "PlymHack 2027 awards",
    subtitle:
      "Top teams win cash prizes and mentorship. We will publish exact prize amounts in the delegate booklet.",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "TBA",
        sublabel: "Grand prize",
        assetKey: "rewards.gold",
        tier: "gold",
        colors: "#D49B38,#89D957,#9B6B1E,#F2D078",
        accentHex: "#D49B38",
        glowRgba: "rgba(212, 155, 56, 0.36)",
        borderRgba: "rgba(212, 155, 56, 0.38)",
      },
      {
        rank: "2nd",
        title: "First runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#89D957,#EEF2E8,#229A48,#B8D8B0",
        accentHex: "#B8D8B0",
        glowRgba: "rgba(137, 217, 87, 0.26)",
        borderRgba: "rgba(137, 217, 87, 0.24)",
      },
      {
        rank: "3rd",
        title: "Second runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#C68356,#89D957,#7A4E2F,#DDA177",
        accentHex: "#C68356",
        glowRgba: "rgba(198, 131, 86, 0.28)",
        borderRgba: "rgba(198, 131, 86, 0.26)",
      },
    ],
  },
  marquee: {
    topRow: ["24 hours", "5 countries", "March 13, 2027", "PlymHack 2027"],
    bottomRow: ["PlymHack 2027", "3 to 4 per team", "Free entry", "24 hours"],
  },
  memories: {
    eyebrow: "Archive",
    heading: "Past editions",
    subtitle:
      "Photos from previous PlymHack sprints at NSBM Green University and partner campuses.",
    ctaPrompt: "Have questions about joining PlymHack 2027?",
    ctaLabel: "Meet the organizers",
    ctaHref: "#oc",
  },
  oc: {
    eyebrow: "Organizing committee",
    heading: "Contact us",
    subtitle:
      "The Hackathon Hub NSBM 2026/27 committee organizes PlymHack 2027 at NSBM Green University. We will publish direct email and phone links here soon.",
    bgAssetKey: "oc.bg",
    cardBgAssetKeys: [
      "oc.card1",
      "oc.card2",
      "oc.card3",
      "oc.card4",
      "oc.card5",
      "oc.card6",
      "oc.card7",
      "oc.card8",
      "oc.card9",
    ],
  },
  partners: {
    heading: "Our partners",
    subtitle:
      "The University of Plymouth hosts PlymHack 2027 with its partner universities and event sponsors.",
    topRow: [
      {
        name: "University of Plymouth",
        href: "https://www.plymouth.ac.uk",
        src: SITE_LOGOS.plymouthDark,
        width: 866,
        height: 179,
        className: "h-10 sm:h-12 md:h-14 w-auto select-none",
      },
      {
        name: "NSBM Green University Town",
        href: "https://www.nsbm.ac.lk",
        src: SITE_LOGOS.nsbmDark,
        width: 448,
        height: 202,
        className:
          "h-14 sm:h-16 md:h-[74px] w-auto -translate-y-0.5 sm:-translate-y-1 select-none",
      },
    ],
    secondaryRow: [
      {
        name: "Delta University for Science and Technology",
        href: "https://new.deltauniv.edu.eg",
        src: SITE_LOGOS.deltaUniversity,
        width: 2777,
        height: 589,
        className: "h-11 sm:h-[54px] md:h-[60px] w-auto select-none",
      },
      {
        name: "Peninsula College",
        href: "https://peninsulacollege.edu.my",
        src: SITE_LOGOS.peninsulaCollege,
        width: 937,
        height: 193,
        className: "h-9 sm:h-11 md:h-[52px] w-auto select-none",
      },
      {
        name: "The University of Lahore",
        href: "https://uol.edu.pk",
        src: SITE_LOGOS.universityOfLahore,
        width: 190,
        height: 81,
        className: "h-11 sm:h-[54px] md:h-[62px] w-auto select-none",
      },
    ],
    slots: [
      { key: "partners.slot1", name: "Partner 1" },
      { key: "partners.slot2", name: "Partner 2" },
      { key: "partners.slot3", name: "Partner 3" },
      { key: "partners.slot4", name: "Partner 4" },
      { key: "partners.slot5", name: "Partner 5" },
      { key: "partners.slot6", name: "Partner 6" },
    ],
  },
  faq: {
    eyebrow: "Answers",
    heading: "Frequently asked questions",
    characterAssetKey: "faq.character",
    items: [
      {
        question: "Who can participate in PlymHack 2027?",
        answer:
          "Undergraduates from any degree program at the University of Plymouth or a partner university in the UK, Sri Lanka, Egypt, Malaysia, or Pakistan can join, including NSBM Green University. All skill levels are welcome, and you do not need prior hackathon experience. Mentors and pre-hack workshops support teams before and during the event.",
        curveY: 225,
      },
      {
        question: "How many members can be on a team?",
        answer:
          "Each team must have 3 to 4 members. You can mix skill levels and degree programs within a team. Verify your team leader email in the registration form above to receive your team code and submit on Devpost.",
        curveY: 20,
      },
      {
        question: "Is entry free, and do you provide food and rest spaces?",
        answer:
          "Entry is free for every round. We provide breakfast, lunch, dinner, refreshments, and event materials at no cost. Quiet spaces are open for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the hackathon?",
        answer:
          "Bring a laptop, charger, student ID, and a valid photo ID. We also recommend headphones, comfortable clothes, a water bottle, and personal items for a 24-hour stay. We provide meals, and you can bring extra snacks if you want.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "We announce the theme at the opening ceremony so every team starts at the same time. Past themes covered sustainability, accessibility, and social impact. You do not need anything built in advance. Your team builds a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on March 13, 2027.",
        curveY: -250,
      },
      {
        question: "How do judges score projects?",
        answer:
          "Judges score each project on how well it fits the theme, code quality, user experience, and presentation clarity. They review all submitted repositories from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
        curveY: -340,
      },
      {
        question: "How do teams across countries compete together?",
        answer:
          "Teams in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan compete on a coordinated schedule under one judging panel. We post official schedules and updates on this site and on @hackathonhub.nsbm on Instagram.",
        curveY: -430,
      },
    ],
  },
  askAi: {
    heading: "Ask Enigma AI",
    subtitle:
      "Ask questions about PlymHack 2027. Answers come from the official delegate booklet.",
    headerTitle: "Enigma AI",
    assistantStatusLabel: "Booklet assistant",
    placeholder: "Ask a question about PlymHack 2027",
    greetingPrefix: "Welcome to ",
    greetingBrand: "PlymHack 2027",
    greetingSuffix:
      ". The University of Plymouth runs this 24-hour hackathon on March 13, 2027 across its partner universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University. Pick a topic below or type a question.",
    prompts: [
      {
        label: "Registration",
        question: "How do I register for PlymHack 2027?",
      },
      {
        label: "Eligibility",
        question: "Who is eligible to participate in PlymHack 2027?",
      },
      {
        label: "Timeline",
        question: "What are the dates and stages of PlymHack 2027?",
      },
      {
        label: "Rules",
        question: "What are the rules for PlymHack 2027?",
      },
      {
        label: "About PlymHack",
        question: "What is PlymHack 2027?",
      },
      {
        label: "Prizes",
        question: "What are the awards for PlymHack 2027?",
      },
      {
        label: "Contact",
        question: "How can I contact the organizers?",
      },
    ],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "PlymHack 2027 is a 24-hour hackathon for undergraduates at the University of Plymouth and its partner universities.",
    rightDescription:
      "The University of Plymouth organizes PlymHack 2027 across its partner universities. Hackathon Hub NSBM hosts the Sri Lanka site at NSBM Green University.",
    copyright: "© 2027 PlymHack, Hackathon Hub NSBM.",
    showHackathonHubWordmark: true,
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    socials: [
      {
        name: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/hackathonhub.nsbm/",
      },
      {
        name: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/hackathon-hub-nsbm/",
      },
      {
        name: "facebook",
        label: "Facebook",
        href: "https://web.facebook.com/people/Hackathon-Hub/61556983036529/",
      },
      {
        name: "github",
        label: "GitHub",
        href: "https://github.com/hackathon-hub-nsbm/",
      },
    ],
  },
};
