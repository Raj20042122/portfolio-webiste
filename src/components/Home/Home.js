import React, { useState } from "react";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import Type from "./Type";
import portraitImg from "../../Assets/raj-portrait.jpg";
import resumePdf from "../../Assets/Resume_raj.pdf";
import { HERO_ARCH_LAYERS, PROFILE } from "../../data/portfolioData";

function Home() {
  const [tab, setTab] = useState("overview");
  const [activeLayerId, setActiveLayerId] = useState(HERO_ARCH_LAYERS[0].id);

  const activeLayer =
    HERO_ARCH_LAYERS.find((item) => item.id === activeLayerId) || HERO_ARCH_LAYERS[0];

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-layout">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-status">{PROFILE.status}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.educationTag}</span>
            </div>

            <h1 className="hero-h1">
              Hi, I&apos;m <em>{PROFILE.name}.</em>
              <span className="hero-h1-sub">I build web apps &amp; cloud systems.</span>
            </h1>

            <Type />

            <p className="hero-lead">{PROFILE.heroSummary}</p>

            <div className="btn-row">
              <a href="#projects" onClick={scrollToProjects} className="btn btn-primary">
                <span>Explore Projects</span>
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

          <aside className="profile-panel" aria-label="Profile overview and architecture">
            <div className="panel-tabs" role="tablist" aria-label="Profile panel views">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "overview"}
                className={`panel-tab ${tab === "overview" ? "is-active" : ""}`}
                onClick={() => setTab("overview")}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "architecture"}
                className={`panel-tab ${tab === "architecture" ? "is-active" : ""}`}
                onClick={() => setTab("architecture")}
              >
                Architecture
              </button>
            </div>

            {tab === "overview" ? (
              <div key="overview" className="panel-view-anim">
                <div className="portrait-wrap">
                  <img
                    src={portraitImg}
                    alt="Pratush Raj wearing a dark suit"
                    className="portrait-img"
                  />
                  <div className="portrait-fade" aria-hidden="true" />
                  <div className="portrait-caption">
                    <span className="portrait-name">{PROFILE.fullName}</span>
                    <span className="portrait-loc">{PROFILE.location}</span>
                  </div>
                </div>

                <dl className="panel-meta">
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
              <div key="architecture" className="arch-stack-wrap panel-view-anim" role="region" aria-label="Application architecture flow">
                {HERO_ARCH_LAYERS.map((layer, index) => (
                  <React.Fragment key={layer.id}>
                    <button
                      type="button"
                      className={`arch-layer ${activeLayerId === layer.id ? "is-active" : ""}`}
                      onClick={() => setActiveLayerId(layer.id)}
                      onMouseEnter={() => setActiveLayerId(layer.id)}
                    >
                      <span className="arch-layer-name">{layer.name}</span>
                      <span className="arch-layer-tech">{layer.tech}</span>
                    </button>
                    {index < HERO_ARCH_LAYERS.length - 1 && (
                      <span className="arch-arrow" aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </React.Fragment>
                ))}

                <div className="arch-inspector" aria-live="polite">
                  <strong>{activeLayer.name}</strong>
                  <span>{activeLayer.detail}</span>
                </div>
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
