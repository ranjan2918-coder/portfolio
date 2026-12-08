// ─────────────────────────────────────────────────────────────────────────────
// portfolio.ts — Authentic portfolio content grounded in Ranjan S.'s resume
// and implemented engineering projects.
// ─────────────────────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  tagline: string;
  overview: string;
  challenge: string;
  objective: string;
  contribution: string;
  techJustification: { tech: string; reason: string }[];
  architecture: { title: string; desc: string }[];
  workflow: string[];
  challengesAndSolutions: { challenge: string; solution: string }[];
  verifiedScope: { label: string; value: string }[];
  applications: string[];
  limitationsAndFuture: string[];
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
  caseStudy: CaseStudy;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  skills: string[];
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

export interface Competition {
  title: string;
  role: string;
  category: string;
  year: string;
  project: string;
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ─── HERO ────────────────────────────────────────────────────────────────────

export const hero = {
  name: "Ranjan S.",
  headline: "Building Ideas Into Intelligent Systems.",
  roles: [
    "AI & ML Engineering Student",
    "Full-Stack Developer",
    "Edge IoT Enthusiast",
  ],
  positioning:
    "AI & ML Engineering Student · Full-Stack Developer · Edge IoT Enthusiast",
  intro:
    "I build practical software and intelligent systems by combining machine learning, full-stack development, and embedded technologies to solve real-world problems.",
  educationLine:
    "B.E. Artificial Intelligence and Machine Learning · Sri Eshwar College of Engineering, Coimbatore (2025–2029)",
  availability: "Available for AI/ML, Full-Stack & Edge IoT Internships",
  ctaPrimary: { label: "View Projects", href: "#projects" },
  ctaSecondary: {
    label: "View Resume",
    href: "https://drive.google.com/file/d/1Oj4elE2wZOXT5FC-MLqR6M-D2zJ-BWL7/view?usp=sharing",
  },
};

// ─── EDUCATION ──────────────────────────────────────────────────────────────

export const education: Education[] = [
  {
    degree: "B.E. in Artificial Intelligence and Machine Learning",
    institution: "Sri Eshwar College of Engineering, Coimbatore",
    period: "2025 – 2029",
    detail: "CGPA: 8.12 (up to 3rd semester)",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Bharathi Matric Higher Secondary School",
    period: "2023 – 2025",
    detail: "82.3%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Bharathi Matric Higher Secondary School",
    period: "2022 – 2023",
    detail: "75.2%",
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "c-track",
    title: "C-TRACK: Smart Edge Carbon Intelligence",
    year: "2026",
    problem:
      "Industrial manufacturing plants lack granular, machine-level visibility into energy consumption, resulting in undetected idle waste and unquantified carbon emissions.",
    solution:
      "An IoT edge system that monitors machine-level energy consumption using an ESP32 over RS-485 and Modbus, applying K-Means clustering to classify operating patterns and quantify carbon footprints.",
    stack: [
      "Python",
      "ESP32",
      "RS-485",
      "Modbus",
      "K-Means Clustering",
      "IoT",
    ],
    github: "https://github.com/ranjan2918-coder/carbon-footprint",
    liveDemo: "#",
    featured: true,
    caseStudy: {
      tagline:
        "Machine-level industrial energy telemetry and unsupervised clustering for carbon footprint visibility.",
      overview:
        "C-TRACK is an edge-oriented IoT energy monitoring system built to give small and mid-sized industrial floors machine-by-machine power visibility instead of a single end-of-month facility utility bill.",
      challenge:
        "Manufacturing facilities often rely on consolidated facility-level meters that hide which specific motors or machines are running idle, drawing abnormal load, or driving disproportionate carbon output.",
      objective:
        "Design a low-cost microcontroller telemetry bridge over standard industrial buses (RS-485 / Modbus) and apply unsupervised machine learning to segment machine usage patterns and estimate per-machine carbon emissions.",
      contribution:
        "Designed the end-to-end data pipeline from ESP32 Modbus register polling to Python K-Means clustering and emission estimation logic for actionable energy-saving insights.",
      techJustification: [
        {
          tech: "ESP32",
          reason:
            "Low-cost dual-core Wi-Fi microcontroller capable of polling industrial meters and streaming telemetry reliably on shop floors.",
        },
        {
          tech: "RS-485 & Modbus",
          reason:
            "Standard noise-resistant differential bus protocol widely supported by industrial multifunction energy meters.",
        },
        {
          tech: "Python & Scikit-Learn (K-Means)",
          reason:
            "Unsupervised clustering groups machine telemetry into operational states without requiring pre-labeled industrial datasets.",
        },
      ],
      architecture: [
        {
          title: "1. Industrial Meter Layer",
          desc: "Multifunction energy meters capture machine-level electrical parameters at the point of load.",
        },
        {
          title: "2. ESP32 Edge Gateway",
          desc: "ESP32 polls meter registers over RS-485 Modbus and transmits structured energy readings.",
        },
        {
          title: "3. K-Means Pattern Classifier",
          desc: "Python pipeline clusters machine load profiles to separate idle, normal, and high-consumption states.",
        },
        {
          title: "4. Carbon Footprint Estimator",
          desc: "Converts segmented energy readings into estimated carbon footprint outputs to highlight reduction targets.",
        },
      ],
      workflow: [
        "Poll electrical load registers from industrial energy meters via RS-485 Modbus using the ESP32.",
        "Forward structured machine telemetry records to the Python processing pipeline.",
        "Normalize load features and run K-Means clustering to categorize each machine's operating pattern.",
        "Calculate estimated carbon emissions per machine cluster and surface inefficient runtimes.",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Industrial environments introduce electrical noise over long cable runs between meters and microcontrollers.",
          solution:
            "Used differential RS-485 signaling paired with Modbus framing to preserve telemetry integrity.",
        },
        {
          challenge:
            "Labeled operational datasets for individual factory machines are rarely available up front.",
          solution:
            "Applied unsupervised K-Means clustering so baseline operating regimes emerge directly from raw meter readings.",
        },
      ],
      verifiedScope: [
        { label: "Field Bus", value: "RS-485 / Modbus" },
        { label: "Edge Node", value: "ESP32 Microcontroller" },
        { label: "ML Method", value: "K-Means Clustering" },
        { label: "Output", value: "Usage Clusters & CO₂ Estimate" },
      ],
      applications: [
        "Small and medium-scale manufacturing workshops tracking per-machine electricity usage.",
        "Plant energy audits identifying prolonged machine idling and off-shift energy waste.",
        "Operational carbon footprint reporting across segmented factory equipment.",
      ],
      limitationsAndFuture: [
        "The system currently clusters recorded load signatures; adding anomaly alerts for sudden power spikes is planned.",
        "Future iterations can incorporate local Edge AI buffering on a Raspberry Pi or Jetson Nano for intermittent Wi-Fi connectivity.",
      ],
    },
  },
  {
    id: "scheme-sathi",
    title: "Scheme Sathi - AI",
    year: "2026",
    problem:
      "Eligible citizens often struggle to identify and apply for government welfare schemes due to fragmented portals, complex eligibility rules, and language barriers.",
    solution:
      "A multilingual AI platform that helps citizens discover and apply for eligible government welfare schemes through accessible regional-language interaction.",
    stack: ["Node.js", "Next.js", "React.js", "Multilingual AI"],
    github: "https://github.com/ranjan2918-coder",
    liveDemo: "#",
    featured: true,
    caseStudy: {
      tagline:
        "Multilingual AI discovery platform simplifying welfare scheme eligibility and access for citizens.",
      overview:
        "Scheme Sathi is a web platform built to bridge the gap between complex government welfare documentation and everyday citizens by enabling regional-language discovery and guided scheme matching.",
      challenge:
        "Central and state welfare portals typically publish dense policy PDFs in English or formal bureaucratic text, preventing rural and non-technical citizens from knowing which schemes they qualify for.",
      objective:
        "Build an intuitive full-stack web experience where citizens can interact in regional languages, evaluate their eligibility against structured criteria, and receive clear steps to claim benefits.",
      contribution:
        "Built the full-stack Next.js, React.js, and Node.js application flow, eligibility-matching structure, and regional-language user journey tailored for first-time digital users.",
      techJustification: [
        {
          tech: "Next.js & React.js",
          reason:
            "Provides fast server-rendered delivery and modular UI components suited for accessible mobile and desktop browsing.",
        },
        {
          tech: "Node.js",
          reason:
            "Handles backend routing, eligibility matching requests, and API orchestration in a unified JavaScript stack.",
        },
        {
          tech: "Multilingual AI",
          reason:
            "Lowers language and literacy barriers by translating policy criteria into understandable regional-language guidance.",
        },
      ],
      architecture: [
        {
          title: "1. Multilingual Interface",
          desc: "Next.js and React frontend presenting simplified regional-language navigation and guided prompts.",
        },
        {
          title: "2. Query & Profile Intake",
          desc: "Captures essential citizen parameters such as age, occupation, and category without cluttered forms.",
        },
        {
          title: "3. Eligibility Matching Service",
          desc: "Node.js service evaluates citizen criteria against structured scheme rules and policy requirements.",
        },
        {
          title: "4. Claim Guidance Output",
          desc: "Presents matched schemes along with clear eligibility reasons and required application steps.",
        },
      ],
      workflow: [
        "User selects a preferred regional language and enters basic demographic or query details.",
        "Frontend sends the structured query to the Node.js eligibility handler.",
        "Matching logic filters applicable central and state welfare schemes.",
        "Matched entitlements and plain-language application instructions are displayed clearly.",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Policy eligibility documents vary widely in structure and contain dense legal wording.",
          solution:
            "Normalized scheme criteria into structured eligibility attributes paired with simplified regional summaries.",
        },
        {
          challenge:
            "Multi-page government forms intimidate first-time internet users.",
          solution:
            "Designed a clean, step-by-step discovery workflow focused on plain language and low cognitive load.",
        },
      ],
      verifiedScope: [
        { label: "Frontend", value: "Next.js & React.js" },
        { label: "Backend", value: "Node.js" },
        { label: "Interaction", value: "Multilingual AI Guidance" },
        { label: "Primary Goal", value: "Welfare Eligibility Discovery" },
      ],
      applications: [
        "Citizens checking eligibility for central and state welfare programs without intermediaries.",
        "Community service centers assisting regional-language applicants.",
      ],
      limitationsAndFuture: [
        "The scheme knowledge base requires periodic updates; automating policy ingestion will keep eligibility rules synchronized.",
        "Adding voice-guided form filling and offline-friendly progressive web support would further improve access in low-connectivity areas.",
      ],
    },
  },
  {
    id: "voiceforjustice",
    title: "VoiceForJustice - AI",
    year: "2026",
    problem:
      "Daily-wage workers experiencing unpaid wages or workplace violations face literacy barriers and complex paperwork when trying to file formal grievances.",
    solution:
      "A voice- and text-based wage grievance platform featuring contractor and site validation, complaint ID verification, witness management, and geo-tagged evidence capture.",
    stack: ["Node.js", "React.js", "Bhashini Speech-to-Text"],
    github: "https://github.com/ranjan2918-coder/VoiceForJustice---AI",
    liveDemo: "#",
    featured: true,
    caseStudy: {
      tagline:
        "Voice- and text-based wage complaint platform with site validation, witness management, and geo-tagged evidence.",
      overview:
        "VoiceForJustice - AI is an accessible grievance reporting platform that lets daily-wage workers submit complaints via spoken voice or text while capturing structured evidence for accountability.",
      challenge:
        "Informal workers frequently lack written contracts, struggle with text-heavy complaint forms, and have no structured way to tie site locations, contractor details, or witnesses to a wage dispute.",
      objective:
        "Create a dual voice- and text-input grievance workflow integrating regional speech recognition, contractor/site validation, complaint ID verification, witness logging, and geo-tagged evidence.",
      contribution:
        "Implemented the React.js frontend and Node.js backend workflows supporting voice/text grievance intake, contractor and site validation, witness management, complaint ID generation, and geo-tagged evidence capture.",
      techJustification: [
        {
          tech: "Bhashini Speech-to-Text",
          reason:
            "Enables workers to describe wage complaints in spoken regional languages rather than typing formal text.",
        },
        {
          tech: "React.js",
          reason:
            "Delivers a responsive, guided complaint submission UI with clear step indicators for audio, evidence, and witness capture.",
        },
        {
          tech: "Node.js",
          reason:
            "Manages complaint ID verification, contractor/site validation records, and evidence metadata.",
        },
      ],
      architecture: [
        {
          title: "1. Voice & Text Intake",
          desc: "React.js interface accepts spoken grievances (transcribed via Bhashini STT) alongside optional text input.",
        },
        {
          title: "2. Contractor & Site Validation",
          desc: "Backend validates contractor details and links the grievance to the corresponding worksite record.",
        },
        {
          title: "3. Evidence & Witness Module",
          desc: "Attaches geo-tagged media evidence and witness details directly to the complaint record.",
        },
        {
          title: "4. Complaint ID Verification",
          desc: "Issues a verifiable complaint ID enabling transparent grievance lookup and status tracking.",
        },
      ],
      workflow: [
        "Worker records a spoken complaint (or enters text) describing the wage or site issue.",
        "Speech is converted into structured grievance text via Bhashini Speech-to-Text.",
        "Contractor and worksite details are validated and paired with witness logs and geo-tagged evidence.",
        "System persists the structured dossier and assigns a verifiable Complaint ID for follow-up.",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "Workers may not be able to read or fill long English legal forms.",
          solution:
            "Provided dual voice-first and text intake backed by regional Speech-to-Text transcription.",
        },
        {
          challenge:
            "Verbal complaints alone often lack verifiable proof of worksite presence or witnesses.",
          solution:
            "Built integrated geo-tagged evidence capture, contractor/site validation, and structured witness management.",
        },
      ],
      verifiedScope: [
        { label: "Input Modes", value: "Voice (Bhashini STT) & Text" },
        { label: "Validation", value: "Contractor, Site & Complaint ID" },
        { label: "Evidence", value: "Geo-Tagged Media & Witnesses" },
        { label: "Stack", value: "React.js & Node.js" },
      ],
      applications: [
        "Construction and daily-wage labor grievance reporting and wage-dispute documentation.",
        "Legal-aid clinics and worker advocacy groups collecting structured, geo-tagged case records.",
      ],
      limitationsAndFuture: [
        "Background noise on active construction sites can affect transcription accuracy; adding audio noise-filtering pre-processing is planned.",
        "Adding direct SMS or IVR status notifications would better serve workers without regular smartphone access.",
      ],
    },
  },
];

