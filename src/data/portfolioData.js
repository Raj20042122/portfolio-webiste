import eventviewzImg from "../Assets/Projects/eventviewz.png";
import umsImg from "../Assets/Projects/ums.png";
import chatbotImg from "../Assets/Projects/chatbot.png";
import portfolioImg from "../Assets/Projects/portfolio.png";

export const PROFILE = {
  name: "Raj",
  fullName: "Raj",
  location: "India · IST",
  educationTag: "B.Tech Computer Science Engineering '27",
  status: "Available for Software Engineering & DevOps roles",
  email: "pratushraj875@gmail.com",
  phone: "+91 99XXXXXX41",
  githubUsername: "Raj20042122",
  githubUrl: "https://github.com/Raj20042122",
  linkedinUrl: "https://www.linkedin.com/in/pratush-raj/",
  roles: [
    "Backend Engineering / APIs / Microservices",
    "React.js & Full-Stack Engineering",
    "Cloud Infrastructure & AWS",
    "DevOps & CI/CD Automation",
  ],
  heroSummary:
    "Final-year Computer Science student building responsive React.js apps, REST APIs with FastAPI and Node.js, and containerized deployments on AWS EC2 with Docker, Nginx, and GitHub Actions. Microsoft-certified in Azure administration and cloud security.",
  aboutParagraphs: [
    "I'm Pratush Raj, a final-year B.Tech Computer Science Engineering student at Lovely Professional University (2023–2027). My work focuses on front-end engineering with React.js, backed by structured REST APIs in FastAPI and Node.js and reliable Linux/container deployments.",
    "Across recent projects I've implemented database-level concurrency control with PostgreSQL, secured MERN services with JWT and Google OAuth, and automated builds and testing with Docker Compose, Nginx, AWS EC2, and GitHub Actions. Outside coursework, I co-founded EventViewz (5,000+ users), solved 150+ C++ DSA problems, hold two Microsoft Azure certifications, and serve as a Google Student Ambassador for Google Gemini.",
  ],
  focusAreas: [
    {
      index: "01",
      title: "Backend & APIs",
      description: "FastAPI, Node.js, Express, REST contracts, JWT auth, and transactional data safety.",
    },
    {
      index: "02",
      title: "Microservices",
      description: "Modular service separation, reverse proxy routing with Nginx, and stateless auth.",
    },
    {
      index: "03",
      title: "Cloud Infrastructure",
      description: "AWS EC2 hosting and Microsoft Azure administration & cloud security fundamentals.",
    },
    {
      index: "04",
      title: "DevOps & Automation",
      description: "Docker, Docker Compose, Linux environments, and GitHub Actions CI pipelines.",
    },
  ],
  quote: "Build systems that stay readable under pressure and reliable in production.",
};

