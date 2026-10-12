// ─────────────────────────────────────────────────────────────────────────────
// portfolio.ts — All site content lives here. Edit text without touching components.
// ─────────────────────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // lucide-react icon name
}

export interface Project {
  id: string;
  title: string;
  year: string;
  problem: string;
  solution: string;
  stack: string[];
  github: string;
  liveDemo: string;
  featured: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface CodingProfile {
  platform: string;
  username: string;
  rating?: string;
  url: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ─── HERO ────────────────────────────────────────────────────────────────────

export const hero = {
  name: "Ranjan S",
  headline: "AI/ML Engineer building voice-first tech for Bharat",
  intro:
    "Second-year AI & ML student at Sri Eshwar College of Engineering, passionate about building practical, India-focused technology — from multilingual welfare-scheme discovery to voice-powered wage-complaint systems — that creates real-world impact for underserved communities.",
  ctaPrimary: { label: "View Projects", href: "#projects" },
  ctaSecondary: {
    label: "Download Resume",
    href: "/resume.pdf", // TODO: place your resume at public/resume.pdf
  },
};

// ─── ABOUT / EDUCATION ──────────────────────────────────────────────────────

export const about = {
  bio: "I'm Ranjan — an AI & ML undergraduate who believes technology should serve everyone, not just the connected few. I focus on voice-first, multilingual, and accessible tools that help underserved Indians navigate bureaucracy, access justice, and claim their rights. When I'm not building projects, I'm sharpening my problem-solving skills on LeetCode and CodeChef.",
};

export const education: Education[] = [
  {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "Sri Eshwar College of Engineering",
    period: "2025 – 2029",
    detail: "CGPA: 8.12 (up to 3rd semester)",
  },
  {
    degree: "HSC (Higher Secondary Certificate)",
    institution: "Bharathi Matric Higher Secondary School",
    period: "2025",
    detail: "82.3%",
  },
  {
    degree: "SSLC (Secondary School Leaving Certificate)",
    institution: "Bharathi Matric Higher Secondary School",
    period: "2023",
    detail: "75.2%",
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "voiceforjustice",
    title: "VoiceForJustice-AI",
    year: "2026",
    problem:
      "Migrant and daily-wage workers in India often face wage theft but lack the digital literacy or language skills to file formal complaints online.",
    solution:
      "A voice- and text-based wage complaint platform with contractor/site validation, complaint ID verification, witness management, and geo-tagged evidence capture — making justice accessible through speech.",
    stack: ["Node.js", "React.js"],
    github: "#", // TODO: add GitHub URL
    liveDemo: "#", // TODO: add live demo URL
    featured: true,
  },
  {
    id: "scheme-sathi",
    title: "Scheme Sathi – AI",
    year: "2026",
    problem:
      "Millions of eligible Indians miss out on government welfare schemes because scheme information is scattered, jargon-heavy, and available only in English.",
    solution:
      "An AI-driven multilingual platform that helps citizens discover and claim government welfare schemes they are eligible for, using conversational AI in regional languages.",
    stack: ["Node.js", "Next.js", "React.js"],
    github: "#", // TODO: add GitHub URL
    liveDemo: "#", // TODO: add live demo URL
    featured: true,
  },
  {
    id: "sentiment-analysis",
    title: "Online Movie Review Sentiment Analysis",
    year: "2026",
    problem:
      "Manually analyzing thousands of movie reviews to gauge audience sentiment is time-consuming and impractical for content creators and platforms.",
    solution:
      "An NLP-based analyzer that predicts sentiment from user reviews and presents insights through interactive visualizations, enabling data-driven content decisions.",
    stack: ["Python", "NLTK", "Pandas", "Scikit-Learn"],
    github: "#", // TODO: add GitHub URL
    liveDemo: "#", // TODO: add live demo URL
    featured: true,
  },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["C", "C++", "Python", "Java", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
  {
    category: "ML & AI Frameworks",
    skills: [
      "Scikit-Learn",
      "NumPy",
      "Pandas",
      "NLTK",
      "YOLOv8",
      "OpenCV",
      "LangGraph",
      "Prompt Engineering",
    ],
  },
  {
    category: "ML Concepts",
    skills: [
      "Supervised Learning",
      "NLP",
      "Computer Vision",
      "Model Evaluation",
      "Feature Engineering",
    ],
  },
  {
    category: "ML Algorithms",
    skills: [
      "Logistic Regression",
      "Decision Trees",
      "Random Forest",
      "K-Means",
      "Regression Analysis",
    ],
  },
  {
    category: "Deployment",
    skills: [
      "FastAPI",
      "Edge AI (Raspberry Pi / Jetson Nano)",
      "Speech-to-Text (Bhashini STT)",
    ],
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB", "SQLite", "PostgreSQL"],
  },
  {
    category: "Tools",
    skills: ["GitHub", "VS Code", "PyCharm", "Eclipse"],
  },
];

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    title: "1st Runner-Up — IEEE TechSphere 2026",
    description: "Million Dollar Startup Idea category",
    icon: "Trophy",
  },
  {
    title: "Top 4 — Drestein '26",
    description:
      "Software Development, AI for Humanity track — ₹5,000 consolation prize",
    icon: "Medal",
  },
  {
    title: "1st Place — Freshathon at SECE",
    description: "Won the freshman hackathon at Sri Eshwar College of Engineering",
    icon: "Award",
  },
  {
    title: "Finalist — Barath Academix CodeQuest",
    description: "Shortlisted for the final round of the coding competition",
    icon: "Target",
  },
  {
    title: "Competitive Programming",
    description: "LeetCode rating 1270 · CodeChef rating 1234",
    icon: "Code",
  },
];

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    title: "Advanced Diploma in Python Programming (ADPP)",
    issuer: "CSC",
    year: "2025",
  },
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    year: "2026",
  },
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    year: "2026",
  },
  {
    title: "Web Application Technologies",
    issuer: "Coursera",
    year: "2026",
  },
  {
    title: "Introduction to Deep Learning",
    issuer: "Great Learning",
    year: "2026",
  },
];

