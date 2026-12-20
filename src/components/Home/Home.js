import React from "react";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import Type from "./Type";
import ArchitectureVisual from "./ArchitectureVisual";
import resumePdf from "../../Assets/Resume_raj.pdf";
import { PROFILE } from "../../data/portfolioData";

function Home() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>{PROFILE.status}</span>
            </div>

            <h1 className="hero-h1">
              Hi, I&apos;m <em>{PROFILE.name}.</em>
            </h1>

            <Type />

            <p className="hero-lead">{PROFILE.heroSummary}</p>

            <div className="btn-row">
              <a href="#projects" onClick={scrollToProjects} className="btn btn-solid">
                <span>Explore my projects</span>
                <FiArrowRight size={15} />
              </a>
              <a href={resumePdf} download="Resume_raj.pdf" className="btn btn-outline">
                <FiDownload size={14} />
                <span>Download resume</span>
              </a>
            </div>

            <div className="hero-meta">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>GitHub</span>
                <FiArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>LinkedIn</span>
                <FiArrowUpRight size={13} />
              </a>
              <a href={`mailto:${PROFILE.email}`} className="text-link">
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <ArchitectureVisual />
        </div>
      </div>
    </section>
  );
}

export default Home;
