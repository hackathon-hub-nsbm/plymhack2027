import { SITE_LOGOS, type SiteConfig } from "@/data/site";

export const egSiteConfig: SiteConfig = {
  country: "eg",
  countryName: "Egypt",
  basePath: "/eg",
  themeMode: "university",
  showContact: false,
  meta: {
    title: "PlymHack 2027 Egypt | Delta University for Science and Technology",
    description:
      "PlymHack 2027 runs on March 13, 2027 at Delta University for Science and Technology in Gamasa, Egypt, alongside the University of Plymouth and partner universities in five countries.",
    keywords: [
      "PlymHack",
      "PlymHack 2027",
      "PlymHack Egypt",
      "Delta University for Science and Technology",
      "University of Plymouth",
      "Gamasa",
      "Mansoura",
      "Egypt hackathon",
      "student developers",
    ],
    siteName: "PlymHack 2027 Egypt",
  },
  logos: SITE_LOGOS,
  logoAlt: "PlymHack 2027 Egypt logo",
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
    organizersLabel: "Hosted in Egypt by",
    organizers: [
      {
        name: "University of Plymouth",
        href: "https://www.plymouth.ac.uk",
        src: SITE_LOGOS.plymouthDark,
        width: 866,
        height: 179,
        className:
          "h-[34px] sm:h-[46px] md:h-[52px] lg:h-[58px] xl:h-[68px] w-auto select-none",
      },
      {
        name: "Delta University for Science and Technology",
        href: "https://new.deltauniv.edu.eg",
        src: SITE_LOGOS.deltaUniversity,
        width: 2777,
        height: 589,
        className:
          "h-[36px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:h-[70px] w-auto select-none",
      },
    ],
    subtitle:
      "Teams of 3 to 4 undergraduates at Delta University and partner campuses across five countries build a working prototype in 24 hours on March 13, 2027.",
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
    defaultUniversity: "Delta University for Science and Technology",
    placeholders: {
      leaderEmail: "ahmed.hassan@deltauniv.edu.eg",
      teamCode: "PH27-7X4K2",
      teamName: "Example: Delta Builders",
      university: "Delta University for Science and Technology",
      memberName: "Full name",
      memberEmail: "sara.ali@deltauniv.edu.eg",
      whatsapp: "+20 10 1234 5678",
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
      "The University of Plymouth runs PlymHack 2027 on March 13, 2027 across its partner universities in the UK, Egypt, Sri Lanka, Malaysia, and Pakistan. In Egypt, Delta University for Science and Technology hosts participating teams at its campus on the Coastal International Road in Gamasa, Dakahlia. Undergraduates from any faculty at Delta University, the University of Plymouth, or a partner university can compete.",
      "Teams of 3 to 4 students have 24 hours to build and submit a working prototype on Devpost. Judges review every submitted repository from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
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
        sublabel: "UK, Egypt, Sri Lanka, Malaysia, and Pakistan",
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
      "Three requirements apply to every team joining from Delta University and partner campuses across five countries.",
    items: [
      {
        code: "01",
        title: "Form your team",
        description:
          "Undergraduates from any degree program at Delta University for Science and Technology, the University of Plymouth, or a partner university in the UK, Egypt, Sri Lanka, Malaysia, or Pakistan can compete.",
        assetKey: "criteria.icon1",
        gridColor: "#0867B224",
      },
      {
        code: "02",
        title: "Build a working prototype",
        description:
          "Organizers announce the theme at the opening ceremony. Your team has 24 hours to build a working prototype and submit the repository on Devpost.",
        assetKey: "criteria.icon2",
        gridColor: "#0867B224",
      },
      {
        code: "03",
        title: "Free to enter",
        description:
          "Entry is free for every round. Register with your team leader email to receive a team code and access the submission portal.",
        assetKey: "criteria.icon3",
        gridColor: "#F5822026",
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
      "Top teams win cash prizes and mentorship. Organizers will publish exact prize amounts in the delegate booklet.",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "TBA",
        sublabel: "Grand prize",
        assetKey: "rewards.gold",
        tier: "gold",
        colors: "#F58220,#0867B2,#192F59,#F7C66E",
        accentHex: "#F58220",
        glowRgba: "rgba(245, 130, 32, 0.24)",
        borderRgba: "rgba(245, 130, 32, 0.45)",
      },
      {
        rank: "2nd",
        title: "First runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.silver",
        tier: "silver",
        colors: "#0867B2,#192F59,#3D9BE9,#FFFFFF",
        accentHex: "#0867B2",
        glowRgba: "rgba(8, 103, 178, 0.2)",
        borderRgba: "rgba(8, 103, 178, 0.28)",
      },
      {
        rank: "3rd",
        title: "Second runners-up",
        prize: "TBA",
        sublabel: "Cash prize",
        assetKey: "rewards.bronze",
        tier: "bronze",
        colors: "#2F4E7A,#192F59,#4E6E9A,#FFFFFF",
        accentHex: "#2F4E7A",
        glowRgba: "rgba(47, 78, 122, 0.2)",
        borderRgba: "rgba(47, 78, 122, 0.26)",
      },
    ],
  },
  marquee: {
    topRow: ["24 hours", "Delta University", "March 13, 2027", "PlymHack 2027"],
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
    ctaPrompt: "Have questions about joining PlymHack 2027 in Egypt?",
    ctaLabel: "Ask the event assistant",
    ctaHref: "#ask-ai",
  },
  oc: {
    eyebrow: "Organizing committee",
    heading: "Contact us",
    subtitle:
      "Delta University for Science and Technology coordinates the Egypt site for PlymHack 2027.",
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
      "The University of Plymouth hosts PlymHack 2027 in Egypt with Delta University for Science and Technology, partner universities, and event sponsors.",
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
        name: "Delta University for Science and Technology",
        href: "https://new.deltauniv.edu.eg",
        src: SITE_LOGOS.deltaUniversity,
        width: 2777,
        height: 589,
        className: "h-11 sm:h-[52px] md:h-[58px] w-auto select-none",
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
          "h-14 sm:h-16 md:h-[72px] w-auto -translate-y-0.5 sm:-translate-y-1 select-none",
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
      heading: "Egypt host campus",
      institution: "Delta University for Science and Technology",
      location:
        "Coastal International Road, Gamasa, Dakahlia Governorate, Egypt",
      facts: [
        { label: "Hackathon date", value: "March 13, 2027" },
        { label: "Judging week", value: "March 13 to 20, 2027" },
        { label: "Team size", value: "3 to 4 undergraduates" },
        { label: "Sprint length", value: "24 hours" },
        { label: "Entry fee", value: "Free for every round" },
        { label: "Submissions", value: "Devpost with team code" },
      ],
      websiteLabel: "Visit Delta University",
      websiteHref: "https://new.deltauniv.edu.eg",
      ctaLabel: "Ask the event assistant",
      ctaHref: "#ask-ai",
    },
    items: [
      {
        question: "Who can participate in PlymHack 2027?",
        answer:
          "Undergraduates from any faculty at Delta University for Science and Technology, the University of Plymouth, or a partner university in the UK, Egypt, Sri Lanka, Malaysia, or Pakistan can join. All skill levels are welcome, and you do not need prior hackathon experience. Mentors and pre-hack workshops support teams before and during the sprint.",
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
          "Entry is free for every round. Organizers provide meals, refreshments, and event materials at no cost, and quiet spaces stay open for resting during the 24-hour sprint.",
        curveY: -70,
      },
      {
        question: "What should I bring to the hackathon?",
        answer:
          "Bring a laptop, charger, university student ID, and a valid national or photo ID. We also recommend headphones, comfortable clothes, a water bottle, and personal items for a 24-hour stay.",
        curveY: -160,
      },
      {
        question: "What is the hackathon theme, and what can we build?",
        answer:
          "Organizers announce the theme at the opening ceremony so every team starts at the same time. Past themes covered sustainability, accessibility, and social impact. You do not need anything built in advance. Your team builds a working software, AI, web, mobile, or systems prototype during the 24-hour sprint on March 13, 2027.",
        curveY: -250,
      },
      {
        question: "How do judges score projects?",
        answer:
          "Judges score each project on theme alignment, code quality, user experience, and presentation clarity. They review all submitted repositories from March 13 to March 20, 2027 and announce the winners at the end of judging week.",
        curveY: -340,
      },
      {
        question: "How do teams across countries compete together?",
        answer:
          "Teams in Egypt, the UK, Sri Lanka, Malaysia, and Pakistan compete on a coordinated schedule under one judging panel. Official schedules and updates appear on this site and through Delta University campus announcements.",
        curveY: -430,
      },
    ],
  },
  askAi: {
    heading: "Ask the PlymHack assistant",
    subtitle:
      "Ask about PlymHack 2027 in Egypt. Answers come from the official delegate booklet.",
    headerTitle: "PlymHack Assistant",
    assistantStatusLabel: "Delegate booklet guide",
    placeholder: "Ask a question about PlymHack 2027",
    greetingPrefix: "Welcome to ",
    greetingBrand: "PlymHack 2027 Egypt",
    greetingSuffix:
      ". The University of Plymouth runs this 24-hour hackathon on March 13, 2027 with Delta University for Science and Technology in Gamasa, Egypt and partner campuses across five countries. Pick a topic below or type a question.",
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
        label: "Egypt campus",
        question: "Where is PlymHack 2027 hosted in Egypt?",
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
      "PlymHack 2027 is a 24-hour international hackathon for undergraduates at the University of Plymouth and its partner universities.",
    rightDescription:
      "Delta University for Science and Technology hosts the Egypt site in Gamasa, Dakahlia in partnership with the University of Plymouth.",
    copyright:
      "© 2027 PlymHack Egypt, Delta University for Science and Technology.",
    showHackathonHubWordmark: false,
    wordmarkText: "DELTA UNIVERSITY",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    socials: [
      {
        name: "facebook",
        label: "Delta University on Facebook",
        href: "https://www.facebook.com/deltauniv/",
      },
      {
        name: "instagram",
        label: "Delta University on Instagram",
        href: "https://www.instagram.com/deltauniversity/",
      },
      {
        name: "linkedin",
        label: "Delta University on LinkedIn",
        href: "https://www.linkedin.com/school/delta-university-for-science-and-technology/",
      },
      {
        name: "youtube",
        label: "Delta University on YouTube",
        href: "https://www.youtube.com/c/DeltaUniversity",
      },
    ],
  },
};