// ─── CODING PROFILES ─────────────────────────────────────────────────────────

export const codingProfiles: CodingProfile[] = [
  {
    platform: "LeetCode",
    username: "Ranjan-2918",
    rating: "1270",
    url: "https://leetcode.com/u/Ranjan-2918",
    icon: "Code",
  },
  {
    platform: "CodeChef",
    username: "ranjan2918",
    rating: "1234",
    url: "https://www.codechef.com/users/ranjan2918",
    icon: "ChefHat",
  },
  {
    platform: "HackerRank",
    username: "ranjansadha2918",
    url: "https://www.hackerrank.com/profile/ranjansadha2918",
    icon: "Terminal",
  },
  {
    platform: "GitHub",
    username: "ranjan2918-coder",
    url: "https://github.com/ranjan2918-coder",
    icon: "Github",
  },
];

// ─── SOCIAL / CONTACT ────────────────────────────────────────────────────────

export const contact = {
  email: "ranjan.s2025aiml@sece.ac.in",
  phone: "+91 8610598216",
  linkedin: "https://www.linkedin.com/in/ranjan-s-639a72394",
  github: "https://github.com/ranjan2918-coder",
  // TODO: Replace with your Formspree endpoint or other form handler
  formAction: "https://formspree.io/f/YOUR_FORM_ID",
};

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const seo = {
  title: "Ranjan S — AI/ML Engineer | Portfolio",
  description:
    "Portfolio of Ranjan S, an AI & ML engineering student building voice-first, multilingual, and accessible technology for India's underserved communities.",
  url: "https://ranjan-portfolio.vercel.app", // TODO: update after deploy
  ogImage: "/og-image.png", // TODO: generate or add OG image at public/og-image.png
};
