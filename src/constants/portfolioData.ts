export type SkillCategory = {
  title: string;
  /** Text in brackets is shown as a small note, e.g. "JavaScript (ES6+)". */
  items: string[];
  /** Skills you're still learning — shown with an "in training" style. */
  learning?: boolean;
};

export type Project = {
  title: string;
  category: "fullstack" | "frontend" | "ai";
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  description: string;
  kind: "work" | "education";
};

export const navLinks = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Get in Touch",
] as const;

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Redux",
      "Context API",
      "HTML5",
      "CSS3",
      "SCSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "JWT Authentication",
      "WebSockets",
      "Cron Jobs",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "SQL", "MongoDB"],
  },
  {
    title: "Programming",
    items: ["JavaScript", "TypeScript", "Python (Foundational Knowledge)"],
  },
  {
    title: "Testing",
    items: ["Jest", "React Testing Library", "Unit Testing", "Debugging"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Linux", "Microsoft Azure Fundamentals"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Agile Development", "Webpack Module Federation"],
  },
  {
    title: "Currently Learning",
    items: ["Python", "FastAPI"],
    learning: true,
  },
];

/**
 * Core stack shown on the animated orbit in the Skills section,
 * from the inner ring to the outer ring (short labels work best here).
 */
export const coreStackOrbit: string[][] = [
  ["React.js", "Next.js", "JavaScript", "TypeScript", "Redux", "Tailwind CSS"],
  ["Node.js", "Express.js", "GraphQL", "PostgreSQL", "MongoDB", "JWT"],
  ["AWS", "Azure", "Docker", "Linux", "Git", "Jest", "Webpack"],
];

export const projects: Project[] = [
  {
    title: "Tic Tac Toe",
    category: "frontend",
    description:
      "Classic 3x3 strategy game with clean UI, turn tracking, and winner detection.",
    tech: ["JavaScript", "HTML", "CSS"],
    image:
      "https://images.unsplash.com/photo-1632501641765-e568d28b0015?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Asrumochan/tictactoe",
    demo: "https://tictactoe-mu-ruddy.vercel.app/",
  },
  {
    title: "Rock Paper Scissors",
    category: "frontend",
    description:
      "Interactive hand game with instant results, score updates, and smooth gameplay.",
    tech: ["JavaScript", "HTML", "CSS"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Asrumochan/rock_paper_scissors",
    demo: "https://rock-paper-scissors-olive-five.vercel.app/",
  },
  {
    title: "Game Hub",
    category: "frontend",
    description:
      "A centralized arcade-style hub that brings multiple mini-games into one React app.",
    tech: ["React", "Vite", "JavaScript"],
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Asrumochan/game-hub",
    demo: "https://asrumochan.github.io/game-hub/",
  },
  {
    title: "Mutant's Gym",
    category: "frontend",
    description:
      "Modern fitness website with responsive sections, smooth navigation, and clean branding.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Asrumochan/BS_NAVBAR",
    demo: "https://bs-navbar.vercel.app/",
  },
  {
    title: "E-Commerce",
    category: "frontend",
    description:
      "Responsive commerce experience with product discovery and smooth checkout.",
    tech: ["React", "TypeScript", "REST API"],
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/",
    demo: "https://asrumochan.github.io/E-commerce/",
  },
  {
    title: "AI Chat App",
    category: "ai",
    description:
      "Context-aware chat UI with token streaming and conversation persistence.",
    tech: ["React", "Node.js", "OpenAI API"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/",
    demo: "https://example.com",
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "Apr 2025 – Present",
    role: "Senior Software Developer",
    org: "Cognizant",
    description:
      "Building and enhancing enterprise React applications, developing scalable frontend solutions, integrating REST APIs, and contributing to cloud-native deployments and AI-assisted development workflows.",
    kind: "work",
  },
  {
    period: "May 2022 – Mar 2025",
    role: "Full Stack Developer",
    org: "Cognizant",
    description:
      "Developed full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Built reusable UI components, developed REST APIs, optimized application performance, and collaborated with cross-functional teams to deliver enterprise solutions.",
    kind: "work",
  },
  {
    period: "Jan 2022 – Mar 2022",
    role: "Web Development Trainee",
    org: "Cognizant",
    description:
      "Built a strong foundation in web development by creating small-scale applications with HTML, CSS, JavaScript, and React. Focused on responsive design, reusable components, API integration, and modern frontend development best practices.",
    kind: "work",
  },
  {
    period: "2022",
    role: "B.Tech in Electrical Engineering",
    org: "Veer Surendra Sai University of Technology (VSSUT), Burla",
    description:
      "Graduated with an 7.64 CGPA, building a strong foundation in analytical thinking, software development, and problem-solving.",
    kind: "education",
  },
];

export const blogPosts = [
  {
    title: "Scaling MERN APIs for Remote Teams",
    date: "2026-06-18",
    excerpt:
      "A practical guide to resilient Express services and distributed collaboration.",
    url: "#",
  },
  {
    title: "React Performance Patterns That Actually Matter",
    date: "2026-05-03",
    excerpt:
      "How to reduce renders and improve perceived speed in production apps.",
    url: "#",
  },
  {
    title: "From Feature Delivery to Product Thinking",
    date: "2026-02-11",
    excerpt:
      "How senior developers drive better outcomes beyond writing clean code.",
    url: "#",
  },
];

export const profile = {
  name: "ASRUMOCHAN PARIDA",
  role: "Full Stack Developer",
  subtitle:
    "Building scalable web applications with React, Next.js, Node.js, GraphQL, PostgreSQL and MongoDB, shipped on AWS for global teams. I focus on clean architecture, performance, and user-first product delivery.",
  years: "4+",
  email: "asrumochanparida99@gmail.com",
  linkedin: "https://www.linkedin.com/in/asrumochan-parida-9975361a5/",
  github: "https://github.com/Asrumochan",
  mobile: "6370622566",
  resume: "#",
  location: "Remote",
  githubUsername: "Asrumochan",
};
