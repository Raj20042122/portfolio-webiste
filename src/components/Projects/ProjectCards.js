import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

function BusBookingMock({ imageAlt }) {
  return (
    <div className="ui-mock" aria-label={imageAlt}>
      <div className="ui-mock-bar">
        <span className="ui-mock-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>bus-booking / seat-lock</span>
        <span className="ui-mock-badge">PNR Live</span>
      </div>

      <div className="bus-mock-grid" aria-hidden="true">
        <div className="seat-panel">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              color: "var(--ink-muted)",
            }}
          >
            <span>SEAT MAP</span>
            <span style={{ color: "var(--accent)" }}>2 SELECTED</span>
          </div>
          <div className="seat-rows">
            <span className="seat is-booked" />
            <span className="seat" />
            <span className="seat is-booked" />
            <span className="seat" />
            <span className="seat" />
            <span className="seat is-selected" />
            <span className="seat" />
            <span className="seat is-booked" />
            <span className="seat is-booked" />
            <span className="seat is-selected" />
            <span className="seat" />
            <span className="seat" />
          </div>
          <div
            style={{
              display: "flex",
              gap: "0.7rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.56rem",
              color: "var(--ink-muted)",
            }}
          >
            <span>■ Free</span>
            <span style={{ color: "var(--accent)" }}>■ Selected</span>
            <span style={{ opacity: 0.55 }}>■ Booked</span>
          </div>
        </div>

        <div className="infra-stack">
          <div className="infra-step">
            <span>Nginx Proxy</span>
            <span>OK</span>
          </div>
          <div className="infra-step">
            <span>FastAPI + PG</span>
            <span>LOCK</span>
          </div>
          <div className="infra-step">
            <span>Docker EC2</span>
            <span>CI ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobTrackerMock({ imageAlt }) {
  return (
    <div className="ui-mock" aria-label={imageAlt}>
      <div className="ui-mock-bar">
        <span className="ui-mock-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>job-tracker / kanban</span>
        <span className="ui-mock-badge">JWT + OAuth</span>
      </div>

      <div className="kanban-mock" aria-hidden="true">
        <div className="k-col">
          <div className="k-col-head">
            <span>Applied</span>
            <span className="k-dot" style={{ background: "#64738f" }} />
          </div>
          <div className="k-card">Frontend Dev</div>
          <div className="k-card">Resume Check</div>
        </div>

        <div className="k-col">
          <div className="k-col-head">
            <span>Interview</span>
            <span className="k-dot" style={{ background: "#4f8cff" }} />
          </div>
          <div className="k-card accent">SDE Intern</div>
          <div className="k-card">Tech Round</div>
        </div>

        <div className="k-col">
          <div className="k-col-head">
            <span>Offer</span>
            <span className="k-dot" style={{ background: "#42d6a4" }} />
          </div>
          <div className="k-card">Synced Live</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCards({ project }) {
  const shownChips = project.tech.slice(0, 5);
  const extraCount = project.tech.length - shownChips.length;

  return (
    <article className="p-card">
      <div className="p-media">
        {project.image ? (
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
        ) : project.previewType === "bus-booking" ? (
          <BusBookingMock imageAlt={project.imageAlt} />
        ) : (
          <JobTrackerMock imageAlt={project.imageAlt} />
        )}
      </div>

      <div className="p-body">
        <div className="p-meta">
          <span className="p-tag">
            {project.index} · {project.category}
          </span>
          <span>{project.period}</span>
        </div>

        <h3 className="p-title">{project.title}</h3>
        <p className="p-problem">
          <strong>Problem:</strong>
          {project.problem}
        </p>
        <p className="p-desc">{project.description}</p>

        <div className="p-chips" aria-label="Technologies used">
          {shownChips.map((item) => (
            <span key={item} className="p-chip">
              {item}
            </span>
          ))}
          {extraCount > 0 && <span className="p-chip">+{extraCount} more</span>}
        </div>

        <div className="p-foot">
          <div className="p-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>Live Demo</span>
                <FiArrowUpRight size={13} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
            )}
          </div>
          {!project.githubUrl && project.note && (
            <span className="p-note">{project.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
