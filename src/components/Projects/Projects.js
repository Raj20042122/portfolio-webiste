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
      className="band"
      style={standalone ? { paddingTop: "calc(var(--nav-h) + 3.5rem)", borderTop: "none" } : undefined}
    >
      <div className="wrap">
        <Reveal>
          <div className="band-head">
            <span className="band-label">Selected Work</span>
            <div>
              <h2 className="band-title">
                Projects I&apos;ve <em>shipped</em>
              </h2>
              <p className="band-desc">
                Production deployments, full-stack applications, and student-led products built from scratch.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="filter-bar">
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
          <span className="filter-count">
            {filtered.length} / {PROJECTS.length}
          </span>
        </div>

        <div className="projects-stack">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 45}>
              <ProjectCards project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
