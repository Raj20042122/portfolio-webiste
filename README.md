<div align="center">

# Raj.dev — Personal Developer Portfolio

**A recruiter-focused React portfolio showcasing Pratush Raj's full-stack & backend projects, system architecture decisions, cloud/DevOps skills, certifications, live GitHub activity, and inline PDF resume.**

[![Live Portfolio](https://img.shields.io/badge/Portfolio-Live_on_Vercel-4F8CFF?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-webiste-tau.vercel.app)
[![React](https://img.shields.io/badge/React-17-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![GitHub](https://img.shields.io/badge/GitHub-Raj20042122-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Raj20042122)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Pratush_Raj-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pratush-raj/)

[Live Site](https://portfolio-webiste-tau.vercel.app) · [Sections](#-whats-inside) · [Tech Stack](#-tech-stack) · [Project Structure](#-project-structure) · [Local Setup](#-local-setup)

</div>

---

## Hi, I'm Pratush Raj

Final-year B.Tech Computer Science Engineering student at **Lovely Professional University (2023–2027)** focused on **Backend Engineering, Full-Stack Web Development, Cloud Infrastructure, and DevOps Automation**.

- **Focus:** React.js frontends, REST APIs with FastAPI & Node.js, PostgreSQL concurrency safety, Docker/Nginx deployments on AWS EC2, and GitHub Actions CI/CD.
- **Startup Experience:** Co-founded **EventViewz** (5,000+ users, 10,000+ monthly visits, 10+ live campus events).
- **Certifications:** Microsoft Certified Azure Administrator Associate (**AZ-104**) · Microsoft Certified Cloud and AI Security Engineer Associate.
- **Community:** Google Student Ambassador (GSA) — Google Gemini.

---

## What's Inside

| Section | Description |
|---|---|
| **Hero & Interactive Stack Preview** | Intro summary, animated role typewriter, availability status, and an interactive layered architecture diagram (`React.js → FastAPI/Node.js → REST APIs → Docker/Nginx → AWS EC2`). |
| **Featured Projects** | Case-study-style cards highlighting the problem solved, tech stack, period, and links (AUVORA Bus Booking Platform, EventViewz, Job Application Tracker, UMS, Financial Chatbot, Portfolio). |
| **System Architecture Showcase** | Visual request flows and concrete engineering decisions (PostgreSQL seat-lock concurrency, Docker Compose + Nginx + CI/CD, JWT + Google OAuth MERN pipeline). |
| **About & Timeline** | Background, engineering focus areas, experience timeline (EventViewz, DSA summer training with 150+ C++ problems), and education history. |
| **Technical Skills & Certifications** | Categorized skill matrix across Languages, Frontend, Backend, Databases, Cloud, DevOps, and Tools, plus Microsoft Azure certifications and achievements. |
| **Live GitHub Activity** | Real-time contribution calendar (`react-github-calendar`) and recently updated public repositories pulled from the GitHub REST API, with verified static fallbacks if rate-limited. |
| **Inline PDF Resume (`/resume`)** | Embedded resume preview powered by `react-pdf` with direct download support. |
| **Contact** | Quick contact section with email, GitHub, and LinkedIn links. |

---

## Tech Stack

| Category | Technologies |
|---|---|
| **Core** | React 17, JavaScript (ES6+), React Router v6, HTML5, CSS3 |
| **UI & Styling** | Bootstrap 5, React-Bootstrap, custom Midnight Navy & Electric Blue CSS design system, `react-icons` |
| **Interactive & Data** | `react-github-calendar`, GitHub REST API, `react-pdf` (+ local `pdf.worker.min.js`), `typewriter-effect`, `react-tsparticles`, `react-parallax-tilt` |
| **Tooling & Hosting** | Create React App (`react-scripts` 5), Vercel |

---

## Project Structure

```text
portfolio-webiste/
├── public/
│   ├── index.html
│   ├── favicon.svg / favicon.png
│   └── pdf.worker.min.js             # Local worker for inline PDF resume rendering
├── src/
│   ├── App.js                        # Routes: /, /about, /project, /resume
│   ├── style.css                     # Custom design system, tokens & responsive layout
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for profile, projects, skills & timelines
│   ├── Assets/
│   │   ├── Resume_raj.pdf            # Embedded downloadable resume
│   │   └── Projects/                 # Project preview images
│   └── components/
│       ├── Home/                     # Hero, Typewriter, ArchitectureVisual
│       ├── Projects/                 # ProjectCards, Projects, ArchitectureShowcase
│       ├── About/                    # AboutSection, Techstack, Timeline, Github
│       ├── Contact/                  # ContactSection
│       ├── Resume/                   # ResumeNew (inline PDF viewer)
│       ├── Navbar.js / Footer.js     # Navigation, BrandLogo, Reveal, ScrollToTop
└── package.json
```

---

## Local Setup

### Prerequisites
- **Node.js** 16+ (or 18+ with OpenSSL legacy flag if required by `react-scripts` 5) and `npm`

### 1. Clone & install
```bash
git clone https://github.com/Raj20042122/portfolio-webiste.git
cd portfolio-webiste
npm install
```

### 2. Start the development server
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production build
```bash
npm run build
```
Outputs the optimized static bundle to `build/`, ready for Vercel or any static host.

---

## Customizing Content

Almost all portfolio content lives in a single file for easy maintenance:

1. **Profile, projects, skills, certifications & links:** Edit `src/data/portfolioData.js`.
2. **Resume PDF:** Replace `src/Assets/Resume_raj.pdf`.
3. **GitHub feed:** Update `PROFILE.githubUsername` in `src/data/portfolioData.js` (the `Github` component automatically fetches recent non-fork public repositories and falls back to `VERIFIED_REPOS` on API failure or rate limits).

---

## Deployment

Deployed automatically on **Vercel** from the `master` branch using default Create React App build settings:
- **Build Command:** `npm run build`
- **Output Directory:** `build`
- **Live URL:** [https://portfolio-webiste-tau.vercel.app](https://portfolio-webiste-tau.vercel.app)

---

## Connect With Me

- **Portfolio:** [portfolio-webiste-tau.vercel.app](https://portfolio-webiste-tau.vercel.app)
- **GitHub:** [@Raj20042122](https://github.com/Raj20042122)
- **LinkedIn:** [linkedin.com/in/pratush-raj](https://www.linkedin.com/in/pratush-raj/)
- **Email:** [pratushraj875@gmail.com](mailto:pratushraj875@gmail.com)

<div align="center">
  <i>Building reliable systems and clean interfaces — one project at a time.</i>
</div>
