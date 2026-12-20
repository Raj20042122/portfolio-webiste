import React from "react";
import {
  FaAws,
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaGitAlt,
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
  "REST APIs": <FaServer />,
  FastAPI: <SiFastapi />,
  "Node.js": <FaNodeJs />,
  "Express.js": <SiExpress />,
  "Redux & Context API": <SiRedux />,
  MongoDB: <SiMongodb />,
  PostgreSQL: <SiPostgresql />,
  "JWT Authentication": <FaShieldAlt />,
  AWS: <FaAws />,
  "AWS EC2": <FaAws />,
  Azure: <SiMicrosoftazure />,
  Docker: <FaDocker />,
  "Docker Compose": <FaDocker />,
  Nginx: <SiNginx />,
  Linux: <FaLinux />,
  Git: <FaGitAlt />,
  "GitHub Actions": <SiGithubactions />,
  "CI/CD": <SiGithubactions />,
};

function Techstack() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Tech Stack</span>
              <h2 className="sec-title">
                Skills &amp; <em>tooling</em>
              </h2>
              <p className="sec-desc">
                Languages, frontend engineering, backend APIs, cloud &amp; DevOps automation, and computer science fundamentals.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="skills-bento">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <Reveal
              key={cat.id}
              delay={idx * 45}
              className={cat.id === "cloud" ? "span-4" : ""}
            >
              <div className="s-card">
                <div className="s-card-head">
                  <h3 className="s-card-title">{cat.title}</h3>
                  <span className="s-card-idx">{cat.index}</span>
                </div>
                <div className="s-list">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="s-item">
                      {ICONS[skill]}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Techstack;
