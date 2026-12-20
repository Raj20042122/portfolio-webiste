import React from "react";
import Reveal from "../Reveal";
import { ARCHITECTURE_SHOWCASE } from "../../data/portfolioData";

function ArchitectureShowcase() {
  return (
    <section id="architecture" className="section">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Engineering</span>
              <h2 className="sec-title">
                Architecture &amp; <em>system decisions</em>
              </h2>
              <p className="sec-desc">
                How real applications from my portfolio are structured, secured, containerized, and deployed.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="arch-showcase-grid">
          {ARCHITECTURE_SHOWCASE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <article className="arch-card">
                <div className="arch-card-head">
                  <h3>{item.title}</h3>
                  <span className="arch-badge">{item.badge}</span>
                </div>

                <div className="arch-flow-chain" aria-label="Component flow">
                  {item.flow.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="arch-node">{step}</span>
                      {i < item.flow.length - 1 && (
                        <span className="arch-node-sep" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <ul className="arch-decisions">
                  {item.decisions.map((decision) => (
                    <li key={decision.label}>
                      <strong>{decision.label}:</strong> {decision.text}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArchitectureShowcase;
