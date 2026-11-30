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

export interface SocialItem {
  name: "instagram" | "linkedin" | "facebook" | "github";
  label: string;
  href: string;
}

export interface AiPromptItem {
  label: string;
  question: string;
}

export const siteConfig = {
  meta: {
    title: "PlymHack 2027 | International Inter-University Hackathon",
    description:
      "PlymHack 2027 is an international 24-hour hackathon organized by the University of Plymouth (UK) on March 13, 2027 across its affiliated universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University.",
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
  logos: {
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
  },
  logoAlt: "PlymHack 2027 Logo",
  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Timeline", href: "#timeline", id: "timeline" },
    { label: "Rewards", href: "#rewards", id: "rewards" },
    { label: "Memories", href: "#memories", id: "memories" },
    { label: "FAQ", href: "#faq", id: "faq" },
    { label: "Contact", href: "#oc", id: "oc" },
  ] satisfies NavItem[],
  registerCta: {
    id: "register",
    label: "Register",
    portalLabel: "Team Portal",
    href: "#register",
  },
  hero: {
    line1: "International",
    line2: "Inter-University",
    line3: "Hackathon.",
    organizersLabel: "ORGANIZED BY",
    subtitle:
      "Every great breakthrough starts with a harder question. Decode real-world problems and build solutions that hold up under pressure.",
    ctaLabel: "Enter The Arena",
    ctaHref: "#register",
    portalCtaLabel: "Open Team Portal",
    scrollLabel: "Scroll to investigate",
    bgAssetKey: "hero.bg",
    frontAssetKey: "hero.front",
  },
  registration: {
    heading: "Register Your Team",
    subtitle: "Teams of 3 to 4 members.",
    portalEyebrow: "Access Granted",
    portalHeading: "Team Portal",
    portalSubtitle:
      "Use your Team Code on Devpost or update team details below.",
    devpostUrl: "https://plymhack-2027.devpost.com/",
    bgAssetKey: "registration.bg",
    dossierAssetKey: "registration.dossier",
    accentTopRightAssetKey: "registration.accentTopRight",
    accentBottomLeftAssetKey: "registration.accentBottomLeft",
  },
  about: {
    headingPrefix: "What is",
    headingBrand: "PlymHack?",
    paragraphs: [
      "PlymHack 2027 is an international 24-hour hackathon organized by the University of Plymouth (UK) on March 13, 2027 across its affiliated universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University. Undergraduates from any degree program at the University of Plymouth or an affiliated university collaborate to build working prototypes, followed by a judging week from March 13 to March 20, 2027 during which judges review submitted code and deliver the final judgment.",
      "From initial blueprint to final submission, interdisciplinary teams tackle real-world briefs against the clock, testing their logic, creativity, and craftsmanship across a global student community.",
    ],
    bookletLabel: "Delegate Booklet",
    stats: [
      {
        value: "MAR 13",
        label: "Hackathon Day",
        sublabel: "JUDGING MAR 13 TO 20, 2027",
      },
      {
        value: "24H",
        label: "Build Sprint",
        sublabel: "CODE · COMPETE · CONQUER",
      },
      {
        value: "5",
        label: "Countries",
        sublabel: "UK · SRI LANKA · EGYPT · MALAYSIA · PAKISTAN",
        featured: true,
      },
    ] satisfies StatItem[],
    floatingArtifacts: {
      topLeft: "about.topLeft",
      topRight: "about.topRight",
      bottomCenter: "about.bottomCenter",
    },
    video: {
      caption: "PlymHack 2027 Official Recap & Teaser Reel",
      placeholderTitle: "TRANSMISSION PENDING",
      placeholderSubtitle:
        "Official highlight reel will go live here ahead of PlymHack 2027.",
    },
  },
  criteria: {
    heading: "Who Can Compete",
    items: [
      {
        code: "01",
        title: "Form Your Team",
        description:
          "Open to students from any degree program at the University of Plymouth or an affiliated university across the UK, Sri Lanka, Egypt, Malaysia, and Pakistan.",
        assetKey: "criteria.icon1",
        gridColor: "#8FE35225",
      },
      {
        code: "02",
        title: "Crack The Brief",
        description:
          "Decode the challenge track and deliver a working, testable product that addresses a real problem with originality, clean execution, and practical value.",
        assetKey: "criteria.icon2",
        gridColor: "#229A4830",
      },
      {
        code: "03",
        title: "Zero Entry Fee",
        description:
          "Participation is free across every round. Register your team, submit your initial concept, and let your build speak on demo day.",
        assetKey: "criteria.icon3",
        gridColor: "#C81E2425",
      },
    ] satisfies CriteriaItem[],
  },
  timeline: {
    heading: "Your Journey",
    subtitleLine1: "Every puzzle unfolds in stages.",
    subtitleLine2: "Follow the trail to the finale.",
    skipLabel: "Skip Timeline",
    mountainKey: "timeline.mountain",
    ruinsMidKey: "timeline.ruinsMid",
    ruinsEndKey: "timeline.ruinsEnd",
    milestones: [
      {
        caseNumber: "PHASE 01",
        date: "Stage 01",
        title: "Registrations Open",
        description:
          "Assemble your team and lock in your spot for PlymHack 2027 across the University of Plymouth partner network.",
        position: "above",
        leftVw: 90,
        bgAssetKey: "timeline.bg1",
        bgLeftVw: 69,
      },
      {
        caseNumber: "PHASE 02",
        date: "Stage 02",
        title: "Proposal & Screening",
        description:
          "Submit your architecture brief and concept pitch to advance into the main hackathon roster.",
        position: "below",
        leftVw: 115,
        bgAssetKey: "timeline.bg2",
        bgLeftVw: 94,
      },
      {
        caseNumber: "PHASE 03",
        date: "Stage 03",
        title: "Pre-Hack Workshops",
        description:
          "Sharpen system design, UI craft, and pitching fundamentals with mentors from industry and academia.",
        position: "above",
        leftVw: 140,
        bgAssetKey: "timeline.bg3",
        bgLeftVw: 119,
      },
      {
        caseNumber: "PHASE 04",
        date: "March 13, 2027",
        title: "Build Sprint",
        description:
          "Compete in the 24-hour international hackathon sprint and submit your working prototype and codebase.",
        position: "below",
        leftVw: 165,
        bgAssetKey: "timeline.bg4",
        bgLeftVw: 144,
      },
      {
        caseNumber: "FINAL PHASE",
        date: "March 13 to 20, 2027",
        title: "Code Review & Judgment",
        description:
          "Judges review the code produced by participating teams across the judging week and deliver the final judgment.",
        position: "center",
        leftVw: 230,
        bgAssetKey: "timeline.bg5",
        bgLeftVw: 179,
        isGrandFinal: true,
      },
    ] satisfies TimelineMilestone[],
  },
  rewards: {
    heading: "PLYMHACK 2027 AWARDS",
    subtitle:
      "Recognizing the sharpest teams with cash awards, mentorship, and international industry visibility.",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "TBA",
        sublabel: "GRAND PRIZE POOL",
        assetKey: "rewards.gold",
        tier: "gold",
        colors: "#D49B38,#8FE352,#9B6B1E,#F2D078",
        accentHex: "#D49B38",
        glowRgba: "rgba(212, 155, 56, 0.42)",
        borderRgba: "rgba(212, 155, 56, 0.34)",
      },
      {
        rank: "2nd",
        title: "First Runners-Up",
        prize: "TBA",
        sublabel: "CASH AWARD & PERKS",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#8FE352,#EEF2E8,#229A48,#B8D8B0",
        accentHex: "#B8D8B0",
        glowRgba: "rgba(143, 227, 82, 0.30)",
        borderRgba: "rgba(143, 227, 82, 0.24)",
      },
      {
        rank: "3rd",
        title: "Second Runners-Up",
        prize: "TBA",
        sublabel: "CASH AWARD & PERKS",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#C81E24,#D49B38,#8E1A1E,#E07A5F",
        accentHex: "#D97A54",
        glowRgba: "rgba(200, 30, 36, 0.32)",
        borderRgba: "rgba(200, 30, 36, 0.26)",
      },
    ] satisfies AwardItem[],
  },
  marquee: {
    topRow: ["24 HOURS", "TEAMS", "IDEAS", "BUILD SOMETHING UNFORGETTABLE"],
    bottomRow: ["BUILD SOMETHING UNFORGETTABLE", "24 HOURS", "TEAMS", "IDEAS"],
  },
  memories: {
    heading: "Moments of Innovation",
    subtitle:
      "Highlights, late-night builds, and unforgettable scenes from PlymHack at NSBM Green University Town.",
    ctaPrompt: "Think your team can crack PlymHack 2027?",
    ctaLabel: "Meet The Crew",
    ctaHref: "#oc",
  },
  oc: {
    heading: "Contact Us",
    subtitle:
      "Meet the Hackathon Hub NSBM 2026/27 executive committee behind PlymHack 2027. Direct contact channels will open soon.",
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
    ] as readonly string[],
  },
  partners: {
    heading: "Our Partners",
    subtitle:
      "Organized by the University of Plymouth alongside our affiliated partner universities and upcoming industry partners.",
    slots: [
      { key: "partners.slot1", name: "Partner 1" },
      { key: "partners.slot2", name: "Partner 2" },
      { key: "partners.slot3", name: "Partner 3" },
      { key: "partners.slot4", name: "Partner 4" },
      { key: "partners.slot5", name: "Partner 5" },
      { key: "partners.slot6", name: "Partner 6" },
    ] as readonly PartnerSlot[],
  },
  faq: {
    heading: "Frequently Asked Questions",
    characterAssetKey: "faq.character",
    items: [
      {
        question: "Who can participate in PlymHack 2027?",
        answer:
          "Students from any degree program or faculty at the University of Plymouth or an affiliated partner university across the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University, can join. We welcome all skill levels, and you do not need previous hackathon experience. Mentors and workshops support teams throughout the event.",
        curveY: 225,
      },
      {
        question: "How many members can be on a team?",
        answer:
          "Each team has 3 to 4 members. We welcome teams with mixed experience levels and degree backgrounds. Verify your team leader email in the registration section to get your Team Code and access the Devpost submission portal.",
        curveY: 20,
      },
      {
        question: "Is it free, and are food and rest spaces provided?",
        answer:
          "Participation is free across all stages of PlymHack 2027. We provide breakfast, lunch, dinner, refreshments, and event materials at no cost. Designated quiet spaces are available for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the hackathon?",
        answer:
          "Bring a laptop, charger, student ID, and a valid form of identification. We also recommend headphones, comfortable clothing, a water bottle, and personal items for a 24-hour stay. We provide meals, though you can bring snacks if you prefer.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "We reveal the theme at the opening ceremony so every team starts on equal footing. Past themes have included sustainability, accessibility, and social impact. You do not need a finished product beforehand. Teams build a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on March 13, 2027.",
        curveY: -250,
      },
      {
        question: "How are projects judged?",
        answer:
          "Judges evaluate projects on creativity, technical implementation, design, and presentation. They look at how well your solution addresses the theme, code quality, user experience, and how clearly you communicate your idea. Judges review submitted code from March 13 to March 20, 2027 and deliver the final judgment.",
        curveY: -340,
      },
      {
        question: "How does the international aspect work?",
        answer:
          "Teams in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan compete simultaneously across time zones with coordinated schedules and shared judging. We publish official timelines, rulebooks, and updates on this site and on @hackathonhub.nsbm on Instagram.",
        curveY: -430,
      },
    ] satisfies FaqItem[],
  },
  askAi: {
    heading: "Ask Enigma AI",
    subtitle:
      "Query the PlymHack 2027 briefing assistant for details sourced from the official Delegate Booklet.",
    headerTitle: "Enigma Terminal",
    placeholder: "Enter a question about PlymHack 2027...",
    greetingPrefix: "Question everything. Welcome to ",
    greetingBrand: "PlymHack 2027",
    greetingSuffix:
      ", the international 24-hour hackathon organized by the University of Plymouth on March 13, 2027 across its affiliated universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan, including NSBM Green University. Pick a topic below or type your question.",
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
        label: "Rules & Guidelines",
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
    ] satisfies AiPromptItem[],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "An international 24-hour hackathon where students from University of Plymouth partner universities decode tough problems and ship working builds.",
    rightDescription:
      "Organized by the University of Plymouth across its global partner network, hosted locally at NSBM Green University by Hackathon Hub NSBM.",
    copyright: "© 2027 PlymHack · Hackathon Hub NSBM.",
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
    ] satisfies SocialItem[],
  },
} as const;
