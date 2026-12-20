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
    <section id="experience" className="band">
      <div className="wrap">
        <Reveal>
          <div className="band-head">
            <span className="band-label">Background</span>
            <h2 className="band-title">
              Experience &amp; <em>credentials</em>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="ledger-group">
            <h3 className="ledger-heading">Experience &amp; Training</h3>
            <div className="ledger-list">
              {EXPERIENCE_TIMELINE.map((item) => (
                <div key={item.role} className="ledger-row">
                  <span className="ledger-date">{item.period}</span>
                  <div>
                    <div className="ledger-title">{item.role}</div>
                    <div className="ledger-sub">
                      {item.organization} · {item.location}
                    </div>
                    <ul className="ledger-points">
                      {item.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="ledger-group">
            <h3 className="ledger-heading">Education</h3>
            <div className="ledger-list">
              {EDUCATION_TIMELINE.map((item) => (
                <div key={item.role} className="ledger-row">
                  <span className="ledger-date">{item.period}</span>
                  <div>
                    <div className="ledger-title">{item.role}</div>
                    <div className="ledger-sub">
                      {item.organization} · {item.location}
                    </div>
                    <p className="ledger-detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="ledger-group">
            <h3 className="ledger-heading">Certifications &amp; Recognition</h3>
            <div className="ledger-list">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="ledger-row">
                  <span className="ledger-date">{cert.date}</span>
                  <div>
                    <div className="ledger-title">{cert.title}</div>
                    <div className="ledger-sub">
                      {cert.issuer} · {cert.badge}
                    </div>
                  </div>
                </div>
              ))}
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="ledger-row">
                  <span className="ledger-date">Campus Role</span>
                  <div>
                    <div className="ledger-title">{ach.title}</div>
                    <div className="ledger-sub">{ach.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Timeline;
