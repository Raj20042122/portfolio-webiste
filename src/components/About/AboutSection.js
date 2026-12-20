import React from "react";
import Reveal from "../Reveal";
import portraitImg from "../../Assets/avatar..png";
import { PROFILE } from "../../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="band">
      <div className="wrap">
        <Reveal>
          <div className="band-head">
            <span className="band-label">About</span>
            <h2 className="band-title">
              Background &amp; <em>focus</em>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="about-layout">
            <figure className="portrait-box">
              <img src={portraitImg} alt="Pratush Raj" loading="lazy" />
              <figcaption className="portrait-meta">
                <span>{PROFILE.fullName}</span>
                <span>2023–2027</span>
              </figcaption>
            </figure>

            <div className="about-prose">
              {PROFILE.aboutParagraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              <blockquote className="about-quote">&ldquo;{PROFILE.quote}&rdquo;</blockquote>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="facts-bar" aria-label="Highlights">
            {PROFILE.highlights.map((item) => (
              <div key={item.label} className="fact-cell">
                <span className="fact-num">{item.value}</span>
                <span className="fact-text">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutSection;