export const HERO_ARCH_LAYERS = [
  {
    id: "client",
    name: "React.js",
    tech: "UI Layer",
    detail: "Responsive frontend interfaces, state management (Redux / Context API), and API integration.",
  },
  {
    id: "runtime",
    name: "FastAPI / Node.js",
    tech: "Backend Services",
    detail: "Modular application servers handling request validation, business logic, and auth.",
  },
  {
    id: "apis",
    name: "REST APIs",
    tech: "JWT · Validation",
    detail: "Protected user-specific routes, structured payloads, and database concurrency control.",
  },
  {
    id: "containers",
    name: "Docker / Nginx",
    tech: "Containers & Proxy",
    detail: "Docker Compose service orchestration fronted by Nginx reverse proxy routing.",
  },
  {
    id: "cloud",
    name: "AWS EC2",
    tech: "Deploy & CI/CD",
    detail: "Linux server deployment backed by GitHub Actions automated checks and image builds.",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    skills: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Redux & Context API", "Responsive Web Design"],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend Development",
    skills: ["REST APIs", "FastAPI", "Node.js", "Express.js", "JWT Authentication"],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    id: "cloud",
    index: "05",
    title: "Cloud & Infrastructure",
    skills: ["AWS", "AWS EC2", "Microsoft Azure", "Nginx", "Linux"],
  },
  {
    id: "devops",
    index: "06",
    title: "DevOps & Automation",
    skills: ["Docker", "Docker Compose", "GitHub Actions", "CI/CD"],
  },
  {
    id: "tools",
    index: "07",
    title: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

export const PROJECTS = [
  {
    id: "bus-booking",
    index: "01",
    category: "Cloud & DevOps",
    featured: true,
    title: "AUVORA — Bus Booking Platform",
    period: "Nov 2026",
    problem: "Preventing duplicate seat bookings under concurrent passenger requests.",
    description:
      "Full-stack booking system with trip search, interactive seat selection, passenger registration, PNR generation, and cancellations. Containerized with Docker Compose and Nginx, deployed on AWS EC2 with GitHub Actions CI.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React.js", "Docker", "Nginx", "AWS EC2", "GitHub Actions"],
    image: null,
    previewType: "bus-booking",
    imageAlt: "Bus Booking Platform seat selection and containerized deployment architecture preview",
    githubUrl: "https://github.com/Raj20042122/auvora-bus-booking-platform",
    liveUrl: "https://auvora-bus-booking-platform.vercel.app/",
  },
  {
    id: "eventviewz",
    index: "02",
    category: "Full-stack Development",
    featured: true,
    title: "EventViewz",
    period: "Aug 2025 – Jan 2026",
    problem: "Fragmented event discovery and manual registration across campus communities.",
    description:
      "Student-led platform co-founded to help students discover hackathons, workshops, and cultural programs while streamlining organizer workflows. Scaled to 5,000+ users, 10,000+ monthly visits, and 10+ live events.",
    tech: ["Web Platform", "Event Management", "Product Scaling", "Startup"],
    image: eventviewzImg,
    imageAlt: "EventViewz platform hero screenshot",
    githubUrl: null,
    liveUrl: "https://eventviewz.com/",
    note: "Private startup repository",
  },
  {
    id: "job-tracker",
    index: "03",
    category: "Backend Engineering",
    featured: true,
    title: "Job Application Tracker & ATS Analyzer",
    period: "Aug 2025",
    problem: "Keeping multi-stage job applications, notes, and resume feedback in one secure workflow.",
    description:
      "MERN stack tracker with resume analysis, a drag-and-drop Kanban board, real-time stage updates, filtering, and search. REST APIs secured with JWT authentication and Google OAuth.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Google OAuth"],
    image: null,
    previewType: "job-tracker",
    imageAlt: "Job Application Tracker Kanban pipeline mockup preview",
    githubUrl: "https://github.com/Raj20042122/Job_application_tracker",
    liveUrl: "https://job-application-tracker-seven-peach.vercel.app",
  },
  {
    id: "ums",
    index: "04",
    category: "Full-stack Development",
    featured: false,
    title: "UMS — University Management System",
    period: "2025",
    problem: "Consolidating attendance, daily timetables, announcements, and faculty leaves into one dashboard.",
    description:
      "Student-friendly academic dashboard built to simplify attendance tracking, daily schedules, and campus announcements with a clear responsive interface.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    image: umsImg,
    imageAlt: "University Management System attendance rings and timetable screenshot",
    githubUrl: "https://github.com/Raj20042122/Website-UMS",
    liveUrl: "https://website-ums.vercel.app/",
  },
  {
    id: "financial-chatbot",
    index: "05",
    category: "Full-stack Development",
    featured: false,
    title: "Financial Chatbot",
    period: "2025",
    problem: "Making personal expense awareness and budgeting approachable through conversation.",
    description:
      "Interactive conversational assistant interface helping users track spending, review budgeting questions, and stay focused on savings goals.",
    tech: ["HTML5", "CSS3", "JavaScript", "Conversational UI", "Vercel"],
    image: chatbotImg,
    imageAlt: "Financial Chatbot dark conversational interface screenshot",
    githubUrl: "https://github.com/Raj20042122/Website-ChatBot",
    liveUrl: "https://website-chat-bot-two.vercel.app/",
  },
  {
    id: "portfolio",
    index: "06",
    category: "Full-stack Development",
    featured: false,
    title: "raj.dev Portfolio",
    period: "Aug 2025 – Present",
    problem: "Presenting projects, architecture thinking, resume, and live GitHub activity cleanly for recruiters.",
    description:
      "Personal portfolio built with React, semantic HTML, responsive Midnight Navy + Electric Blue design system, live GitHub calendar/repo integration, and inline PDF resume preview.",
    tech: ["React.js", "React Router", "CSS Design System", "GitHub API"],
    image: portfolioImg,
    imageAlt: "Earlier version screenshot of Raj's personal portfolio website",
    githubUrl: "https://github.com/Raj20042122/portfolio-webiste",
    liveUrl: "https://portfolio-webiste-tau.vercel.app",
  },
];

