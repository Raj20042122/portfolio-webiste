import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

function BusBookingPreview({ imageAlt }) {
  return (
    <div className="project-media-placeholder" aria-label={imageAlt}>
      <div>
        <span className="pf-chip">FastAPI · PostgreSQL · Docker · AWS EC2</span>
        <h4
          style={{
            marginTop: "1rem",
            marginBottom: "0.35rem",
            fontSize: "1.22rem",
            color: "var(--text-primary)",
          }}
        >
          Seat Locking, PNR Generation &amp; CI/CD Pipeline
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "0.78rem",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          Architecture schematic · Add screenshot anytime
        </p>
      </div>

      <div className="placeholder-kanban" aria-hidden="true">
        <div className="placeholder-col">
          <div className="placeholder-col-title">Client</div>
          <div className="placeholder-bar" style={{ display: "grid", placeItems: "center", fontSize: "0.62rem", fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
            React.js
          </div>
          <div className="placeholder-bar short" style={{ display: "grid", placeItems: "center", fontSize: "0.58rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
            Seat Map
          </div>
        </div>
        <div className="placeholder-col">
          <div className="placeholder-col-title">Service</div>
          <div className="placeholder-bar" style={{ display: "grid", placeItems: "center", fontSize: "0.62rem", fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
            Nginx → FastAPI
          </div>
          <div className="placeholder-bar" style={{ display: "grid", placeItems: "center", fontSize: "0.58rem", fontFamily: "var(--font-mono)", color: "var(--accent-lavender)" }}>
            PostgreSQL Lock
          </div>
        </div>
        <div className="placeholder-col">
          <div className="placeholder-col-title">Deploy</div>
          <div className="placeholder-bar" style={{ display: "grid", placeItems: "center", fontSize: "0.62rem", fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
            Docker EC2
          </div>
          <div className="placeholder-bar short" style={{ display: "grid", placeItems: "center", fontSize: "0.58rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
            GH Actions
          </div>
        </div>
      </div>
    </div>
  );
}

function JobTrackerPreview({ imageAlt }) {
  return (
    <div className="project-media-placeholder" aria-label={imageAlt}>
      <div>
        <span className="pf-chip">MERN · JWT · OAuth</span>
        <h4
          style={{
            marginTop: "1rem",
            marginBottom: "0.35rem",
            fontSize: "1.2rem",
            color: "var(--text-primary)",
          }}
        >
          Kanban Pipeline &amp; Resume Analyzer
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "0.78rem",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          Preview schematic · Replace with screenshot anytime
        </p>
      </div>
      <div className="placeholder-kanban" aria-hidden="true">
        <div className="placeholder-col">
          <div className="placeholder-col-title">Applied</div>
          <div className="placeholder-bar" />
          <div className="placeholder-bar short" />
        </div>
        <div className="placeholder-col">
          <div className="placeholder-col-title">Interview</div>
          <div className="placeholder-bar" />
          <div className="placeholder-bar" />
        </div>
        <div className="placeholder-col">
          <div className="placeholder-col-title">Offer</div>
          <div className="placeholder-bar short" />
        </div>
      </div>
    </div>
  );
}

function ProjectCards({ project, isWide = false }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <article
      className={`project-card ${isWide ? "is-wide" : ""}`}
      onMouseMove={handleMouseMove}
    >
      <div className="project-media">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
          />
        ) : project.previewType === "bus-booking" ? (
          <BusBookingPreview imageAlt={project.imageAlt} />
        ) : (
          <JobTrackerPreview imageAlt={project.imageAlt} />
        )}
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>
            {project.index} · {project.category}
          </span>
          <span>{project.period}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tech" aria-label="Technologies used">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-btn pf-btn-secondary pf-btn-sm"
            >
              <FaGithub size={14} />
              <span>GitHub</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-btn pf-btn-primary pf-btn-sm"
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt size={11} />
            </a>
          )}
          {project.note && !project.githubUrl && (
            <span className="project-note">{project.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
