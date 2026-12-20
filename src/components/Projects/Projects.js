import React, { useMemo, useState } from "react";
import Reveal from "../Reveal";
import ProjectCards from "./ProjectCards";
import { PROJECTS } from "../../data/portfolioData";

const FILTERS = ["All", "Featured", "Full-Stack", "Web Apps"];

function Projects({ standalone = false }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    if (activeFilter === "Featured") return PROJECTS.filter((p) => p.featured);
    if (activeFilter === "Full-Stack") {
      return PROJECTS.filter((p) => p.category.includes("Full-Stack"));
    }
    return PROJECTS.filter(
      (p) =>
        p.category.includes("Web App") ||
        p.category.includes("Personal") ||
        p.category.includes("AI")
    );
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="section section-alt"
      style={standalone ? { paddingTop: "calc(var(--nav-h) + 3.25rem)", borderTop: "none" } : undefined}
    >
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Selected Work</span>
              <h2 className="sec-title">
                Projects I&apos;ve <em>shipped</em>
              </h2>
              <p className="sec-desc">
                Full-stack deployments, student-led platforms, and web applications built end to end.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f}
                  className={`filter-tab ${activeFilter === f ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 40}>
              <ProjectCards project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
