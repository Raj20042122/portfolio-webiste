import React, { useState } from "react";
import Tilt from "react-parallax-tilt";

const NODES = [
  {
    id: "client",
    x: 24,
    y: 122,
    w: 112,
    h: 54,
    title: "Web Client",
    sub: "React · Router",
    detail: "Responsive UI & accessible frontend",
  },
  {
    id: "gateway",
    x: 178,
    y: 112,
    w: 124,
    h: 74,
    hub: true,
    title: "API Gateway",
    sub: "REST · Node.js",
    detail: "Routing, validation & service orchestration",
  },
  {
    id: "auth",
    x: 184,
    y: 22,
    w: 112,
    h: 52,
    title: "Auth Service",
    sub: "JWT · OAuth",
    detail: "Stateless token auth & secure sessions",
  },
  {
    id: "db",
    x: 184,
    y: 226,
    w: 112,
    h: 52,
    title: "Data Layer",
    sub: "MongoDB · SQL",
    detail: "Structured schemas & relational modeling",
  },
  {
    id: "docker",
    x: 344,
    y: 66,
    w: 116,
    h: 56,
    title: "Containers",
    sub: "Docker · Linux",
    detail: "Reproducible builds & isolated services",
  },
  {
    id: "cloud",
    x: 344,
    y: 178,
    w: 116,
    h: 56,
    title: "Cloud Infra",
    sub: "AWS · Azure",
    detail: "Deployment, monitoring & scale readiness",
  },
];

const EDGES = [
  { id: "e1", from: "client", to: "gateway", d: "M 136 149 L 178 149", delay: "0s" },
  { id: "e2", from: "auth", to: "gateway", d: "M 240 74 L 240 112", delay: "0.7s" },
  { id: "e3", from: "gateway", to: "db", d: "M 240 186 L 240 226", delay: "1.4s" },
  { id: "e4", from: "gateway", to: "docker", d: "M 302 134 C 322 134 322 94 344 94", delay: "0.35s" },
  { id: "e5", from: "gateway", to: "cloud", d: "M 302 164 C 322 164 322 206 344 206", delay: "1.05s" },
  { id: "e6", from: "docker", to: "cloud", d: "M 402 122 L 402 178", delay: "1.8s" },
];

function ArchitectureVisual() {
  const [activeId, setActiveId] = useState("gateway");
  const activeNode = NODES.find((n) => n.id === activeId) || NODES[1];

  return (
    <Tilt
      tiltMaxAngleX={4}
      tiltMaxAngleY={5}
      perspective={1100}
      transitionSpeed={900}
      gyroscope={false}
    >
      <div className="arch-panel" aria-label="Interactive systems architecture diagram">
        <div className="arch-topbar">
          <div className="arch-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>system-topology.arch</span>
          <span style={{ color: "var(--accent-lavender)" }}>LIVE SPEC</span>
        </div>

        <div className="arch-canvas">
          <svg
            viewBox="0 0 484 300"
            className="arch-svg"
            role="img"
            aria-label="Diagram connecting Web Client, API Gateway, Auth Service, Data Layer, Docker Containers, and Cloud Infrastructure"
          >
            <defs>
              <pattern id="archDots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(196,181,253,0.12)" />
              </pattern>
            </defs>
            <rect width="484" height="300" fill="url(#archDots)" rx="12" />

            {EDGES.map((edge) => {
              const highlighted = edge.from === activeId || edge.to === activeId;
              return (
                <g key={edge.id}>
                  <path
                    d={edge.d}
                    className={`arch-edge ${highlighted ? "is-highlighted" : ""}`}
                  />
                  <path
                    d={edge.d}
                    className="arch-pulse"
                    style={{ animationDelay: edge.delay }}
                  />
                </g>
              );
            })}

            {NODES.map((node) => {
              const isActive = node.id === activeId;
              return (
                <g
                  key={node.id}
                  className={`arch-node-group ${node.hub ? "arch-node-hub" : ""} ${
                    isActive ? "is-active" : ""
                  }`}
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
                  <rect
                    width={node.w}
                    height={node.h}
                    rx="11"
                    className="arch-node-box"
                  />
                  <circle
                    cx="14"
                    cy="15"
                    r="3"
                    fill={isActive ? "#c4b5fd" : "rgba(167,139,250,0.45)"}
                  />
                  <text
                    x="14"
                    y={node.hub ? 40 : 32}
                    className="arch-node-title"
                  >
                    {node.title}
                  </text>
                  <text
                    x="14"
                    y={node.hub ? 56 : 45}
                    className="arch-node-sub"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="arch-footer">
          <span className="arch-inspector-label">{activeNode.title}</span>
          <span className="arch-inspector-detail">{activeNode.detail}</span>
        </div>
      </div>
    </Tilt>
  );
}

export default ArchitectureVisual;
