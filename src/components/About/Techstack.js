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
    <section id="skills" className="band">
      <div className="wrap">
        <Reveal>
          <div className="band-head">
            <span className="band-label">Stack</span>
            <div>
              <h2 className="band-title">
                Technical <em>skills</em>
              </h2>
              <p className="band-desc">
                Languages, frameworks, cloud infrastructure, and CS fundamentals I work with day to day.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="spec-table">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="spec-row">
                <span className="spec-row-key">{cat.title}</span>
                <div className="spec-row-vals">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="spec-val">
                      {ICONS[skill]}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Techstack;
