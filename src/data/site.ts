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
  title: string;
  description: string;
  icon: string;
  gridColor: string;
  rotation: number;
}

export interface TimelineMilestone {
  date: string;
  title: string;
  description: string;
  position: "above" | "below" | "center";
  leftVw: number;
  bgSrc: string;
  bgLeftVw: number;
  isGrandFinal?: boolean;
}

export interface AwardItem {
  rank: string;
  title: string;
  prize: string;
  sublabel: string;
  footer: string;
  badge: string;
  tier: "gold" | "silver" | "bronze";
  colors: string;
  accentHex: string;
  glowRgba: string;
  borderRgba: string;
  shadowColor: string;
}

export interface MemoryItem {
  title: string;
  caption: string;
  src: string;
  featuredDesktop?: boolean;
}

export interface CoordinatorItem {
  name: string;
  role: string;
  image: string;
  email: string;
  phone?: string;
}

export interface PartnerItem {
  name: string;
  logo: string;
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
  name: "linkedin" | "facebook" | "instagram" | "youtube" | "tiktok";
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
    title:
      "hackX 11.0 — Sri Lanka's Premier Inter-University Startup Challenge",
    description:
      "Where university students turn bold ideas into real ventures. Backed by the nation. Built by students. Eleven years running.",
    keywords: [
      "hackX",
      "hackX 11.0",
      "startup challenge",
      "Sri Lanka",
      "inter-university",
      "University of Kelaniya",
      "student startups",
      "entrepreneurship",
    ],
    siteName: "hackX 11.0",
    favicon: "/Xlogo-favicon.png",
    ogImage: "/hackxlogo.webp",
  },
  logo: "/hackxlogo.webp",
  logoAlt: "hackX Logo",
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
    line1: "Sri Lanka's Premier",
    line2: "Inter-University Startup",
    line3: "Challenge.",
    subtitle:
      "Where university students transform bold ideas into opportunities.",
    ctaLabel: "Learn More",
    ctaHref: "#about",
    scrollLabel: "Scroll to explore",
    bgImage: "/Hero - BG Img.webp",
    frontImage: "/Hero Front Layer New.webp",
  },
  about: {
    headingPrefix: "What is",
    headingBrand: "hackX?",
    paragraphs: [
      "hackX 11.0 is Sri Lanka's premier inter-university startup challenge, organized by the Industrial Management Science Students' Association at the Department of Industrial Management, University of Kelaniya.",
      "hackX provides a platform for undergraduate students to work in teams and transform real-world problems into innovative solutions with startup potential. Whether it is a product, service, or technology-driven solution, participants will receive guidance, mentorship, and industry exposure through multiple phases of the competition to help develop, validate, and refine their ideas into viable business ventures.",
    ],
    bookletLabel: "Delegate Booklet",
    bookletHref: "/hackX-11.0-Delegate-Booklet.pdf",
    stats: [
      {
        value: "11",
        label: "Editions",
        sublabel: "MORE THAN A DECADE OF INNOVATION",
      },
      {
        value: "25+",
        label: "Universities",
        sublabel: "REPRESENTED NATIONWIDE",
      },
      {
        value: "265+",
        label: "Teams Participating",
        sublabel: "REGISTERED IN 2025",
        featured: true,
      },
    ] satisfies StatItem[],
    floatingArtifacts: {
      topLeft: "/section 2/Top left.webp",
      topRight: "/section 2/Top Right.webp",
      bottomCenter: "/section 2/Bottom Center.webp",
    },
    video: {
      caption: "Recap of hackX National Hackathon Series 2025",
      vimeoId: "1203805610",
      durationSeconds: 65,
    },
  },
  criteria: {
    heading: "Who Can Compete",
    items: [
      {
        title: "Go Solo or Build a Team",
        description:
          "Participate individually or form a team of two to five members. All team members must be currently enrolled undergraduates from the same university or higher education institute.",
        icon: "/criteria-images/icon-1.webp",
        gridColor: "#5BB8FF25",
        rotation: 20,
      },
      {
        title: "Your Idea",
        description:
          "Present an innovative startup idea, product, service, or solution that addresses a real-world problem or creates meaningful value. Your idea should demonstrate originality, practical potential, and the ability to grow into a sustainable venture.",
        icon: "/criteria-images/icon-2.webp",
        gridColor: "#1A6FD425",
        rotation: -20,
      },
      {
        title: "Start Your Journey",
        description:
          "Participation is completely free with no registration fees or prerequisites. Simply sign up, submit your proposal, and let your idea do the talking.",
        icon: "/criteria-images/icon-3.webp",
        gridColor: "#5BB8FF25",
        rotation: 20,
      },
    ] satisfies CriteriaItem[],
  },
  timeline: {
    heading: "Your Journey",
    subtitleLine1: "Every great venture starts somewhere.",
    subtitleLine2: "Yours starts here.",
    skipLabel: "Skip Timeline",
    mountainSrc: "/timeline mountain.webp",
    ruinsMidSrc: "/horizontal timeline/2.webp",
    ruinsEndSrc: "/horizontal timeline/3.webp",
    milestones: [
      {
        date: "July 4",
        title: "Registrations Open",
        description:
          "Create your team and secure your place in Sri Lanka's premier inter-university startup challenge.",
        position: "above",
        leftVw: 90,
        bgSrc: "/timeline-bgs/registration.webp",
        bgLeftVw: 69,
      },
      {
        date: "Aug 21",
        title: "Proposal Submission",
        description:
          "Present your concept through a proposal and introductory video showcasing your problem and solution.",
        position: "below",
        leftVw: 115,
        bgSrc: "/timeline-bgs/Proposal Submission.webp",
        bgLeftVw: 94,
      },
      {
        date: "Sep – Oct",
        title: "designX Workshops",
        description:
          "Refine your model and gain insights through expert-led startup development workshops.",
        position: "above",
        leftVw: 140,
        bgSrc: "/timeline-bgs/Workshops.webp",
        bgLeftVw: 119,
      },
      {
        date: "October 3",
        title: "ideaX: Semi-Finals",
        description:
          "Pitch before an expert judging panel and compete for a place among the nation's top startup teams.",
        position: "below",
        leftVw: 165,
        bgSrc: "/timeline-bgs/Semi FInals.webp",
        bgLeftVw: 144,
      },
      {
        date: "November 11",
        title: "Grand Finals",
        description:
          "Take the national stage before industry leaders, investors, and distinguished guests.",
        position: "center",
        leftVw: 230,
        bgSrc: "/timeline-bgs/Finals.webp",
        bgLeftVw: 179,
        isGrandFinal: true,
      },
    ] satisfies TimelineMilestone[],
  },
  rewards: {
    heading: "hackX 11.0 AWARDS",
    subtitle:
      "Celebrating innovation with remarkable rewards and opportunities for the next generation of entrepreneurs.",
    perks:
      "Expert mentorship · Industry networking opportunities · National recognition · Investor exposure · Startup development support",
    items: [
      {
        rank: "1st",
        title: "Champions",
        prize: "LKR 200,000",
        sublabel: "CASH PRIZE",
        footer: "GRAND FINALS · hackX 11.0",
        badge: "/winner-cards/1.webp",
        tier: "gold",
        colors: "#D4AF37,#E6C27A,#AA8825,#F3D88D",
        accentHex: "#D4AF37",
        glowRgba: "rgba(212, 175, 55, 0.44)",
        borderRgba: "rgba(212, 175, 55, 0.28)",
        shadowColor: "rgba(212, 175, 55, 0.16)",
      },
      {
        rank: "2nd",
        title: "First Runners-Up",
        prize: "LKR 150,000",
        sublabel: "CASH PRIZE",
        footer: "GRAND FINALS · hackX 11.0",
        badge: "/winner-cards/2.webp",
        tier: "silver",
        colors: "#C0C8D8,#E8ECF4,#9098A8,#D8DDE8",
        accentHex: "#C0C8D8",
        glowRgba: "rgba(192, 200, 216, 0.35)",
        borderRgba: "rgba(192, 200, 216, 0.22)",
        shadowColor: "rgba(192, 200, 216, 0.12)",
      },
      {
        rank: "3rd",
        title: "Second Runners-Up",
        prize: "LKR 125,000",
        sublabel: "CASH PRIZE",
        footer: "GRAND FINALS · hackX 11.0",
        badge: "/winner-cards/3.webp",
        tier: "bronze",
        colors: "#CD7F32,#E8A060,#A05828,#D4944A",
        accentHex: "#CD8B4A",
        glowRgba: "rgba(205, 139, 74, 0.35)",
        borderRgba: "rgba(205, 139, 74, 0.22)",
        shadowColor: "rgba(205, 139, 74, 0.12)",
      },
    ] satisfies AwardItem[],
  },
  memories: {
    heading: "Moments of Innovation",
    subtitle:
      "Experience the highlights, energy, and unforgettable moments that have defined hackX 10.0 last year.",
    ctaPrompt: "Every name on that list started with one idea. What is yours?",
    ctaLabel: "Learn More",
    ctaHref: "#oc",
    items: [
      {
        title: "Opening Ceremony",
        caption: "Kicking off a day of innovation",
        src: "/Memories/Opening Ceremony.webp",
        featuredDesktop: true,
      },
      {
        title: "Networking Moments",
        caption: "Building connections beyond the competition",
        src: "/Memories/Networking Moments.webp",
      },
      {
        title: "Focused Audience",
        caption: "Engaged minds absorbing every presentation",
        src: "/Memories/Focused Audience.webp",
      },
      {
        title: "Team Showcase",
        caption: "Confident innovators ready to make an impact",
        src: "/Memories/Team Showcase.webp",
      },
      {
        title: "Expert Deliberation",
        caption: "Judges evaluating ideas with insight",
        src: "/Memories/Expert Deliberation.webp",
      },
      {
        title: "Prize Presentation",
        caption: "Celebrating innovation and outstanding achievement",
        src: "/Memories/Prize Presentation.webp",
      },
      {
        title: "Official Merchandise",
        caption: "A memory to wear beyond the event",
        src: "/Memories/Official Merch.webp",
      },
      {
        title: "The Team",
        caption: "The team behind hackX National Hackathon Series 2025",
        src: "/Memories/The Team.webp",
      },
    ] satisfies MemoryItem[],
  },
  oc: {
    heading: "Contact Us",
    subtitle:
      "Have a question? Reach the right person directly. Our team is ready to assist you every step of the way.",
    members: [
      {
        name: "Praveen Madawalage",
        role: "Chief Coordinator",
        image: "/OC/Praveen.webp",
        email: "praveen.hackx@gmail.com",
        phone: "+94772868600",
      },
      {
        name: "Tharushi Kulathunga",
        role: "Chief Coordinator",
        image: "/OC/Tharushi.webp",
        email: "tharushi.hackx@gmail.com",
        phone: "+94707253446",
      },
      {
        name: "Sameera Ekanayaka",
        role: "Financial Coordinator",
        image: "/OC/Sameera.webp",
        email: "sameera.hackx@gmail.com",
      },
      {
        name: "Imasha Karunathilaka",
        role: "Financial Coordinator",
        image: "/OC/Imasha.webp",
        email: "imashaa.hackx@gmail.com",
      },
      {
        name: "Tharindu Dhanushka",
        role: "Partnership Coordinator",
        image: "/OC/Tharindu.webp",
        email: "tharindu.hackx@gmail.com",
      },
      {
        name: "Thilini Bhagya",
        role: "Partnership Coordinator",
        image: "/OC/Thilini.webp",
        email: "thilini.hackx@gmail.com",
      },
      {
        name: "Charith Fonseka",
        role: "Marketing Coordinator",
        image: "/OC/Charith.webp",
        email: "charith.hackx@gmail.com",
      },
      {
        name: "Manumi Senevirathna",
        role: "Marketing Coordinator",
        image: "/OC/Manumi.webp",
        email: "manumi.hackx@gmail.com",
      },
    ] satisfies CoordinatorItem[],
  },
  partners: {
    eyebrow: "Backed By",
    heading: "Our Partners",
    subtitle: "Powering Sri Lanka's next generation of innovators.",
    items: [
      {
        name: "Ministry of Science & Technology",
        logo: "/partners-logos/01-ministry.png",
        href: "https://most.gov.lk",
      },
      {
        name: "National Science Foundation",
        logo: "/partners-logos/02-nsf.png",
        href: "https://www.nsf.gov.lk",
      },
      {
        name: "Evonsys",
        logo: "/partners-logos/03-evonsys.png",
        href: "https://www.evonsys.com",
      },
      {
        name: "Lionbit",
        logo: "/partners-logos/04-lionbit.png",
        href: "https://lionbit.cc",
      },
      {
        name: "nVentures",
        logo: "/partners-logos/05-nventures.png",
        href: "https://nventures.sg",
      },
      {
        name: "Generation Alpha",
        logo: "/partners-logos/06-generation-alpha.png",
      },
      {
        name: "SLASSCOM",
        logo: "/partners-logos/07-slasscom.png",
        href: "https://slasscom.lk",
      },
      {
        name: "TiE Colombo",
        logo: "/partners-logos/08-tie-colombo.png",
        href: "https://colombo.tie.org",
      },
      {
        name: "Virtusa",
        logo: "/partners-logos/09-virtusa.png",
        href: "https://www.virtusa.com",
      },
      {
        name: "Helakuru & Esana",
        logo: "/partners-logos/10-helakuru-esana.png",
        href: "https://www.helakuru.lk",
      },
      {
        name: "Escape The Room",
        logo: "/partners-logos/11-escape-the-room.png",
        href: "https://escapetheroom.lk",
      },
      {
        name: "Waters Edge",
        logo: "/partners-logos/12-waters-edge.png",
        href: "https://www.watersedge.lk",
      },
      {
        name: "XtreamYouth",
        logo: "/partners-logos/13-xtreamyouth.png",
        href: "https://www.xtreamyouth.com",
      },
      {
        name: "Perfect Events",
        logo: "/partners-logos/14-perfect-events.png",
      },
    ] satisfies PartnerItem[],
  },
  faq: {
    heading: "Frequently Asked Questions",
    diverImage: "/FAQ Image.webp",
    items: [
      {
        number: "01",
        category: "ELIGIBILITY",
        question: "Who can register for hackX 11.0?",
        answer:
          "hackX is open to undergraduate students from recognized universities and higher education institutions in Sri Lanka.",
        curveY: 225,
      },
      {
        number: "02",
        category: "TEAMS",
        question: "How many people can be in a team?",
        answer:
          "You can participate individually or as a team of up to five members. All team members must be undergraduates from the same university or higher education institute.",
        curveY: 20,
      },
      {
        number: "03",
        category: "FEES",
        question: "Is there a registration fee?",
        answer:
          "No. Registration is completely free, and no fee is charged at any stage of the competition.",
        curveY: -70,
      },
      {
        number: "04",
        category: "PROTOTYPE",
        question: "Do I need a finished product to register?",
        answer:
          "No. A prototype is not required during the initial stages. However, teams that advance to the Semi-Finals and Grand Finals will be expected to demonstrate a fully or partially developed prototype to validate their solution.",
        curveY: -160,
      },
      {
        number: "05",
        category: "IDEAS",
        question: "What type of ideas can be submitted?",
        answer:
          "Any innovative startup idea, product, service, or solution that addresses a real-world problem and has the potential to create value and grow into a sustainable venture.",
        curveY: -250,
      },
      {
        number: "06",
        category: "FACULTIES",
        question: "Can students from non-tech faculties participate?",
        answer:
          "Absolutely. hackX welcomes innovation from any discipline. Healthcare, agriculture, finance, education or any other field is fair game as long as there is a technology-driven solution behind it.",
        curveY: -340,
      },
      {
        number: "07",
        category: "RULES",
        question: "What if we have a concern or complaint during the event?",
        answer:
          "Any concerns, complaints or issues must be raised with the Executive Committee on the event day itself, before the final judgement is announced. Complaints raised after the Grand Finals will not be entertained.",
        curveY: -430,
      },
    ] satisfies FaqItem[],
  },
  askAi: {
    heading: "Ask AI Anything",
    subtitle:
      "Chat with our AI Assistant to get instant answers about hackX 11.0",
    headerTitle: "Ask AI",
    placeholder: "Ask a question about hackX...",
    disclaimer:
      "Powered by AI. For official queries, contact the relative coordinators.",
    greetingPrefix: "Hi! 👋 Welcome to ",
    greetingBrand: "hackX 11.0",
    greetingSuffix:
      ", Sri Lanka's premier startup challenge. I'm your AI assistant, here to answer any questions about registration, eligibility, workshops, timelines, or requirements. How can I help you build your startup today?",
    prompts: [
      {
        label: "Registration",
        question: "How do I register for hackX 11.0?",
        answer:
          "Registrations open on July 4 and participation is completely free with no fees at any stage. You can sign up solo or with a team of up to five undergraduates from the same university and submit your proposal and intro video by August 21.",
      },
      {
        label: "Eligibility",
        question: "Who is eligible to participate in hackX 11.0?",
        answer:
          "hackX 11.0 is open to currently enrolled undergraduate students from recognized universities and higher education institutions in Sri Lanka. Students from all faculties, including non-tech disciplines, are welcome as long as the solution has a technology-driven core.",
      },
      {
        label: "Timeline",
        question: "What is the competition timeline for hackX 11.0?",
        answer:
          "Key dates for hackX 11.0: July 4 (Registrations Open), August 21 (Proposal Submission), September to October (designX Workshops), October 3 (ideaX: Semi-Finals), and November 11 (Grand Finals).",
      },
      {
        label: "Rules & Guidelines",
        question: "What are the key rules and guidelines?",
        answer:
          "Teams may have 1 to 5 undergraduates from the same university. No prototype is needed initially, though Semi-Finalists and Finalists must show a partial or full prototype. Any complaints must be raised with the Executive Committee on event day before final judgement is announced.",
      },
      {
        label: "About hackX",
        question: "What is hackX 11.0?",
        answer:
          "hackX 11.0 is Sri Lanka's premier inter-university startup challenge, organized by the Industrial Management Science Students' Association (IMSSA) at the Department of Industrial Management, University of Kelaniya, in collaboration with the Ministry of Science & Technology and the National Science Foundation.",
      },
      {
        label: "Prizes",
        question: "What are the prizes for hackX 11.0?",
        answer:
          "Grand Finals cash prizes: 1st Place Champions receive LKR 200,000, 2nd Place First Runners-Up receive LKR 150,000, and 3rd Place Second Runners-Up receive LKR 125,000, alongside expert mentorship, investor exposure, national recognition, and startup development support.",
      },
      {
        label: "Contact",
        question: "How can I contact the organizing committee?",
        answer:
          "You can reach our Chief Coordinators directly: Praveen Madawalage (praveen.hackx@gmail.com, +94772868600) or Tharushi Kulathunga (tharushi.hackx@gmail.com, +94707253446), or scroll up to the Contact Us section for financial, partnership, and marketing coordinators.",
      },
    ] satisfies AiPromptItem[],
  },
  footer: {
    circleSrc: "/footer circle.png",
    pillarSrc: "/footer-side.webp",
    statueSrc: "/footer-center.webp",
    organizersLogoSrc: "/allorganizerslogo.webp",
    leftDescription:
      "Sri Lanka's premier national startup challenge for undergraduates across all universities.",
    rightDescription:
      "Organized by the Industrial Management Science Students’ Association, University of Kelaniya in collaboration with the Ministry of Science & Technology and The National Science Foundation of Sri Lanka.",
    copyright: "© 2026 hackX 11.0.",
    socials: [
      {
        name: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/hackxuok/",
      },
      {
        name: "facebook",
        label: "Facebook",
        href: "https://www.facebook.com/imhackx",
      },
      {
        name: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/hackx_uok/",
      },
      {
        name: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@hackX_UoK",
      },
      {
        name: "tiktok",
        label: "TikTok",
        href: "https://www.tiktok.com/@hackx_uok",
      },
    ] satisfies SocialItem[],
  },
} as const;
