import React from "react";
import Reveal from "../Reveal";
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from "../../data/portfolioData";

function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Journey</span>
              <h2 className="sec-title">
                Experience &amp; <em>education</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="exp-grid">
          <Reveal delay={40}>
            <div className="exp-panel">
              <h3 className="exp-panel-label">Experience &amp; Training</h3>
              <div className="exp-list">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.role} className="exp-item">
                    <div className="exp-item-top">
                      <span className="exp-role">{item.role}</span>
                      <span className="exp-date">{item.period}</span>
                    </div>
                    <p className="exp-org">
                      {item.organization} · {item.location}
                    </p>
                    <ul className="exp-points">
                      {item.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="exp-panel">
              <h3 className="exp-panel-label">Education</h3>
              <div className="exp-list">
                {EDUCATION_TIMELINE.map((item) => (
                  <div key={item.role} className="exp-item">
                    <div className="exp-item-top">
                      <span className="exp-role">{item.role}</span>
                      <span className="exp-date">{item.period}</span>
                    </div>
                    <p className="exp-org">
                      {item.organization} · {item.location}
                    </p>
                    <span className="exp-detail">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
