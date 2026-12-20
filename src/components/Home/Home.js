import React from "react";
import { FaArrowRight, FaDownload, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Type from "./Type";
import ArchitectureVisual from "./ArchitectureVisual";
import resumePdf from "../../Assets/Resume_raj.pdf";
import { PROFILE } from "../../data/portfolioData";

function Home() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="pf-container">
        <div className="hero-layout">
          <div>
            <div className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.status}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="text-accent">{PROFILE.name}.</span>
            </h1>

            <Type />

            <p className="hero-description">{PROFILE.heroSummary}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="pf-btn pf-btn-primary"
              >
                <span>Explore My Projects</span>
                <FaArrowRight size={13} />
              </a>
              <a
                href={resumePdf}
                download="Resume_raj.pdf"
                className="pf-btn pf-btn-secondary"
              >
                <FaDownload size={13} />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero-meta-row">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-link"
              >
                <FaGithub size={16} />
                <span>github.com/{PROFILE.githubUsername}</span>
              </a>
              <span className="hero-meta-sep" aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-link"
              >
                <FaLinkedinIn size={15} />
                <span>LinkedIn</span>
              </a>
              <span className="hero-meta-sep" aria-hidden="true">
                /
              </span>
              <span className="hero-meta-link" style={{ pointerEvents: "none" }}>
                <HiOutlineLocationMarker size={15} />
                <span>India</span>
              </span>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <ArchitectureVisual />
          </div>
        </div>

        <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export default Home;
