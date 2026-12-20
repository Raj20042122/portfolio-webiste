import React from "react";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="section section-alt">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">About</span>
              <h2 className="sec-title">
                Software engineering, APIs &amp; <em>cloud systems</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={40}>
            <div className="about-panel">
              <div>
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <blockquote className="about-quote">&ldquo;{PROFILE.quote}&rdquo;</blockquote>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="focus-grid">
              {PROFILE.focusAreas.map((area) => (
                <article key={area.index} className="focus-tile">
                  <span className="focus-idx">{area.index}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
