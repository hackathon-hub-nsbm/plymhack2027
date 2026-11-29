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
  footer: string;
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
  number: string;
  category: string;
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
  answer: string;
}

export const siteConfig = {
  meta: {
    title: "PlymHack 2027 | NSBM's Premier Inter-University Hackathon",
    description:
      "Organized by Hackathon Hub NSBM in affiliation with NSBM Green University Town and the University of Plymouth. Solve the riddle, build under pressure, and ship real impact.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "Hackathon Hub NSBM",
      "NSBM Green University",
      "University of Plymouth",
      "Sri Lanka hackathon",
      "student developers",
    ],
    siteName: "PlymHack 2027",
  },
  logos: {
    plymhack: "/logos/plymhack-lattice.svg",
    favicon: "/logos/plymhack-favicon.svg",
    nsbm: "/logos/nsbm-logo.svg",
    plymouth: "/logos/plymouth-logo.svg",
    hackathonHub: "/logos/hackathon-hub-logo.svg",
  },
  logoAlt: "PlymHack 2027 Logo",
  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Timeline", href: "#timeline", id: "timeline" },
    { label: "Rewards", href: "#rewards", id: "rewards" },
    { label: "Memories", href: "#memories", id: "memories" },
    { label: "FAQ", href: "#faq", id: "faq" },
  ] satisfies NavItem[],
  contactCta: {
    label: "Contact",
    href: "#oc",
  },
  hero: {
    caseLabel: "CASE FILE // PLYMHACK 2027",
    line1: "NSBM's Premier",
    line2: "Inter-University",
    line3: "Hackathon.",
    subtitle:
      "Every great breakthrough starts with a harder question. Decode real-world problems and build solutions that hold up under pressure.",
    ctaLabel: "Enter The Arena",
    ctaHref: "#about",
    scrollLabel: "Scroll to investigate",
    bgAssetKey: "hero.bg",
    frontAssetKey: "hero.front",
  },
  about: {
    eyebrow: "DOSSIER 01 // OVERVIEW",
    headingPrefix: "What is",
    headingBrand: "PlymHack?",
    paragraphs: [
      "PlymHack 2027 is an inter-university software engineering and innovation hackathon organized by Hackathon Hub NSBM at NSBM Green University Town, in affiliation with the University of Plymouth.",
      "Undergraduates team up to crack high-stakes problem statements, architect working prototypes, and pitch before industry engineers and academic mentors. From initial blueprint to final demo, teams test their logic, speed, and craftsmanship against the clock.",
    ],
    bookletLabel: "Delegate Booklet",
    stats: [
      {
        value: "2027",
        label: "Edition",
        sublabel: "NEXT CHAPTER AT NSBM",
      },
      {
        value: "24H",
        label: "Build Sprint",
        sublabel: "CODE · COMPETE · CONQUER",
      },
      {
        value: "100+",
        label: "Builders",
        sublabel: "UNDERGRADUATES NATIONWIDE",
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
    eyebrow: "DOSSIER 02 // ELIGIBILITY",
    heading: "Who Can Compete",
    items: [
      {
        code: "01",
        title: "Form Your Squad",
        description:
          "Compete in undergraduate teams from recognized universities and higher education institutes across Sri Lanka. Bring engineers, designers, and problem solvers together.",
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
          "Participation is free across every round. Register your squad, submit your initial concept, and let your build speak on demo day.",
        assetKey: "criteria.icon3",
        gridColor: "#C81E2425",
      },
    ] satisfies CriteriaItem[],
  },
  timeline: {
    eyebrow: "DOSSIER 03 // SEQUENCE",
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
          "Assemble your team and lock in your spot for PlymHack 2027 at NSBM Green University Town.",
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
        date: "Stage 04",
        title: "Build Sprint",
        description:
          "Ship your working prototype against the clock with live mentor reviews and technical checkpoints.",
        position: "below",
        leftVw: 165,
        bgAssetKey: "timeline.bg4",
        bgLeftVw: 144,
      },
      {
        caseNumber: "FINAL PHASE",
        date: "Grand Finale",
        title: "Final Showcase",
        description:
          "Present your finished build on the main stage before judges, industry partners, and university leadership.",
        position: "center",
        leftVw: 230,
        bgAssetKey: "timeline.bg5",
        bgLeftVw: 179,
        isGrandFinal: true,
      },
    ] satisfies TimelineMilestone[],
  },
  rewards: {
    eyebrow: "DOSSIER 04 // BOUNTY",
    heading: "PLYMHACK 2027 AWARDS",
    subtitle:
      "Recognizing the sharpest teams with cash awards, mentorship, and national industry visibility.",
    perks:
      "Industry mentorship · Technical code reviews · Swag & certificates · Recruiting visibility · Community spotlight",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "TBA",
        sublabel: "GRAND PRIZE POOL",
        footer: "GRAND FINALE · PLYMHACK 2027",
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
        footer: "GRAND FINALE · PLYMHACK 2027",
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
        footer: "GRAND FINALE · PLYMHACK 2027",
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
    topRow: ["INNOVATION", "HACKATHON", "PLYMHACK 2027", "NSBM", "PLYMOUTH"],
    bottomRow: ["BUILD", "LAUNCH", "CODE", "COMPETE", "SHIP", "DECODE"],
  },
  memories: {
    eyebrow: "DOSSIER 05 // EVIDENCE",
    heading: "Moments of Innovation",
    subtitle:
      "Highlights, late-night builds, and unforgettable scenes from PlymHack at NSBM Green University Town.",
    ctaPrompt: "Think your squad can crack PlymHack 2027?",
    ctaLabel: "Meet The Crew",
    ctaHref: "#oc",
  },
  oc: {
    eyebrow: "DOSSIER 06 // COMMITTEE",
    heading: "Contact Us",
    subtitle:
      "Meet the Hackathon Hub NSBM 2026/27 executive committee behind PlymHack 2027. Direct contact channels will open soon.",
  },
  partners: {
    eyebrow: "AFFILIATED & BACKED BY",
    heading: "Our Partners",
    subtitle:
      "Presented in affiliation with NSBM Green University Town and the University of Plymouth, alongside our upcoming industry partners.",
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
    eyebrow: "DOSSIER 07 // INTERROGATION",
    heading: "Frequently Asked Questions",
    characterAssetKey: "faq.character",
    items: [
      {
        number: "01",
        category: "ELIGIBILITY",
        question: "Who can register for PlymHack 2027?",
        answer:
          "PlymHack 2027 is open to currently enrolled undergraduate students from recognized universities and higher education institutions in Sri Lanka.",
        curveY: 225,
      },
      {
        number: "02",
        category: "TEAMS",
        question: "How many members can be on a team?",
        answer:
          "Students form undergraduate teams according to the official PlymHack 2027 registration guidelines. Full team size rules and track allocations will be published when registrations open.",
        curveY: 20,
      },
      {
        number: "03",
        category: "FEES",
        question: "Is there a registration fee?",
        answer:
          "No. Participation in PlymHack 2027 is completely free across all stages of the event.",
        curveY: -70,
      },
      {
        number: "04",
        category: "PROTOTYPE",
        question: "Do we need a finished product before the hackathon?",
        answer:
          "No. Teams submit an initial idea proposal for screening and build their working prototype during the official hackathon sprint before demoing to the judges.",
        curveY: -160,
      },
      {
        number: "05",
        category: "TRACKS",
        question: "What kinds of solutions can we build?",
        answer:
          "Any software, AI, web, mobile, or systems solution that answers the released PlymHack 2027 challenge brief with real technical execution and user impact.",
        curveY: -250,
      },
      {
        number: "06",
        category: "FACULTIES",
        question: "Can students from non-computing faculties join?",
        answer:
          "Yes. Interdisciplinary squads combining software engineers, UI designers, and domain thinkers from business, science, or engineering are strongly encouraged.",
        curveY: -340,
      },
      {
        number: "07",
        category: "RULES",
        question: "Where do official announcements and rules get published?",
        answer:
          "All official timelines, rulebooks, and updates are published on this site and via @hackathonhub.nsbm on Instagram.",
        curveY: -430,
      },
    ] satisfies FaqItem[],
  },
  askAi: {
    eyebrow: "DOSSIER 08 // TERMINAL",
    heading: "Ask Enigma AI",
    subtitle:
      "Query the PlymHack 2027 briefing assistant for quick details on eligibility, stages, and the organizing team.",
    headerTitle: "Enigma Terminal",
    placeholder: "Enter a question about PlymHack 2027...",
    disclaimer:
      "AUTOMATED BRIEFING ASSISTANT. FOR OFFICIAL CONFIRMATIONS, CONTACT HACKATHON HUB NSBM.",
    greetingPrefix: "Question everything. Welcome to ",
    greetingBrand: "PlymHack 2027",
    greetingSuffix:
      ", organized by Hackathon Hub NSBM in affiliation with NSBM Green University Town and the University of Plymouth. Pick a dossier topic below or type your question.",
    prompts: [
      {
        label: "Registration",
        question: "How do I register for PlymHack 2027?",
        answer:
          "Registration for PlymHack 2027 is free for university undergraduates. Watch this page and @hackathonhub.nsbm on Instagram for the opening date and team registration link.",
      },
      {
        label: "Eligibility",
        question: "Who is eligible to participate in PlymHack 2027?",
        answer:
          "Undergraduate students from recognized universities and higher education institutions in Sri Lanka are eligible to compete, including interdisciplinary teams across faculties.",
      },
      {
        label: "Timeline",
        question: "What are the stages of PlymHack 2027?",
        answer:
          "PlymHack 2027 runs across five phases: Registrations Open, Proposal & Screening, Pre-Hack Workshops, the live Build Sprint, and the Grand Finale Showcase.",
      },
      {
        label: "Rules & Guidelines",
        question: "What are the rules for PlymHack 2027?",
        answer:
          "Participation is free, solutions must be built during the competition window against the released brief, and teams demo working prototypes to judges at the finale.",
      },
      {
        label: "About PlymHack",
        question: "What is PlymHack 2027?",
        answer:
          "PlymHack 2027 is an inter-university hackathon organized by Hackathon Hub NSBM at NSBM Green University Town in affiliation with the University of Plymouth.",
      },
      {
        label: "Prizes",
        question: "What are the awards for PlymHack 2027?",
        answer:
          "Cash prizes for Champions, First Runners-Up, and Second Runners-Up will be announced ahead of registrations, alongside industry mentorship, code reviews, swag, and certificates.",
      },
      {
        label: "Contact",
        question: "Who is on the organizing committee?",
        answer:
          "The 2026/27 Hackathon Hub NSBM executive committee is led by President Seniru Samaranayake and Vice President Akash De Silva. Browse the Contact Us carousel above to view all nine leads.",
      },
    ] satisfies AiPromptItem[],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "NSBM's flagship inter-university hackathon where undergraduate squads decode tough problems and ship real builds.",
    rightDescription:
      "Organized by Hackathon Hub NSBM at NSBM Green University Town in affiliation with the University of Plymouth.",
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
