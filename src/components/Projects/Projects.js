import React, { useMemo, useState } from "react";
import Reveal from "../Reveal";
import ProjectCards from "./ProjectCards";
import { PROJECTS } from "../../data/portfolioData";

const FILTERS = ["All", "Featured", "Full-stack Development", "Backend Engineering", "Cloud & DevOps"];

function Projects({ standalone = false }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    if (activeFilter === "Featured") return PROJECTS.filter((p) => p.featured);
    return PROJECTS.filter((p) => p.category === activeFilter);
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
              <span className="sec-eyebrow">Featured Projects</span>
              <h2 className="sec-title">
                Systems &amp; apps I&apos;ve <em>shipped</em>
              </h2>
              <p className="sec-desc">
                Real engineering projects covering frontend dashboards, REST APIs, database concurrency, and containerized cloud deployments.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f}
                  className={`filter-tab ${activeFilter === f ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f === "Full-stack Development"
                    ? "Full-stack"
                    : f === "Backend Engineering"
                    ? "Backend"
                    : f}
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
