import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import Reveal from "../Reveal";
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from "../../data/portfolioData";

function Timeline() {
  return (
    <section id="journey" className="pf-section pf-section-alt">
      <div className="pf-container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">04 / Experience &amp; Education</span>
            <h2 className="section-title">
              My <span className="text-accent">journey</span> so far.
            </h2>
            <p className="section-subtitle">
              Hands-on startup leadership, intensive data structures training, and academic foundations in computer science and cloud computing.
            </p>
          </div>
        </Reveal>

        <div className="timeline-grid">
          <Reveal delay={60}>
            <h3 className="timeline-col-title">
              <FaBriefcase aria-hidden="true" />
              <span>Experience &amp; Training</span>
            </h3>
            <div className="timeline-track">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article key={item.role} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="timeline-period">{item.period}</span>
                  <h4 className="timeline-role">{item.role}</h4>
                  <p className="timeline-org">
                    {item.organization} · {item.location}
                  </p>
                  <ul className="timeline-points">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <h3 className="timeline-col-title">
              <FaGraduationCap aria-hidden="true" />
              <span>Education</span>
            </h3>
            <div className="timeline-track">
              {EDUCATION_TIMELINE.map((item) => (
                <article key={item.role} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="timeline-period">{item.period}</span>
                  <h4 className="timeline-role">{item.role}</h4>
                  <p className="timeline-org">
                    {item.organization} · {item.location}
                  </p>
                  <p className="timeline-detail">{item.detail}</p>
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
