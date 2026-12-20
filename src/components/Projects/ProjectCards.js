import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

function BusBookingDiagram({ imageAlt }) {
  return (
    <div className="diagram-shot" aria-label={imageAlt}>
      <div className="diagram-top">
        <span>bus-booking / architecture</span>
        <span>AWS EC2</span>
      </div>
      <div className="diagram-flow" aria-hidden="true">
        <div className="diagram-col">
          <div className="diagram-col-head">Frontend</div>
          <div className="diagram-chip">React.js</div>
          <div className="diagram-chip">Seat selection</div>
        </div>
        <div className="diagram-col">
          <div className="diagram-col-head">API &amp; DB</div>
          <div className="diagram-chip">Nginx → FastAPI</div>
          <div className="diagram-chip">PostgreSQL locks</div>
        </div>
        <div className="diagram-col">
          <div className="diagram-col-head">CI / CD</div>
          <div className="diagram-chip">Docker Compose</div>
          <div className="diagram-chip">GitHub Actions</div>
        </div>
      </div>
      <div className="diagram-foot">
        PNR generation · duplicate-booking prevention · automated checks
      </div>
    </div>
  );
}

function JobTrackerDiagram({ imageAlt }) {
  return (
    <div className="diagram-shot" aria-label={imageAlt}>
      <div className="diagram-top">
        <span>job-tracker / pipeline</span>
        <span>MERN</span>
      </div>
      <div className="diagram-flow" aria-hidden="true">
        <div className="diagram-col">
          <div className="diagram-col-head">Applied</div>
          <div className="diagram-chip">Frontend Eng.</div>
          <div className="diagram-chip">Resume check</div>
        </div>
        <div className="diagram-col">
          <div className="diagram-col-head">Interview</div>
          <div className="diagram-chip">JWT + OAuth</div>
          <div className="diagram-chip">Drag &amp; drop</div>
        </div>
        <div className="diagram-col">
          <div className="diagram-col-head">Offer</div>
          <div className="diagram-chip">Real-time sync</div>
          <div className="diagram-chip">MongoDB store</div>
        </div>
      </div>
      <div className="diagram-foot">
        REST APIs · search &amp; filtering · protected user routes
      </div>
    </div>
  );
}

function ProjectCards({ project }) {
  return (
    <article className="project-entry">
      <div className="project-shot">
        {project.image ? (
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
        ) : project.previewType === "bus-booking" ? (
          <BusBookingDiagram imageAlt={project.imageAlt} />
        ) : (
          <JobTrackerDiagram imageAlt={project.imageAlt} />
        )}
      </div>

      <div>
        <div className="project-info-meta">
          <span className="p-idx">{project.index}</span>
          <span>{project.category}</span>
          <span>{project.period}</span>
        </div>

        <h3 className="project-name">{project.title}</h3>
        <p className="project-summary">{project.description}</p>
        <p className="project-stack-line">{project.tech.join("  ·  ")}</p>

        <div className="project-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid btn-sm"
            >
              <span>Live site</span>
              <FiArrowUpRight size={14} />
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
              <span>Source code</span>
            </a>
          )}
          {!project.githubUrl && project.note && (
            <span className="project-status-note">{project.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
