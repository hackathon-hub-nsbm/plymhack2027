import { SITE_LOGOS, type SiteConfig } from "@/data/site";

export const pkSiteConfig: SiteConfig = {
  country: "pk",
  countryName: "Pakistan",
  basePath: "/pk",
  themeMode: "university",
  showContact: false,
  meta: {
    title: "PlymHack 2027 Pakistan | The University of Lahore",
    description:
      "The University of Plymouth and The University of Lahore run PlymHack 2027 on March 13, 2027 for undergraduates in Lahore, Pakistan alongside partner campuses in four other countries.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "The University of Lahore",
      "UOL Lahore",
      "University of Plymouth",
      "Pakistan hackathon",
      "student developers",
    ],
    siteName: "PlymHack 2027 Pakistan",
  },
  logos: SITE_LOGOS,
  logoAlt: "PlymHack 2027 Pakistan logo",
  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Timeline", href: "#timeline", id: "timeline" },
    { label: "Rewards", href: "#rewards", id: "rewards" },
    { label: "Memories", href: "#memories", id: "memories" },
    { label: "FAQ", href: "#faq", id: "faq" },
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
          "h-[34px] sm:h-[46px] md:h-[52px] lg:h-[58px] xl:h-[70px] w-auto select-none",
      },
      {
        name: "The University of Lahore",
        href: "https://uol.edu.pk",
        src: SITE_LOGOS.universityOfLahore,
        width: 190,
        height: 81,
        className:
          "h-[44px] sm:h-[58px] md:h-[66px] lg:h-[74px] xl:h-[86px] w-auto select-none",
      },
    ],
    subtitle:
      "Teams of 3 to 4 undergraduates at The University of Lahore build a working prototype in 24 hours on March 13, 2027.",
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
      "Register a team of 3 to 4 undergraduates in Pakistan to receive your team code for Devpost.",
    portalEyebrow: "Signed in",
    portalHeading: "Team portal",
    portalSubtitle:
      "Use your team code on Devpost or update your team details below.",
    devpostUrl: "https://plymhack-2027.devpost.com/",
    defaultUniversity: "The University of Lahore",
    placeholders: {
      leaderEmail: "ayesha.khan@student.uol.edu.pk",
      teamCode: "PH27-7X4K2",
      teamName: "Example: Lahore Builders",
      university: "Example: The University of Lahore",
      memberName: "Full name",
      memberEmail: "bilal.ahmed@student.uol.edu.pk",
      whatsapp: "+92 300 1234567",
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
      "The University of Plymouth runs PlymHack 2027 on March 13, 2027 with The University of Lahore in Pakistan and partner universities in the UK, Sri Lanka, Egypt, and Malaysia. Undergraduates from any degree program at The University of Lahore, the University of Plymouth, or a partner campus can compete.",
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
        sublabel: "Pakistan, UK, Sri Lanka, Egypt, and Malaysia",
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
      "Three requirements apply to every team joining from Pakistan, the UK, Sri Lanka, Egypt, or Malaysia.",
    items: [
      {
        code: "01",
        title: "Form your team",
        description:
          "Undergraduates from any degree program at The University of Lahore, the University of Plymouth, or a partner university can compete in teams of 3 to 4.",
        assetKey: "criteria.icon1",
        gridColor: "transparent",
      },
      {
        code: "02",
        title: "Build a working prototype",
        description:
          "Organizers announce the theme at the opening ceremony. Your team has 24 hours to build a working prototype and submit the repository on Devpost.",
        assetKey: "criteria.icon2",
        gridColor: "transparent",
      },
      {
        code: "03",
        title: "Free to enter",
        description:
          "Entry is free for every stage. Register with your team leader university email to receive a team code and access the submission portal.",
        assetKey: "criteria.icon3",
        gridColor: "transparent",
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
          "Submit your project proposal so organizers can confirm your team for the Lahore sprint.",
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
      "Top teams win cash prizes and mentorship. Organizers will publish exact prize amounts in the delegate booklet.",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "TBA",
        sublabel: "Grand prize",
        assetKey: "rewards.gold",
        tier: "gold",
        colors: "#C89B3C,#9A6B16,#FAF8F2,#053B22",
        accentHex: "#9A6B16",
        glowRgba: "rgba(154, 107, 22, 0.14)",
        borderRgba: "rgba(200, 155, 60, 0.45)",
      },
      {
        rank: "2nd",
        title: "First runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#435B50,#006838,#F4F7F5,#0E1F16",
        accentHex: "#435B50",
        glowRgba: "rgba(67, 91, 80, 0.12)",
        borderRgba: "rgba(67, 91, 80, 0.28)",
      },
      {
        rank: "3rd",
        title: "Second runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#8A4F26,#C0865A,#FAF7F4,#0E1F16",
        accentHex: "#8A4F26",
        glowRgba: "rgba(138, 79, 38, 0.12)",
        borderRgba: "rgba(138, 79, 38, 0.28)",
      },
    ],
  },
  marquee: {
    topRow: ["24 hours", "Lahore campus", "March 13, 2027", "PlymHack 2027"],
    bottomRow: [
      "PlymHack 2027",
      "3 to 4 per team",
      "Free entry",
      "5 countries",
    ],
  },
  memories: {
    eyebrow: "Archive",
    heading: "Past editions",
    subtitle:
      "Photos from previous PlymHack sprints across University of Plymouth partner campuses.",
    ctaPrompt: "Have questions about joining PlymHack 2027 in Lahore?",
    ctaLabel: "Read the FAQ",
    ctaHref: "#faq",
  },
  oc: {
    eyebrow: "Organizing committee",
    heading: "Contact us",
    subtitle:
      "Local campus announcements for Pakistan are published on this site and through The University of Lahore.",
    bgAssetKey: "oc.bg",
    cardBgAssetKeys: [],
  },
  partners: {
    heading: "Our partners",
    subtitle:
      "The University of Plymouth hosts PlymHack 2027 in Pakistan with The University of Lahore and partner campuses worldwide.",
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
        name: "The University of Lahore",
        href: "https://uol.edu.pk",
        src: SITE_LOGOS.universityOfLahore,
        width: 190,
        height: 81,
        className: "h-12 sm:h-14 md:h-[68px] w-auto select-none",
      },
    ],
    secondaryRow: [
      {
        name: "NSBM Green University Town",
        href: "https://www.nsbm.ac.lk",
        src: SITE_LOGOS.nsbmDark,
        width: 448,
        height: 202,
        className:
          "h-12 sm:h-14 md:h-[64px] w-auto -translate-y-0.5 select-none",
      },
      {
        name: "Delta University for Science and Technology",
        href: "https://new.deltauniv.edu.eg",
        src: SITE_LOGOS.deltaUniversity,
        width: 2777,
        height: 589,
        className: "h-11 sm:h-[52px] md:h-[58px] w-auto select-none",
      },
      {
        name: "Peninsula College",
        href: "https://peninsulacollege.edu.my",
        src: SITE_LOGOS.peninsulaCollege,
        width: 937,
        height: 193,
        className: "h-9 sm:h-11 md:h-[50px] w-auto select-none",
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
    campusCard: {
      heading: "Pakistan host campus",
      institution: "The University of Lahore",
      location: "1-Km Defence Road, Off Raiwind Road, Lahore",
      facts: [
        { label: "Sprint date", value: "March 13, 2027" },
        { label: "Code review", value: "March 13 to 20, 2027" },
        { label: "Team size", value: "3 to 4 undergraduates" },
        { label: "Entry fee", value: "Free for all rounds" },
        { label: "Submissions", value: "Devpost portal" },
      ],
      websiteLabel: "Visit uol.edu.pk",
      websiteHref: "https://uol.edu.pk",
      ctaLabel: "Ask PlymHack AI",
      ctaHref: "#ask-ai",
    },
    items: [
      {
        question: "Who can participate in PlymHack 2027 in Pakistan?",
        answer:
          "Undergraduates from any degree program at The University of Lahore, the University of Plymouth, or a participating partner university can join. All skill levels are welcome, and you do not need prior hackathon experience. Mentors and pre-hack workshops support teams before and during sprint day.",
        curveY: 225,
      },
      {
        question: "How many members can be on a team?",
        answer:
          "Each team must have 3 to 4 members. You can mix skill levels and degree programs within a team. Verify your team leader email in the registration form above to receive your team code and submit on Devpost.",
        curveY: 20,
      },
      {
        question: "Is entry free, and are meals and rest areas provided?",
        answer:
          "Entry is free for every round. Meals, refreshments, and event materials are provided at no cost, and quiet spaces are open for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the Lahore campus sprint?",
        answer:
          "Bring a laptop, charger, university student ID, and a valid photo ID. We also recommend headphones, comfortable clothes, a water bottle, and personal items for a 24-hour stay.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "Organizers announce the theme at the opening ceremony so every campus starts at the same time. Past themes covered sustainability, accessibility, and social impact. Your team builds a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on March 13, 2027.",
        curveY: -250,
      },
      {
        question: "How do judges score projects?",
        answer:
          "Judges score each project on theme fit, code quality, user experience, and presentation clarity. They review all submitted Devpost repositories from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
        curveY: -340,
      },
      {
        question: "How do teams across countries compete together?",
        answer:
          "Teams in Pakistan, the UK, Sri Lanka, Egypt, and Malaysia compete on a coordinated schedule under one judging panel. Official schedules and Pakistan campus updates are published on this site and through The University of Lahore.",
        curveY: -430,
      },
    ],
  },
  askAi: {
    heading: "Ask PlymHack AI",
    subtitle:
      "Ask questions about PlymHack 2027 in Pakistan. Answers come from the official delegate booklet.",
    headerTitle: "PlymHack AI",
    assistantStatusLabel: "Booklet assistant",
    placeholder: "Ask a question about PlymHack 2027",
    greetingPrefix: "Welcome to ",
    greetingBrand: "PlymHack 2027",
    greetingSuffix:
      ". The University of Plymouth and The University of Lahore run this 24-hour hackathon on March 13, 2027 in Lahore alongside partner campuses in four other countries. Pick a topic below or type a question.",
    prompts: [
      {
        label: "Registration",
        question: "How do I register for PlymHack 2027 in Pakistan?",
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
        label: "Submission",
        question: "How do teams submit their prototype on Devpost?",
      },
    ],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "PlymHack 2027 is a 24-hour hackathon for undergraduates at The University of Lahore, the University of Plymouth, and partner universities.",
    rightDescription:
      "The University of Plymouth organizes PlymHack 2027 across five countries. The University of Lahore hosts the Pakistan site at 1-Km Defence Road, Lahore.",
    copyright:
      "© 2027 PlymHack, The University of Lahore & University of Plymouth.",
    showHackathonHubWordmark: false,
    wordmarkText: "THE UNIVERSITY OF LAHORE",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    socials: [
      {
        name: "instagram",
        label: "The University of Lahore on Instagram",
        href: "https://www.instagram.com/uol_official",
      },
      {
        name: "linkedin",
        label: "The University of Lahore on LinkedIn",
        href: "https://www.linkedin.com/school/the-university-of-lahore",
      },
      {
        name: "facebook",
        label: "The University of Lahore on Facebook",
        href: "https://www.facebook.com/uolofficial",
      },
    ],
  },
};
