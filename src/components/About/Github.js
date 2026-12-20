import React from "react";
import GitHubCalendar from "react-github-calendar";
import { FaAward, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Reveal from "../Reveal";
import { CERTIFICATIONS, PROFILE } from "../../data/portfolioData";

function Github() {
  return (
    <section id="github" className="pf-section">
      <div className="pf-container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">05 / Activity &amp; Credentials</span>
            <h2 className="section-title">
              Consistent <span className="text-accent">shipping &amp; learning.</span>
            </h2>
            <p className="section-subtitle">
              Live contribution activity from GitHub alongside verified cloud certifications.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="github-panel">
            <div className="github-panel-header">
              <span className="github-handle">
                <FaGithub size={19} style={{ color: "var(--accent-lavender)" }} />
                <span>@{PROFILE.githubUsername}</span>
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-btn pf-btn-secondary pf-btn-sm"
              >
                <span>View GitHub Profile</span>
                <FaExternalLinkAlt size={11} />
              </a>
            </div>

            <div className="github-calendar-wrap">
              <GitHubCalendar
                username={PROFILE.githubUsername}
                blockSize={13}
                blockMargin={4}
                fontSize={13}
                theme={{
                  level0: "#171124",
                  level1: "#3b1d6a",
                  level2: "#5b21b6",
                  level3: "#8b5cf6",
                  level4: "#c4b5fd",
                }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="certs-grid" aria-label="Certifications">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.title} className="cert-row">
                <div className="cert-icon" aria-hidden="true">
                  <FaAward />
                </div>
                <div className="cert-body">
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-meta">
                    {cert.issuer} · {cert.date}
                  </div>
                </div>
                <span className="cert-badge">{cert.code}</span>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Github;
