import React, { useMemo, useState } from "react";
import Reveal from "../Reveal";
import ProjectCards from "./ProjectCards";
import { PROJECTS } from "../../data/portfolioData";

const FILTERS = ["All", "Featured", "Full-Stack", "Web Apps"];

function Projects({ standalone = false }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    if (activeFilter === "Featured") return PROJECTS.filter((p) => p.featured);
    if (activeFilter === "Full-Stack") {
      return PROJECTS.filter((p) => p.category.includes("Full-Stack"));
    }
    if (activeFilter === "Web Apps") {
      return PROJECTS.filter(
        (p) =>
          p.category.includes("Web App") ||
          p.category.includes("Personal") ||
          p.category.includes("AI")
      );
    }
    return PROJECTS;
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="pf-section"
      style={standalone ? { paddingTop: "calc(var(--nav-height) + 3.5rem)" } : undefined}
    >
      <div className="pf-container">
        <Reveal>
          <div className="section-header" style={{ marginBottom: "2rem" }}>
            <span className="section-eyebrow">03 / Selected Projects</span>
            <h2 className="section-title">
              Built to <span className="text-accent">solve real problems.</span>
            </h2>
            <p className="section-subtitle">
              Full-stack systems, containerized cloud deployments, startup products, and web apps. Every external link points strictly to a verified repository or deployment.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="projects-toolbar">
            <div className="filter-group" role="tablist" aria-label="Filter projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`filter-btn ${activeFilter === filter ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="project-note">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </span>
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 55}
              className={activeFilter === "All" && index === 0 ? "is-wide-wrapper" : ""}
            >
              <ProjectCards
                project={project}
                isWide={activeFilter === "All" && index === 0}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