// ─── SKILLS MATRIX (Grounded in Resume & Verified Implementation) ───────────

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    code: "A",
    title: "Programming Languages",
    skills: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript"],
  },
  {
    id: "ai-ml",
    code: "B",
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "YOLOv8",
      "Scikit-Learn",
      "LangGraph",
      "NumPy",
      "Pandas",
      "NLTK",
      "OpenCV",
      "K-Means Clustering",
    ],
  },
  {
    id: "web",
    code: "C",
    title: "Web & Application Development",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "FastAPI",
    ],
  },
  {
    id: "databases",
    code: "D",
    title: "Databases & Data Management",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "SQLite"],
  },
  {
    id: "tools",
    code: "E",
    title: "Tools & Development Platforms",
    skills: ["Git", "GitHub", "VS Code", "PyCharm", "Eclipse"],
  },
  {
    id: "edge",
    code: "F",
    title: "Edge Computing & Embedded Systems",
    skills: [
      "ESP32",
      "IoT",
      "RS-485",
      "Modbus",
      "Raspberry Pi",
      "Jetson Nano",
      "Bhashini STT",
    ],
  },
];

// ─── COMPETITIONS ────────────────────────────────────────────────────────────

export const competitions: Competition[] = [
  {
    title: "IEEE TechSphere 2026",
    role: "1st Runner-Up",
    category: "Million-Dollar Startup Idea · National Level",
    year: "2026",
    project: "C-TRACK",
  },
  {
    title: "Freshathon at SECE",
    role: "1st Place Winner",
    category: "Sri Eshwar College of Engineering",
    year: "2026",
    project: "Scheme Sathi",
  },
  {
    title: "Drestein '26",
    role: "Top 4 Finalist & ₹5,000 Consolation Prize",
    category: "Software Development · AI for Humanity Track",
    year: "2026",
    project: "VoiceForJustice-AI",
  },
  {
    title: "Barath Academix CodeQuest",
    role: "Shortlisted for Final Round",
    category: "Competitive Programming Contest",
    year: "2026",
    project: "DSA & Algorithms",
  },
];

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    title: "Advanced Diploma in Python Programming [ADPP]",
    issuer: "CSC",
    year: "2025",
  },
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    year: "2026",
  },
  {
    title: "SQL - Intermediate",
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

// ─── CONTACT ─────────────────────────────────────────────────────────────────

export const contact = {
  email: "ranjansadha2918@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/ranjan-s-639a72394",
  github: "https://github.com/ranjan2918-coder",
  formAction: "https://formsubmit.co/ranjansadha2918@gmail.com",
};

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const seo = {
  title: "Ranjan S. | AI & ML Engineer | Full-Stack & Edge IoT Developer",
  description:
    "Engineering portfolio of Ranjan S., B.E. AI & ML student building practical machine learning systems, full-stack web applications, and edge IoT hardware solutions.",
  url: "https://ranjan-portfolio.vercel.app",
  ogImage: "/og-image.png",
};
