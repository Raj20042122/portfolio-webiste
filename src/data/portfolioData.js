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
  status: "Open to Software Engineering & DevOps Internships",
  roles: [
    "Software Engineer",
    "Microservices & Backend Builder",
    "Cloud & DevOps Enthusiast",
    "Full-Stack Web Developer",
  ],
  heroSummary:
    "B.Tech Computer Science student (2023–2027) focused on building scalable backend systems, clean web applications, and cloud-ready infrastructure across AWS, Azure, and Docker.",
  aboutParagraphs: [
    "I'm Raj (Pratush Raj), a Computer Science and Engineering undergraduate at Lovely Professional University with a minor in Cloud Computing. I care deeply about how software is architected, deployed, and scaled in the real world.",
    "My work sits at the intersection of full-stack engineering, backend APIs, microservices thinking, and DevOps practices. From co-founding EventViewz and supporting 5,000+ users to earning Microsoft Azure Administrator and Oracle Cloud AI certifications, I enjoy turning systems knowledge into reliable products.",
  ],
  interests: ["Writing", "Travelling", "Gaming", "Cloud Architecture"],
  highlights: [
    { value: "5,000+", label: "Users reached on EventViewz" },
    { value: "10+", label: "Campus events executed" },
    { value: "150+", label: "DSA problems solved in C++" },
    { value: "2", label: "Cloud certifications earned" },
  ],
  quote: "Strive to build systems that are simple, resilient, and make a difference.",
};

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    description: "Core programming languages for systems, DSA, and web development.",
    skills: ["Python", "C", "C++", "Java", "JavaScript", "SQL"],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & APIs",
    description: "Building secure, modular services and data-driven architectures.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "JWT Authentication",
      "Google OAuth",
    ],
  },
  {
    id: "cloud",
    index: "03",
    title: "Cloud & DevOps",
    description: "Containerization, cloud platforms, version control, and Linux operations.",
    skills: ["Docker", "AWS", "Microsoft Azure", "Linux", "Git", "GitHub", "Vercel"],
  },
  {
    id: "frontend",
    index: "04",
    title: "Frontend",
    description: "Responsive, accessible interfaces built with modern React patterns.",
    skills: ["React.js", "React Router DOM", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    id: "core-cs",
    index: "05",
    title: "Core CS Foundations",
    description: "Strong theoretical bedrock behind scalable software engineering.",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const PROJECTS = [
  {
    id: "eventviewz",
    index: "01",
    category: "Startup · Full-Stack",
    featured: true,
    title: "EventViewz",
    period: "Aug 2025 – Jan 2026",
    description:
      "A campus event discovery and management platform co-founded as a student-led startup. Organizers can publish events and manage registrations while students discover hackathons, workshops, and cultural programs. Scaled to 5,000+ users, 10,000+ monthly visits, and 10+ live events with 1,000+ attendees.",
    tech: ["Web Platform", "Event Management", "Product Scaling", "Startup"],
    image: eventviewzImg,
    imageAlt: "EventViewz platform preview showing student event discovery hero interface",
    githubUrl: null,
    liveUrl: "https://eventviewz.com/",
    note: "Private startup repository",
  },
  {
    id: "ums",
    index: "02",
    category: "Web App",
    featured: true,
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
    index: "03",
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
    index: "04",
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
  {
    id: "job-tracker",
    index: "05",
    category: "MERN Stack",
    featured: true,
    title: "Job Application Tracker",
    period: "Aug 2025",
    description:
      "Full-stack MERN application featuring a Kanban drag-and-drop job pipeline, Resume Analyzer module, search and status filtering, RESTful APIs, JWT authentication, and Google OAuth integration.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google OAuth"],
    image: null,
    imageAlt: "Job Application Tracker architecture schematic preview",
    githubUrl: null,
    liveUrl: null,
    note: "Add GitHub & live links in src/data/portfolioData.js",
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
      "Co-founded and scaled EventViewz to 5,000+ users and 10,000+ monthly visits through continuous user-driven product iteration.",
      "Led end-to-end execution of 10+ campus events with 1,000+ attendees, coordinating cross-functional teams and live operations.",
    ],
  },
  {
    type: "Training",
    period: "Jun 2025 – Jul 2025",
    role: "Summer Training — Logic Building & Data Structures",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    points: [
      "Solved 150+ problems in C++ across arrays, linked lists, trees, and dynamic programming.",
      "Applied core Object-Oriented Programming principles including inheritance, polymorphism, and encapsulation in Java.",
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    type: "Education",
    period: "Aug 2023 – Present",
    role: "B.Tech in Computer Science & Engineering",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    detail: "Minor in Cloud Computing · CGPA: 7.26",
  },
  {
    type: "Education",
    period: "Apr 2021 – May 2023",
    role: "Intermediate (Senior Secondary — PCM)",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "Percentage: 71%",
  },
  {
    type: "Education",
    period: "Apr 2020 – May 2021",
    role: "Secondary School (Class X)",
    organization: "Chinmaya Vidyalaya",
    location: "Bokaro Steel City, Jharkhand",
    detail: "Percentage: 86%",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    date: "May 2026",
    code: "AZ-104",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "May 2026",
    code: "OCI AI",
  },
];
