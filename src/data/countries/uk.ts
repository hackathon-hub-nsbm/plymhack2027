import { SITE_LOGOS, type SiteConfig } from "@/data/site";

export const ukSiteConfig: SiteConfig = {
  country: "uk",
  countryName: "United Kingdom",
  basePath: "/uk",
  themeMode: "university",
  showContact: false,
  meta: {
    title: "PlymHack 2027 UK | University of Plymouth hackathon",
    description:
      "The University of Plymouth hosts PlymHack 2027 on 13 March 2027 from Drake Circus, Plymouth alongside partner universities in Sri Lanka, Egypt, Malaysia, and Pakistan.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "University of Plymouth",
      "Drake Circus",
      "UK student hackathon",
      "international hackathon",
      "SECaM",
    ],
    siteName: "PlymHack 2027 UK",
  },
  logos: SITE_LOGOS,
  logoAlt: "PlymHack 2027 University of Plymouth logo",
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
    organizersLabel: "Hosted by",
    organizers: [
      {
        name: "University of Plymouth",
        href: "https://www.plymouth.ac.uk",
        src: SITE_LOGOS.plymouth,
        width: 866,
        height: 179,
        className:
          "h-[38px] sm:h-[52px] md:h-[60px] lg:h-[66px] xl:h-[78px] w-auto select-none",
      },
      {
        name: "NSBM Green University Town",
        href: "https://www.nsbm.ac.lk",
        src: SITE_LOGOS.nsbm,
        width: 448,
        height: 202,
        className:
          "h-[44px] sm:h-[60px] md:h-[68px] lg:h-[74px] xl:h-[88px] w-auto -translate-y-0.5 select-none",
      },
    ],
    subtitle:
      "Teams of 3 to 4 undergraduates build a working prototype in 24 hours on 13 March 2027 from Drake Circus and partner campuses.",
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
    defaultUniversity: "University of Plymouth",
    placeholders: {
      leaderEmail: "alex.taylor@students.plymouth.ac.uk",
      teamCode: "PH27-7X4K2",
      teamName: "Example: Drake Circus Devs",
      university: "Example: University of Plymouth",
      memberName: "Full name",
      memberEmail: "sam.patel@plymouth.ac.uk",
      whatsapp: "+44 7700 900123",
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
      "The University of Plymouth hosts PlymHack 2027 on 13 March 2027 from Drake Circus, Plymouth alongside partner universities in Sri Lanka, Egypt, Malaysia, and Pakistan. Undergraduates from any degree programme at the University of Plymouth or a partner university can compete.",
      "Teams of 3 to 4 students have 24 hours to build and submit a working prototype on Devpost. Judges review every submitted repository from 13 to 20 March 2027 and announce the winners at the end of judging week.",
    ],
    bookletLabel: "Delegate booklet",
    stats: [
      {
        value: "13 MAR",
        label: "Hackathon day",
        sublabel: "Judging 13 to 20 March 2027",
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
        "We will publish the official highlight video here before 13 March 2027.",
    },
  },
  criteria: {
    eyebrow: "Eligibility",
    heading: "Who can compete",
    subtitle:
      "Three requirements apply to every team joining from the University of Plymouth and partner universities worldwide.",
    items: [
      {
        code: "01",
        title: "Form your team",
        description:
          "Undergraduates from any degree programme at the University of Plymouth or a partner university in Sri Lanka, Egypt, Malaysia, or Pakistan can compete.",
        assetKey: "criteria.icon1",
        gridColor: "#005DAC14",
      },
      {
        code: "02",
        title: "Build a working prototype",
        description:
          "We announce the theme at the opening ceremony. Your team has 24 hours to build a working prototype and submit the code on Devpost.",
        assetKey: "criteria.icon2",
        gridColor: "#005DAC14",
      },
      {
        code: "03",
        title: "Free to enter",
        description:
          "Entry is free for every round. Register with your team leader email to receive a team code and access the Devpost submission portal.",
        assetKey: "criteria.icon3",
        gridColor: "#005DAC14",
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
          "Form a team of 3 to 4 undergraduates at the University of Plymouth or a partner university and register for your team code.",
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
          "Submit your project proposal so organisers confirm your team for the main hackathon.",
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
        date: "13 March 2027",
        title: "24-hour build sprint",
        description:
          "Build a working prototype during the 24-hour sprint on 13 March 2027 and submit your code on Devpost.",
        position: "below",
        leftVw: 165,
        bgAssetKey: "timeline.bg4",
        bgLeftVw: 144,
      },
      {
        caseNumber: "Final stage",
        date: "13 to 20 March 2027",
        title: "Code review and judging",
        description:
          "Judges review every submitted repository from 13 to 20 March 2027 and select the winning teams.",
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
        colors: "#C9A227,#EFDD90,#8F6A0E,#005DAC",
        accentHex: "#8F6A0E",
        glowRgba: "rgba(201, 162, 39, 0.2)",
        borderRgba: "rgba(201, 162, 39, 0.35)",
      },
      {
        rank: "2nd",
        title: "First runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#005DAC,#4DA3E8,#0B1F3A,#D6E7F5",
        accentHex: "#005DAC",
        glowRgba: "rgba(0, 93, 172, 0.16)",
        borderRgba: "rgba(0, 93, 172, 0.28)",
      },
      {
        rank: "3rd",
        title: "Second runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#475569,#94A3B8,#1E293B,#CBD5E1",
        accentHex: "#475569",
        glowRgba: "rgba(71, 85, 105, 0.16)",
        borderRgba: "rgba(71, 85, 105, 0.28)",
      },
    ],
  },
  marquee: {
    topRow: ["24 hours", "5 countries", "13 March 2027", "PlymHack 2027"],
    bottomRow: [
      "University of Plymouth",
      "3 to 4 per team",
      "Free entry",
      "24 hours",
    ],
  },
  memories: {
    eyebrow: "Archive",
    heading: "Past editions",
    subtitle:
      "Photos from previous PlymHack sprints across University of Plymouth and partner campuses.",
    ctaPrompt: "Have questions about joining PlymHack 2027?",
    ctaLabel: "Read the FAQ",
    ctaHref: "#faq",
  },
  oc: {
    eyebrow: "Organizing committee",
    heading: "Contact us",
    subtitle:
      "University of Plymouth organises PlymHack 2027 across its UK and international partner campuses.",
    bgAssetKey: "oc.bg",
    cardBgAssetKeys: [],
  },
  partners: {
    heading: "Our partners",
    subtitle:
      "The University of Plymouth hosts PlymHack 2027 with its international partner universities and event sponsors.",
    topRow: [
      {
        name: "University of Plymouth",
        href: "https://www.plymouth.ac.uk",
        src: SITE_LOGOS.plymouthDark,
        width: 866,
        height: 179,
        className: "h-11 sm:h-[52px] md:h-[60px] w-auto select-none",
      },
      {
        name: "NSBM Green University Town",
        href: "https://www.nsbm.ac.lk",
        src: SITE_LOGOS.nsbmDark,
        width: 448,
        height: 202,
        className:
          "h-13 sm:h-15 md:h-[70px] w-auto -translate-y-0.5 select-none",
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
    campusCard: {
      heading: "UK host details",
      institution: "University of Plymouth",
      location: "Drake Circus, Plymouth, Devon, PL4 8AA, United Kingdom",
      facts: [
        { label: "Sprint date", value: "13 March 2027" },
        { label: "Judging week", value: "13 to 20 March 2027" },
        { label: "Team size", value: "3 to 4 undergraduates" },
        { label: "Entry fee", value: "Free for all rounds" },
        { label: "Submission", value: "Devpost repository and demo" },
      ],
      websiteLabel: "plymouth.ac.uk",
      websiteHref: "https://www.plymouth.ac.uk",
      ctaLabel: "Ask PlymHack Assistant",
      ctaHref: "#ask-ai",
    },
    items: [
      {
        question: "Who can participate in PlymHack 2027?",
        answer:
          "Undergraduates from any degree programme at the University of Plymouth or a partner university in Sri Lanka, Egypt, Malaysia, or Pakistan can join. All skill levels are welcome, and you do not need prior hackathon experience. Mentors and pre-hack workshops support teams before and during the sprint.",
        curveY: 225,
      },
      {
        question: "How many members can be on a team?",
        answer:
          "Each team must have 3 to 4 members. You can mix skill levels and degree programmes within one team. Verify your team leader email, such as your @students.plymouth.ac.uk address, in the registration form above to receive your team code for Devpost.",
        curveY: 20,
      },
      {
        question: "Is entry free, and do you provide food and rest spaces?",
        answer:
          "Entry is free for every round. On-campus participants receive meals, refreshments, and event materials at no cost, with quiet spaces open for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the hackathon?",
        answer:
          "Bring a laptop, charger, University of Plymouth student card, and valid photo ID. We also recommend headphones, comfortable clothing, a reusable water bottle, and personal items for a 24-hour stay.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "We announce the theme at the opening ceremony so every team starts at the same time. Past themes covered sustainability, accessibility, and social impact. You do not need code written in advance. Your team builds a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on 13 March 2027.",
        curveY: -250,
      },
      {
        question: "How do judges score projects?",
        answer:
          "Judges score each project on theme alignment, code quality, user experience, and presentation clarity. They review all submitted Devpost repositories from 13 to 20 March 2027 and announce the winners at the end of judging week.",
        curveY: -340,
      },
      {
        question: "How do teams across countries compete together?",
        answer:
          "Teams in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan compete on a coordinated schedule under one judging panel. Official schedules and updates appear on this site, on plymouth.ac.uk, and on @plymouthuni.",
        curveY: -430,
      },
    ],
  },
  askAi: {
    heading: "Ask PlymHack Assistant",
    subtitle:
      "Ask questions about PlymHack 2027. Answers come from the official delegate booklet.",
    headerTitle: "PlymHack Assistant",
    assistantStatusLabel: "Delegate booklet guide",
    placeholder: "Ask a question about PlymHack 2027",
    greetingPrefix: "Welcome to ",
    greetingBrand: "PlymHack 2027",
    greetingSuffix:
      ". The University of Plymouth hosts this 24-hour hackathon on 13 March 2027 from Drake Circus and its partner universities in Sri Lanka, Egypt, Malaysia, and Pakistan. Pick a topic below or type a question.",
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
        label: "Devpost",
        question: "How do teams submit their prototype on Devpost?",
      },
    ],
  },
  footer: {
    circleAssetKey: "footer.circle",
    pillarAssetKey: "footer.pillar",
    statueAssetKey: "footer.center",
    leftDescription:
      "PlymHack 2027 is a 24-hour international hackathon for undergraduates at the University of Plymouth and its partner universities.",
    rightDescription:
      "Hosted by the University of Plymouth, Drake Circus, Plymouth, Devon, PL4 8AA, United Kingdom.",
    copyright: "© 2027 PlymHack, University of Plymouth.",
    showHackathonHubWordmark: false,
    wordmarkText: "PLYMHACK 2027",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    socials: [
      {
        name: "instagram",
        label: "University of Plymouth on Instagram",
        href: "https://www.instagram.com/plymouthuni/",
      },
      {
        name: "linkedin",
        label: "University of Plymouth on LinkedIn",
        href: "https://www.linkedin.com/school/university-of-plymouth/",
      },
      {
        name: "facebook",
        label: "University of Plymouth on Facebook",
        href: "https://www.facebook.com/plymouthuni/",
      },
      {
        name: "youtube",
        label: "University of Plymouth on YouTube",
        href: "https://www.youtube.com/user/plymouthuni",
      },
    ],
  },
};
