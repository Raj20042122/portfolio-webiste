import React from "react";
import Reveal from "../Reveal";
import portraitImg from "../../Assets/avatar..png";
import { PROFILE } from "../../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="pf-section">
      <div className="pf-container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">01 / About</span>
            <h2 className="section-title">
              Engineering with <span className="text-accent">clarity &amp; scale</span> in mind.
            </h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80} className="about-copy">
            {PROFILE.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <blockquote className="about-quote">&ldquo;{PROFILE.quote}&rdquo;</blockquote>

            <div className="about-interests">
              <span className="about-interests-label">Beyond code:</span>
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="pf-chip">
                  {interest}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <figure className="about-portrait-frame" style={{ margin: 0 }}>
              <img
                src={portraitImg}
                alt="Portrait of Pratush Raj"
                loading="lazy"
              />
              <figcaption className="about-portrait-caption">
                <div>
                  <div className="about-portrait-name">{PROFILE.fullName}</div>
                  <div className="about-portrait-meta">B.Tech CSE · Cloud Minor</div>
                </div>
                <span className="pf-chip">2023–2027</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="stats-strip" aria-label="Key milestones">
            {PROFILE.highlights.map((item) => (
              <div key={item.label} className="stat-item">
                <span className="stat-value text-accent">{item.value}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutSection;
