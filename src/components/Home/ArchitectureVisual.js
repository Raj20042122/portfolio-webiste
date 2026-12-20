import React, { useState } from "react";

const NODES = [
  {
    id: "client",
    x: 24,
    y: 122,
    w: 112,
    h: 54,
    title: "Web Client",
    sub: "React · Tailwind",
    detail: "Responsive UI, Redux & Context state",
  },
  {
    id: "gateway",
    x: 178,
    y: 112,
    w: 124,
    h: 74,
    hub: true,
    title: "Reverse Proxy",
    sub: "Nginx · REST",
    detail: "Request routing, TLS & rate handling",
  },
  {
    id: "api",
    x: 184,
    y: 22,
    w: 112,
    h: 52,
    title: "APIs & Auth",
    sub: "FastAPI · Node",
    detail: "JWT, Google OAuth & validation",
  },
  {
    id: "db",
    x: 184,
    y: 226,
    w: 112,
    h: 52,
    title: "Databases",
    sub: "Postgres · Mongo",
    detail: "Row-level locking & schema design",
  },
  {
    id: "docker",
    x: 344,
    y: 66,
    w: 116,
    h: 56,
    title: "Containers",
    sub: "Docker · Compose",
    detail: "Reproducible multi-container stack",
  },
  {
    id: "cloud",
    x: 344,
    y: 178,
    w: 116,
    h: 56,
    title: "Deploy & CI",
    sub: "AWS EC2 · Actions",
    detail: "Tests, lint & image builds on push",
  },
];

const EDGES = [
  { from: "client", to: "gateway", d: "M 136 149 L 178 149" },
  { from: "api", to: "gateway", d: "M 240 74 L 240 112" },
  { from: "gateway", to: "db", d: "M 240 186 L 240 226" },
  { from: "gateway", to: "docker", d: "M 302 134 C 322 134 322 94 344 94" },
  { from: "gateway", to: "cloud", d: "M 302 164 C 322 164 322 206 344 206" },
  { from: "docker", to: "cloud", d: "M 402 122 L 402 178" },
];

function ArchitectureVisual() {
  const [activeId, setActiveId] = useState("gateway");
  const current = NODES.find((n) => n.id === activeId) || NODES[1];

  return (
    <div className="spec-frame" aria-label="Deployment architecture overview">
      <div className="spec-head">
        <span>deployment.spec</span>
        <span>bus-booking / production</span>
      </div>

      <div className="spec-svg-wrap">
        <svg
          viewBox="0 0 484 300"
          className="spec-svg"
          role="img"
          aria-label="Architecture diagram showing React client, Nginx proxy, FastAPI and Node APIs, PostgreSQL and MongoDB, Docker Compose, and AWS EC2 with GitHub Actions"
        >
          {EDGES.map((edge, i) => {
            const on = edge.from === activeId || edge.to === activeId;
            return <path key={i} d={edge.d} className={`spec-edge ${on ? "is-on" : ""}`} />;
          })}

          {NODES.map((node) => {
            const on = node.id === activeId;
            return (
              <g
                key={node.id}
                className={`spec-node ${node.hub ? "spec-hub" : ""} ${on ? "is-on" : ""}`}
                transform={`translate(${node.x}, ${node.y})`}
                tabIndex={0}
                role="button"
                aria-label={`${node.title}: ${node.detail}`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                <rect width={node.w} height={node.h} rx="8" className="spec-box" />
                <text x="12" y={node.hub ? 34 : 24} className="spec-title">
                  {node.title}
                </text>
                <text x="12" y={node.hub ? 51 : 39} className="spec-sub">
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="spec-foot">
        <strong>{current.title}</strong>
        <span>{current.detail}</span>
      </div>
    </div>
  );
}

export default ArchitectureVisual;
