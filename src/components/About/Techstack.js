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

const SKILL_ICON_MAP = {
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

function Techstack({ showHeader = true }) {
  return (
    <section id="skills" className="pf-section pf-section-alt">
      <div className="pf-container">
        {showHeader && (
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">02 / Technical Skills</span>
              <h2 className="section-title">
                Tools &amp; <span className="text-accent">technologies</span> I build with.
              </h2>
              <p className="section-subtitle">
                Grouped across languages, frontend engineering, backend &amp; data, cloud &amp; DevOps automation, and computer science foundations.
              </p>
            </div>
          </Reveal>
        )}

        <div className="skills-list">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 55}>
              <div className="skill-row">
                <span className="skill-index">{category.index}</span>
                <div className="skill-heading">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <div className="skill-tags" role="list" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag" role="listitem">
                      {SKILL_ICON_MAP[skill] && (
                        <span className="skill-tag-icon" aria-hidden="true">
                          {SKILL_ICON_MAP[skill]}
                        </span>
                      )}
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
