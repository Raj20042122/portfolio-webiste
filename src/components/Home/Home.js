import React, { useState } from "react";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import Type from "./Type";
import ArchitectureVisual from "./ArchitectureVisual";
import portraitImg from "../../Assets/raj-portrait.jpg";
import resumePdf from "../../Assets/Resume_raj.pdf";
import { PROFILE } from "../../data/portfolioData";

function Home() {
  const [panelTab, setPanelTab] = useState("overview");

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>B.Tech CSE &apos;27</span>
              <span className="hero-kicker-sep" aria-hidden="true">·</span>
              <span>{PROFILE.status}</span>
            </div>

            <h1 className="hero-h1">
              Hi, I&apos;m <em>{PROFILE.name}.</em>
              <span className="hero-h1-sub">
                I build web apps &amp; cloud systems.
              </span>
            </h1>

            <Type />

            <p className="hero-lead">{PROFILE.heroSummary}</p>

            <div className="btn-row">
              <a href="#projects" onClick={scrollToProjects} className="btn btn-solid">
                <span>Explore projects</span>
                <FiArrowRight size={15} />
              </a>
              <a href={resumePdf} download="Resume_raj.pdf" className="btn btn-outline">
                <FiDownload size={14} />
                <span>Download CV</span>
              </a>
            </div>

            <div className="hero-links">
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

          <aside className="hero-dossier" aria-label="Profile overview and architecture">
            <div className="dossier-tabs" role="tablist" aria-label="Hero showcase view">
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === "overview"}
                className={`dossier-tab ${panelTab === "overview" ? "is-active" : ""}`}
                onClick={() => setPanelTab("overview")}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === "architecture"}
                className={`dossier-tab ${panelTab === "architecture" ? "is-active" : ""}`}
                onClick={() => setPanelTab("architecture")}
              >
                Architecture
              </button>
            </div>

            {panelTab === "overview" ? (
              <div className="dossier-overview">
                <div className="dossier-photo-wrap">
                  <img
                    src={portraitImg}
                    alt="Pratush Raj"
                    className="dossier-photo"
                  />
                  <div className="dossier-photo-fade" aria-hidden="true" />
                  <div className="dossier-photo-caption">
                    <span className="dossier-name">{PROFILE.fullName}</span>
                    <span className="dossier-loc">India · IST</span>
                  </div>
                </div>

                <dl className="dossier-meta">
                  <div>
                    <dt>Focus</dt>
                    <dd>React.js · FastAPI · Node.js</dd>
                  </div>
                  <div>
                    <dt>Infra</dt>
                    <dd>Docker · Nginx · AWS EC2 · CI/CD</dd>
                  </div>
                  <div>
                    <dt>Certs</dt>
                    <dd>2× Microsoft Azure Associate</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>Google Student Ambassador (Gemini)</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="dossier-arch">
                <ArchitectureVisual />
              </div>
            )}
          </aside>
        </div>

        <div className="hero-rail" aria-label="Key milestones">
          <div className="hero-rail-items">
            <div className="rail-stat">
              <strong>5,000+</strong>
              <span>EventViewz users</span>
            </div>
            <div className="rail-stat">
              <strong>150+</strong>
              <span>DSA problems (C++)</span>
            </div>
            <div className="rail-stat">
              <strong>10+</strong>
              <span>Campus events led</span>
            </div>
            <div className="rail-stat">
              <strong>2×</strong>
              <span>Microsoft certified</span>
            </div>
          </div>

          <a href="#projects" onClick={scrollToProjects} className="rail-scroll">
            <span>Selected work</span>
            <FiArrowDownRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
