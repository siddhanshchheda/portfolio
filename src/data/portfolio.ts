export interface MakeItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  handNote: string;
  featured?: boolean;
  palette: {
    bg: string;
    fg: string;
    accent: string;
  };
  details: string;
  stats: string[];
}

export interface LearningItem {
  id: string;
  title: string;
  description: string;
  doodle: string;
  accentColor: string;
}

export interface FunItem {
  id: string;
  label: string;
  description: string;
  tag: string;
  accentColor: string;
}

export interface SideQuestItem {
  id: string;
  title: string;
  status: "active" | "completed";
  note?: string;
}

export const PORTFOLIO_OWNER = {
  fullName: "Siddhansh Bharat Chheda",
  shortName: "Siddh",
  heroName: "Siddhansh",
  initials: "SBC",
  yearTag: "@2026",
  heroGreeting: "Hi, I’m Siddh.",
  heroSubheading: "I learn by making things.",
  heroRoleLine: "Designer, video maker, builder and curious human.",
  email: "siddhansh.chheda@gmail.com",
  footerSignOff:
    "Still learning. Still making. Come back soon, something will have changed.",
};

export const THINGS_I_MAKE: MakeItem[] = [
  {
    id: "void-studio",
    title: "Void Studio",
    subtitle:
      "My digital agency. Web design, brand identity and social media strategy. Now also making portfolios for people who are more than one thing.",
    category: "Digital Agency",
    badge: "Agency · Web & Brand",
    handNote: "building for multi-hyphenates!",
    featured: true,
    palette: {
      bg: "#171717",
      fg: "#FAF7F2",
      accent: "#60A5FA",
    },
    details:
      "Void Studio is where I partner with founders, creators, and curious minds to craft web experiences, cohesive brand identities, and social media strategies—especially for people who refuse to fit inside a single job title.",
    stats: ["Web Design", "Brand Identity", "Social Strategy"],
  },
  {
    id: "stopped-film",
    title: "STOPPED, a short film",
    subtitle:
      "No dialogue. A student, an assignment, a missed train, and a hint that someone has been playing with time.",
    category: "Short Film",
    badge: "Film · Direction",
    handNote: "zero dialogue, pure tension",
    palette: {
      bg: "#1D4ED8",
      fg: "#FFFFFF",
      accent: "#FEF08A",
    },
    details:
      "A visual storytelling experiment told entirely without dialogue. Follows a student racing against an assignment deadline and a missed train—until subtle glitches reveal someone has been bending time.",
    stats: ["No Dialogue", "Visual Storytelling", "Time-Bending"],
  },
  {
    id: "pixly",
    title: "Pixly",
    subtitle:
      "We capture memories. We capture moments. We capture stories. We shoot and we edit.",
    category: "Visual Production",
    badge: "Photo & Video",
    handNote: "shoot + edit magic",
    palette: {
      bg: "#15803D",
      fg: "#FAF7F2",
      accent: "#FEF3C7",
    },
    details:
      "Pixly is our lens-first creative collective focused on capturing real energy—from candid portraits and event stories to crisp post-production edits.",
    stats: ["Cinematography", "Photography", "Post-Production"],
  },
  {
    id: "a-curious-mind",
    title: "A Curious Mind",
    subtitle: "My weekly self-growth podcast, with 20+ episodes.",
    category: "Podcast",
    badge: "Audio · 20+ Episodes",
    handNote: "every sunday!",
    palette: {
      bg: "#6D28D9",
      fg: "#FAF7F2",
      accent: "#FEF08A",
    },
    details:
      "A weekly audio journal and conversation space exploring mindset, creative habits, learning in public, and growing through making.",
    stats: ["20+ Episodes", "Every Sunday", "Self-Growth"],
  },
  {
    id: "immortal-dead",
    title: "Immortal Dead",
    subtitle:
      "My gaming YouTube channel, with 730+ self-edited videos and 1.24K subscribers.",
    category: "YouTube Channel",
    badge: "730+ Videos · 1.24K Subs",
    handNote: "730+ edits taught me pacing!",
    palette: {
      bg: "#231F20",
      fg: "#FAF7F2",
      accent: "#4ADE80",
    },
    details:
      "Where I fell in love with editing, pacing, thumbnails, and internet culture. Over 730 self-edited uploads and a community of 1.24K+ subscribers.",
    stats: ["730+ Videos", "1.24K Subscribers", "Self-Edited"],
  },
];