export const ARCHITECTURE_SHOWCASE = [
  {
    id: "bus-booking-arch",
    title: "Bus Booking Platform — Concurrency & CI/CD",
    badge: "Nov 2026",
    flow: ["React.js", "Nginx Proxy", "FastAPI REST", "PostgreSQL Locks", "Docker Compose", "AWS EC2"],
    decisions: [
      {
        label: "Concurrency Control",
        text: "Used PostgreSQL database-level locking alongside FastAPI request validation so simultaneous seat selections cannot double-book the same seat.",
      },
      {
        label: "Containerized Runtime",
        text: "Packaged frontend, API, and reverse proxy services with Docker and Docker Compose behind Nginx on AWS EC2.",
      },
      {
        label: "CI Automation",
        text: "Configured GitHub Actions to run automated tests, code quality checks, and Docker image builds on code updates.",
      },
    ],
  },
  {
    id: "job-tracker-arch",
    title: "Job Application Tracker — Secure MERN Pipeline",
    badge: "Aug 2025",
    flow: ["React Kanban UI", "REST APIs", "JWT + Google OAuth", "Express.js", "MongoDB"],
    decisions: [
      {
        label: "Auth & Isolation",
        text: "Combined JWT authentication with Google OAuth to enforce protected, user-scoped routes for application data and resume analysis.",
      },
      {
        label: "Workflow State",
        text: "Designed drag-and-drop stage transitions synced through REST APIs with responsive filtering and search across application statuses.",
      },
      {
        label: "Data Modeling",
        text: "Stored per-user pipelines and analysis outputs cleanly in MongoDB to support fast updates across Kanban columns.",
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: "Aug 2025 – Jan 2026",
    role: "Co-Founder — EventViewz",
    organization: "Student-Led Startup",
    location: "Phagwara, Punjab",
    points: [
      "Co-founded and scaled a student-led event platform to 5,000+ users and 10,000+ monthly visits through user-feedback iteration.",
      "Directed 10+ campus events with 1,000+ attendees, coordinating cross-functional teams and real-time operations.",
    ],
  },
  {
    period: "Jun 2025 – Jul 2025",
    role: "Summer Training — Logic Building, Programming & DSA",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    points: [
      "Solved 150+ C++ problems across arrays, linked lists, trees, and dynamic programming.",
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: "2023 – 2027 (Expected)",
    role: "B.Tech — Computer Science and Engineering",
    organization: "Lovely Professional University",
    location: "Punjab, India",
    detail: "CGPA: 7.3",
  },
  {
    period: "2023",
    role: "Senior Secondary (PCM)",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "71%",
  },
  {
    period: "2021",
    role: "Secondary School",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "86%",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Certified: Cloud and AI Security Engineer Associate",
    issuer: "Microsoft",
    date: "Nov 2026",
    tag: "Cloud Security",
    tone: "primary",
  },
  {
    title: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    date: "May 2026",
    tag: "AZ-104",
    tone: "primary",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Google Student Ambassador (GSA) — Google Gemini",
    issuer: "Google Gemini",
    date: "Campus Role",
    description: "Promoted AI awareness and adoption among students on campus.",
  },
];

export const VERIFIED_REPOS = [
  {
    name: "auvora-bus-booking-platform",
    description:
      "Full-stack intercity bus booking platform with FastAPI, React, TypeScript, PostgreSQL concurrency locks, Google OIDC auth, PDF e-tickets, Docker Compose, Nginx & GitHub Actions CI.",
    language: "Python",
    url: "https://github.com/Raj20042122/auvora-bus-booking-platform",
  },
  {
    name: "Job_application_tracker",
    description:
      "Full-stack MERN job application tracker and ATS-style PDF resume analyzer with JWT & Google OAuth, interview calendar, and Recharts analytics.",
    language: "JavaScript",
    url: "https://github.com/Raj20042122/Job_application_tracker",
  },
  {
    name: "portfolio-webiste",
    description:
      "Personal developer portfolio built with React, system architecture showcases, live GitHub activity, and inline PDF resume viewer.",
    language: "JavaScript",
    url: "https://github.com/Raj20042122/portfolio-webiste",
  },
];
