import React from "react";
import {
  FaAws,
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiMicrosoftazure,
  SiMongodb,
  SiNginx,
  SiPostgresql,
  SiRedux,
  SiTailwindcss,
  SiVercel,
  SiVisualstudiocode,
} from "react-icons/si";
import Reveal from "../Reveal";
import { SKILL_CATEGORIES } from "../../data/portfolioData";

const ICONS = {
  "C++": <SiCplusplus />,
  Python: <FaPython />,
  JavaScript: <FaJsSquare />,
  SQL: <FaDatabase />,
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
  "React.js": <FaReact />,
  "Tailwind CSS": <SiTailwindcss />,
  "Redux & Context API": <SiRedux />,
  "REST APIs": <FaServer />,
  FastAPI: <SiFastapi />,
  "Node.js": <FaNodeJs />,
  "Express.js": <SiExpress />,
  "JWT Authentication": <FaShieldAlt />,
  PostgreSQL: <SiPostgresql />,
  MongoDB: <SiMongodb />,
  AWS: <FaAws />,
  "AWS EC2": <FaAws />,
  "Microsoft Azure": <SiMicrosoftazure />,
  Nginx: <SiNginx />,
  Linux: <FaLinux />,
  Docker: <FaDocker />,
  "Docker Compose": <FaDocker />,
  "GitHub Actions": <SiGithubactions />,
  "CI/CD": <SiGithubactions />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  "VS Code": <SiVisualstudiocode />,
  Vercel: <SiVercel />,
};

function Techstack() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Technical Skills</span>
              <h2 className="sec-title">
                Stack &amp; <em>engineering tools</em>
              </h2>
              <p className="sec-desc">
                Technologies I use across frontend interfaces, backend APIs, databases, cloud infrastructure, and CI/CD workflows.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const spanClass =
              cat.id === "frontend"
                ? "span-4"
                : cat.id === "devops" || cat.id === "tools"
                ? "span-3"
                : "";
            return (
              <Reveal key={cat.id} delay={idx * 40} className={spanClass}>
                <div className="skill-card">
                  <div className="skill-card-head">
                    <h3 className="skill-card-title">{cat.title}</h3>
                    <span className="skill-card-num">{cat.index}</span>
                  </div>
                  <div className="skill-tiles">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="skill-tile">
                        {ICONS[skill]}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Techstack;
