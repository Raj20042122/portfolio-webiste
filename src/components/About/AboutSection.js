import React from "react";
import Reveal from "../Reveal";
import { ACHIEVEMENTS, CERTIFICATIONS, PROFILE } from "../../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="section section-alt">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">About</span>
              <h2 className="sec-title">
                Background &amp; <em>recognition</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="about-bento">
          <Reveal delay={40}>
            <div className="about-card">
              <div>
                {PROFILE.aboutParagraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
              <blockquote className="about-quote">&ldquo;{PROFILE.quote}&rdquo;</blockquote>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="cred-stack">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="cred-card">
                  <div className="cred-top">
                    <span>{cert.issuer} · Certified</span>
                    <span className="cred-date">{cert.date}</span>
                  </div>
                  <div className="cred-title">{cert.title}</div>
                  <p className="cred-sub">{cert.badge}</p>
                </div>
              ))}
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="cred-card">
                  <div className="cred-top">
                    <span>Recognition</span>
                    <span className="cred-date">{item.badge}</span>
                  </div>
                  <div className="cred-title">{item.title}</div>
                  <p className="cred-sub">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
