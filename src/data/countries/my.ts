import { SITE_LOGOS, type SiteConfig } from "@/data/site";

export const mySiteConfig: SiteConfig = {
  country: "my",
  countryName: "Malaysia",
  basePath: "/my",
  themeMode: "university",
  showContact: false,
  meta: {
    title:
      "PlymHack 2027 Malaysia | Peninsula College & University of Plymouth",
    description:
      "PlymHack 2027 runs on March 13, 2027 across University of Plymouth partner campuses, hosted in Malaysia by Peninsula College at The Ship Campus in Penang, Shah Alam, and Klang.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "Peninsula College",
      "Peninsula College Malaysia",
      "The Ship Campus",
      "University of Plymouth",
      "Malaysia hackathon",
      "student developers",
    ],
    siteName: "PlymHack 2027 Malaysia",
  },
  logos: SITE_LOGOS,
  logoAlt: "PlymHack 2027 Malaysia logo",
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
        name: "Peninsula College",
        href: "https://peninsulacollege.edu.my",
        src: SITE_LOGOS.peninsulaCollege,
        width: 937,
        height: 193,
        className:
          "h-[34px] sm:h-[46px] md:h-[52px] lg:h-[58px] xl:h-[70px] w-auto select-none",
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
      "Register a team of 3 to 4 undergraduates from Peninsula College or a partner university to receive your team code for Devpost.",
    portalEyebrow: "Signed in",
    portalHeading: "Team portal",
    portalSubtitle:
      "Use your team code on Devpost or update your team details below.",
    devpostUrl: "https://plymhack-2027.devpost.com/",
    defaultUniversity: "Peninsula College",
    placeholders: {
      leaderEmail: "ali@peninsulacollege.edu.my",
      teamCode: "PH27-7X4K2",
      teamName: "Example: Ship Campus Builders",
      university: "Example: Peninsula College",
      memberName: "Full name",
      memberEmail: "mei@peninsulacollege.edu.my",
      whatsapp: "+60 12 345 6789",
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
      "The University of Plymouth runs PlymHack 2027 on March 13, 2027 across its partner universities in the UK, Malaysia, Sri Lanka, Egypt, and Pakistan. In Malaysia, Peninsula College hosts participating undergraduates across The Ship Campus in Batu Kawan, Penang, The Lighthouse Campus in Shah Alam, and City Campus in Klang.",
      "Teams of 3 to 4 undergraduates from any degree program have 24 hours to build and submit a working prototype on Devpost. Judges review every team's submitted code from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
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
        sublabel: "UK, Malaysia, Sri Lanka, Egypt, and Pakistan",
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
      "Three core requirements apply to every team joining from Peninsula College, the University of Plymouth, and global partner campuses.",
    items: [
      {
        code: "01",
        title: "Form your team",
        description:
          "Undergraduates from any degree program at Peninsula College, the University of Plymouth, or a partner university in the UK, Malaysia, Sri Lanka, Egypt, or Pakistan can compete.",
        assetKey: "criteria.icon1",
        gridColor: "rgba(30, 60, 125, 0.1)",
      },
      {
        code: "02",
        title: "Build a working prototype",
        description:
          "We announce the theme at the opening ceremony. Your team has 24 hours to build a working prototype and submit the code on Devpost.",
        assetKey: "criteria.icon2",
        gridColor: "rgba(30, 60, 125, 0.1)",
      },
      {
        code: "03",
        title: "Free to enter",
        description:
          "Entry is free for every round. Register with your team leader email to receive a team code and access the Devpost submission portal.",
        assetKey: "criteria.icon3",
        gridColor: "rgba(30, 60, 125, 0.1)",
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
          "Form a team of 3 to 4 undergraduates from Peninsula College or a participating university and register to get your team code.",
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
        colors: "#E2B857,#F3D98B,#1E3C7D,#0B1F3A",
        accentHex: "#E2B857",
        glowRgba: "rgba(226, 184, 87, 0.28)",
        borderRgba: "rgba(226, 184, 87, 0.45)",
      },
      {
        rank: "2nd",
        title: "First runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#1E3C7D,#42546E,#D6E0EC,#0B1F3A",
        accentHex: "#1E3C7D",
        glowRgba: "rgba(30, 60, 125, 0.16)",
        borderRgba: "rgba(30, 60, 125, 0.22)",
      },
      {
        rank: "3rd",
        title: "Second runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#8C5227,#C48452,#FAF6F0,#5C3418",
        accentHex: "#8C5227",
        glowRgba: "rgba(140, 82, 39, 0.16)",
        borderRgba: "rgba(140, 82, 39, 0.24)",
      },
    ],
  },
  marquee: {
    topRow: [
      "24 hours",
      "Peninsula College",
      "March 13, 2027",
      "PlymHack 2027",
    ],
    bottomRow: [
      "PlymHack Malaysia",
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
    ctaPrompt: "Ready to build with your team at PlymHack 2027?",
    ctaLabel: "Register your team",
    ctaHref: "#register",
  },
  oc: {
    eyebrow: "Organizers",
    heading: "Malaysia host",
    subtitle: "Peninsula College hosts the Malaysia edition of PlymHack 2027.",
    bgAssetKey: "oc.bg",
    cardBgAssetKeys: [],
  },
  partners: {
    heading: "Our partners",
    subtitle:
      "The University of Plymouth and Peninsula College host PlymHack 2027 in Malaysia alongside global partner universities and event sponsors.",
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
        name: "Peninsula College",
        href: "https://peninsulacollege.edu.my",
        src: SITE_LOGOS.peninsulaCollege,
        width: 937,
        height: 193,
        className: "h-10 sm:h-12 md:h-14 w-auto select-none",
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
        className: "h-11 sm:h-[54px] md:h-[60px] w-auto select-none",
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
    campusCard: {
      heading: "Malaysia host campus",
      institution: "Peninsula College",
      location: "The Ship Campus, Batu Kawan, Penang",
      facts: [
        {
          label: "Campuses",
          value: "Penang (The Ship Campus), Shah Alam, and Klang",
        },
        {
          label: "Sprint date",
          value: "March 13, 2027 (24 hours)",
        },
        {
          label: "Judging week",
          value: "March 13 to 20, 2027 on Devpost",
        },
        {
          label: "Team size",
          value: "3 to 4 undergraduates, free entry",
        },
      ],
      websiteLabel: "peninsulacollege.edu.my",
      websiteHref: "https://peninsulacollege.edu.my",
      ctaLabel: "Register your team",
      ctaHref: "#register",
    },
    items: [
      {
        question: "Who can participate in PlymHack 2027?",
        answer:
          "Undergraduates from any degree program at Peninsula College (including The Ship Campus in Penang, Shah Alam, and Klang), the University of Plymouth, or a partner university in the UK, Malaysia, Sri Lanka, Egypt, or Pakistan can join. All skill levels are welcome, and prior hackathon experience is not required.",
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
          "Entry is free for every round. Organizers provide meals, refreshments, event materials, and quiet spaces for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the hackathon?",
        answer:
          "Bring a laptop, charger, student ID, and a valid photo ID. We also recommend headphones, comfortable clothes, a water bottle, and personal items for a 24-hour stay.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "We announce the theme at the opening ceremony so every team starts at the same time. Past themes covered sustainability, accessibility, and social impact. Your team builds a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on March 13, 2027.",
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
          "Teams in Malaysia, the UK, Sri Lanka, Egypt, and Pakistan compete on a coordinated schedule under one judging panel. Official schedules and Malaysia campus updates are posted on this site and through Peninsula College channels at peninsulacollege.edu.my.",
        curveY: -430,
      },
    ],
  },
  askAi: {
    heading: "Ask PlymHack AI",
    subtitle:
      "Ask questions about PlymHack 2027 Malaysia. Answers come from the official delegate booklet.",
    headerTitle: "PlymHack AI",
    assistantStatusLabel: "Delegate booklet assistant",
    placeholder: "Ask a question about PlymHack 2027 Malaysia",
    greetingPrefix: "Welcome to ",
    greetingBrand: "PlymHack 2027 Malaysia",
    greetingSuffix:
      ". The University of Plymouth runs this 24-hour hackathon on March 13, 2027 across its partner universities, hosted in Malaysia by Peninsula College. Pick a topic below or type a question.",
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
    ],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "PlymHack 2027 is a 24-hour hackathon for undergraduates at Peninsula College, the University of Plymouth, and global partner universities.",
    rightDescription:
      "The University of Plymouth organizes PlymHack 2027 across five countries. Peninsula College hosts the Malaysia edition across The Ship Campus in Penang, Shah Alam, and Klang.",
    copyright: "© 2027 PlymHack Malaysia, Peninsula College.",
    showHackathonHubWordmark: false,
    wordmarkText: "PENINSULA COLLEGE",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    socials: [
      {
        name: "facebook",
        label: "Facebook",
        href: "https://www.facebook.com/peninsulacollege.edu/",
      },
      {
        name: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/peninsulacollegemalaysia/",
      },
      {
        name: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/school/peninsula-college-malaysia/",
      },
      {
        name: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@PeninsulaCollegeMY",
      },
    ],
  },
};
