import React from "react";
import Reveal from "../Reveal";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
} from "../../data/portfolioData";

function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Background</span>
              <h2 className="sec-title">
                Education, experience &amp; <em>certifications</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="timeline-grid">
          <Reveal delay={40}>
            <h3 className="col-kicker">Experience, Training &amp; Education</h3>
            <div className="v-timeline">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article key={item.role} className="v-item">
                  <span className="v-dot" aria-hidden="true" />
                  <div className="v-top">
                    <span className="v-role">{item.role}</span>
                    <span className="v-date">{item.period}</span>
                  </div>
                  <p className="v-org">
                    {item.organization} · {item.location}
                  </p>
                  <ul className="v-points">
                    {item.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}

              {EDUCATION_TIMELINE.map((item) => (
                <article key={item.role} className="v-item">
                  <span className="v-dot violet" aria-hidden="true" />
                  <div className="v-top">
                    <span className="v-role">{item.role}</span>
                    <span className="v-date">{item.period}</span>
                  </div>
                  <p className="v-org">
                    {item.organization} · {item.location}
                  </p>
                  <span className="v-pill">{item.detail}</span>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h3 className="col-kicker">Certifications &amp; Recognition</h3>
            <div className="cert-column">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <div className="cert-meta">
                    <span>{cert.issuer} · Certified</span>
                    <span>{cert.date}</span>
                  </div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-sub">{cert.tag}</p>
                </article>
              ))}

              {ACHIEVEMENTS.map((item) => (
                <article key={item.title} className="cert-card secondary">
                  <div className="cert-meta">
                    <span>{item.issuer}</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="cert-title">{item.title}</h4>
                  <p className="cert-sub">{item.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
