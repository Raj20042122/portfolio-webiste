import eventviewzImg from "../Assets/Projects/eventviewz.png";
import umsImg from "../Assets/Projects/ums.png";
import chatbotImg from "../Assets/Projects/chatbot.png";
import portfolioImg from "../Assets/Projects/portfolio.png";

export const PROFILE = {
  name: "Raj",
  fullName: "Pratush Raj",
  location: "Bokaro Steel City, Jharkhand · India",
  campus: "Phagwara, Punjab (LPU)",
  email: "pratushraj875@gmail.com",
  phone: "+91 9905099241",
  githubUsername: "Raj20042122",
  githubUrl: "https://github.com/Raj20042122",
  linkedinUrl: "https://www.linkedin.com/in/pratush-raj/",
  status: "Open to Software Engineering & DevOps Roles",
  roles: [
    "Software Developer",
    "React.js & Full-Stack Builder",
    "Microservices & API Engineer",
    "Cloud & DevOps Enthusiast",
  ],
  heroSummary:
    "Final-year Computer Science student building responsive React.js applications, resilient REST APIs (FastAPI, Node.js), and containerized deployments with Docker, Nginx, AWS EC2, and GitHub Actions. Microsoft-certified in Azure administration and cloud security.",
  aboutParagraphs: [
    "I'm Raj (Pratush Raj), a final-year B.Tech Computer Science and Engineering student at Lovely Professional University (2023–2027) and a front-end focused Software Developer who builds responsive React.js applications integrated with scalable REST APIs.",
    "Across full-stack projects using React, Node.js, FastAPI, MongoDB, and PostgreSQL, I've solved 150+ DSA problems in C++, co-founded EventViewz (serving 5,000+ users), and earned Microsoft certifications in Azure administration and cloud & AI security. I also serve as a Google Student Ambassador (GSA) for Google Gemini on campus.",
  ],
  interests: ["Cloud Architecture", "AI Advocacy (GSA)", "Writing", "Travelling", "Gaming"],
  highlights: [
    { value: "5,000+", label: "Users reached on EventViewz" },
    { value: "10+", label: "Campus events directed" },
    { value: "150+", label: "DSA problems solved in C++" },
    { value: "2", label: "Microsoft Azure certifications" },
  ],
  quote: "Strive to build systems that are simple, resilient, and make a difference.",
};

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    description: "Core programming languages for problem-solving, backend APIs, and frontend engineering.",
    skills: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    description: "Responsive, accessible web interfaces crafted with modern React patterns.",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend & Data",
    description: "RESTful API engineering, state management, authentication, and relational/NoSQL databases.",
    skills: [
      "REST APIs",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Redux & Context API",
      "MongoDB",
      "PostgreSQL",
      "JWT Authentication",
    ],
  },
  {
    id: "cloud",
    index: "04",
    title: "Cloud & DevOps",
    description: "Containerized deployments, reverse proxies, cloud infrastructure, and automated CI/CD.",
    skills: [
      "AWS",
      "AWS EC2",
      "Azure",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Linux",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    id: "core-cs",
    index: "05",
    title: "Core CS Foundations",
    description: "Computer science fundamentals behind reliable, concurrent software systems.",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const PROJECTS = [
  {
    id: "bus-booking",
    index: "01",
    category: "Full-Stack · DevOps",
    featured: true,
    title: "Bus Booking Platform",
    period: "Nov 2026",
    description:
      "Full-stack bus booking platform allowing users to search trips, select seats, register passengers, generate PNRs, and cancel bookings. Built with FastAPI and PostgreSQL using database-level concurrency control to prevent duplicate seat bookings, then containerized and deployed on AWS EC2 with Docker, Docker Compose, Nginx, and GitHub Actions CI.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React.js",
      "Docker",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
      "GitHub Actions",
    ],
    image: null,
    previewType: "bus-booking",
    imageAlt: "Bus Booking Platform architecture schematic showing React, Nginx, FastAPI, PostgreSQL, Docker, AWS EC2, and GitHub Actions CI",
    githubUrl: null,
    liveUrl: null,
    note: "Add GitHub URL in src/data/portfolioData.js",
  },
  {
    id: "eventviewz",
    index: "02",
    category: "Startup · Web App",
    featured: true,
    title: "EventViewz",
    period: "Aug 2025 – Jan 2026",
    description:
      "A student-led campus event platform co-founded to help students discover hackathons, workshops, and cultural events while giving organizers streamlined management tools. Scaled to 5,000+ users, 10,000+ monthly visits, and 10+ campus events with 1,000+ attendees.",
    tech: ["Web Platform", "Event Management", "Product Scaling", "Startup"],
    image: eventviewzImg,
    imageAlt: "EventViewz platform preview showing student event discovery hero interface",
    githubUrl: null,
    liveUrl: "https://eventviewz.com/",
    note: "Private startup repository",
  },
  {
    id: "job-tracker",
    index: "03",
    category: "Full-Stack · MERN",
    featured: true,
    title: "Job Application Tracker",
    period: "Aug 2025",
    description:
      "Full-stack MERN application featuring resume analysis and a Kanban-based tracker with drag-and-drop status stages, real-time updates, filtering, and search. Secured REST APIs with JWT authentication, Google OAuth, and protected user-specific routes.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Google OAuth"],
    image: null,
    previewType: "job-tracker",
    imageAlt: "Job Application Tracker Kanban pipeline schematic preview",
    githubUrl: null,
    liveUrl: null,
    note: "Add GitHub URL in src/data/portfolioData.js",
  },
  {
    id: "ums",
    index: "04",
    category: "Web App",
    featured: false,
    title: "UMS — University Management System",
    period: "2025",
    description:
      "A student-focused academic dashboard designed to streamline attendance tracking, daily timetables, exam schedules, announcements, and faculty leave updates inside a clear, distraction-free interface.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    image: umsImg,
    imageAlt: "University Management System preview displaying student attendance rings and timetable",
    githubUrl: "https://github.com/Raj20042122/Website-UMS.git",
    liveUrl: "https://website-ums.vercel.app/",
  },
  {
    id: "financial-chatbot",
    index: "05",
    category: "AI Assistant",
    featured: false,
    title: "Financial Chatbot",
    period: "2025",
    description:
      "An interactive personal finance assistant interface built to help users track spending, ask budgeting questions, and stay focused on savings goals through a conversational dark-mode experience.",
    tech: ["React.js", "JavaScript", "Conversational UI", "Vercel"],
    image: chatbotImg,
    imageAlt: "Financial Chatbot preview showing dark conversational Finance Buddy interface",
    githubUrl: "https://github.com/Raj20042122/Website-ChatBot.git",
    liveUrl: "https://website-chat-bot-two.vercel.app/",
  },
  {
    id: "portfolio",
    index: "06",
    category: "Personal Brand",
    featured: false,
    title: "Personal Portfolio Website",
    period: "Aug 2025 – Present",
    description:
      "Multi-route React portfolio built with a custom dark midnight-violet design system, semantic HTML, SEO metadata, live GitHub calendar integration, interactive resume preview, and responsive animations.",
    tech: ["React.js", "React Router", "CSS Design System", "GitHub API"],
    image: portfolioImg,
    imageAlt: "Preview of earlier version of Raj's personal portfolio website",
    githubUrl: "https://github.com/Raj20042122/Website-Portfolio.git",
    liveUrl: "https://website-portfolio-raj20042122s-projects.vercel.app/",
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    type: "Experience",
    period: "Aug 2025 – Jan 2026",
    role: "Co-Founder — EventViewz",
    organization: "Student-Led Startup",
    location: "Phagwara, Punjab",
    points: [
      "Co-founded and scaled a student-led event platform to 5,000+ users and 10,000+ monthly visits by iterating on product features based on user feedback.",
      "Directed 10+ campus events with 1,000+ attendees, coordinating teams and resolving real-time operational issues.",
    ],
  },
  {
    type: "Training",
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
    type: "Education",
    period: "2023 – 2027 (Expected)",
    role: "B.Tech — Computer Science and Engineering",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    detail: "CGPA: 7.3",
  },
  {
    type: "Education",
    period: "2023",
    role: "Senior Secondary (PCM)",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "Percentage: 71%",
  },
  {
    type: "Education",
    period: "2021",
    role: "Secondary School",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "Percentage: 86%",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Certified: Cloud and AI Security Engineer Associate",
    issuer: "Microsoft",
    date: "Nov 2026",
    badge: "Security",
  },
  {
    title: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    date: "May 2026",
    badge: "AZ-104",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Google Student Ambassador (GSA) — Google Gemini",
    issuer: "Google Gemini",
    description: "Promoted AI awareness and adoption among students on campus.",
    badge: "Ambassador",
  },
];
