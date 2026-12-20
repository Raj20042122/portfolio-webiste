import React from "react";
import {
  FaAws,
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
  FaShieldAlt,
  FaDatabase,
  FaServer,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiMicrosoftazure,
  SiMongodb,
  SiReactrouter,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import Reveal from "../Reveal";
import { SKILL_CATEGORIES } from "../../data/portfolioData";

const SKILL_ICON_MAP = {
  Python: <FaPython />,
  C: <SiC />,
  "C++": <SiCplusplus />,
  Java: <FaJava />,
  JavaScript: <FaJsSquare />,
  SQL: <FaDatabase />,
  "Node.js": <FaNodeJs />,
  "Express.js": <SiExpress />,
  "REST APIs": <FaServer />,
  MongoDB: <SiMongodb />,
  "JWT Authentication": <FaShieldAlt />,
  "Google OAuth": <FaShieldAlt />,
  Docker: <FaDocker />,
  AWS: <FaAws />,
  "Microsoft Azure": <SiMicrosoftazure />,
  Linux: <FaLinux />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  Vercel: <SiVercel />,
  "React.js": <FaReact />,
  "React Router DOM": <SiReactrouter />,
  "Tailwind CSS": <SiTailwindcss />,
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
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
                Grouped across languages, backend services, cloud infrastructure, frontend engineering, and computer science fundamentals.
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