export const THINGS_IM_LEARNING: LearningItem[] = [
  {
    id: "camera",
    title: "Being on camera",
    description:
      "I’ve started sharing my creator journey on Reels and Shorts.",
    doodle: "rec ●",
    accentColor: "#1D4ED8",
  },
  {
    id: "ai-upskill",
    title: "Using AI to upskill",
    description: "I’m learning to use AI to make my work better.",
    doodle: "2x curiosity",
    accentColor: "#7C3AED",
  },
  {
    id: "baking",
    title: "Baking",
    description: "(It’s really important because I love dessert.)",
    doodle: "brownie lab!",
    accentColor: "#92400E",
  },
  {
    id: "next-up",
    title: "Next up",
    description: "Maybe the flute, then maybe building something.",
    doodle: "stay tuned ↗",
    accentColor: "#15803D",
  },
];

export const THINGS_FOR_FUN: FunItem[] = [
  {
    id: "gaming",
    label: "Gaming",
    description: "Pokémon GO and more.",
    tag: "LVL UP",
    accentColor: "#15803D",
  },
  {
    id: "travel",
    label: "Travel",
    description: "Beautiful places, nature, peace and good company.",
    tag: "ROAM",
    accentColor: "#1D4ED8",
  },
  {
    id: "photography",
    label: "Photography",
    description:
      "One of my photos was featured in my university newsletter.",
    tag: "FEATURED",
    accentColor: "#7C3AED",
  },
  {
    id: "workout",
    label: "Workout",
    description: "Cause why not!",
    tag: "ENERGY",
    accentColor: "#B45309",
  },
];

export const ACTIVE_SIDE_QUESTS: SideQuestItem[] = [
  {
    id: "astro-timelapse",
    title:
      "Capture a crisp astro time-lapse of the stars gliding smoothly across the cosmos.",
    status: "active",
    note: "clear skies + tripod ready",
  },
];

export const COMPLETED_SIDE_QUESTS: SideQuestItem[] = [
  {
    id: "mirror-cube",
    title: "Solved a mirror cube blindfolded",
    status: "completed",
    note: "pure muscle memory!",
  },
];

export const ABOUT_COPY = {
  paragraphs: [
    "I have a BMS in Marketing (2026) and a habit of getting curious about new things. I’ve been a senior member of my junior college management committee and part of the arts committee in degree college.",
    "I don’t work just for the sake of working. I work to learn, to live fully, and to enjoy the project while I’m in it.",
  ],
  wouldLoveToTry: [
    "A podcast recorded on treks, in long conversations with locals.",
    "A travel series about India’s underrated, culturally rich places.",
  ],
  cta: "Want to try one with me?",
};

export const SURPRISE_PROMPTS = [
  "Fun fact: 730+ gaming videos taught me more about pacing than any textbook.",
  "Current obsession: perfecting fudgy brownies between Figma & film edits.",
  "Secret flex: I once solved a mirror cube completely blindfolded.",
  "Dream side quest: an astro time-lapse under zero-light-pollution skies.",
];

export const SAY_HI_LINKS = [
  { label: "Email", href: "mailto:siddhansh.chheda@gmail.com" },
  {
    label: "WhatsApp",
    href: "https://wa.me/918898868999?text=Hey%20Siddh%2C%20I%20just%20visited%20your%20portfolio%20and%20would%20love%20to%20connect!",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/siddhansh-chheda-306593326/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/iamsiddhansh?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@iamsiddhansh?sub_confirmation=1",
  },
];
