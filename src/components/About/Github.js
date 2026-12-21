import React, { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import { FiArrowUpRight, FiBook, FiStar } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import Reveal from "../Reveal";
import { PROFILE, VERIFIED_REPOS } from "../../data/portfolioData";

function Github() {
  const [repos, setRepos] = useState(VERIFIED_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=6`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const mapped = data
          .filter((repo) => !repo.fork)
          .slice(0, 3)
          .map((repo) => ({
            name: repo.name,
            description: repo.description || "Public repository on GitHub.",
            language: repo.language || "Code",
            stars: repo.stargazers_count || 0,
            url: repo.html_url,
          }));
        if (mapped.length > 0) {
          setRepos(mapped);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Fallback stays on verified project repositories without inventing stats
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="section section-alt">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">GitHub</span>
              <h2 className="sec-title">
                Contribution activity &amp; <em>repositories</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="gh-panel">
            <div className="gh-head">
              <span className="gh-handle">
                <FaGithub size={16} />
                <span>@{PROFILE.githubUsername}</span>
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>View GitHub profile</span>
                <FiArrowUpRight size={13} />
              </a>
            </div>
            <div className="gh-cal">
              <GitHubCalendar
                username={PROFILE.githubUsername}
                blockSize={13}
                blockMargin={4}
                fontSize={12}
                theme={{
                  level0: "#192440",
                  level1: "#1d386b",
                  level2: "#28519b",
                  level3: "#3a72d4",
                  level4: "#4f8cff",
                }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="repos-grid" aria-label="Selected public repositories">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-card"
              >
                <div className="repo-top">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <FiBook size={14} style={{ color: "var(--accent)" }} />
                    <span>{repo.name}</span>
                  </span>
                  <FiArrowUpRight size={14} style={{ color: "var(--ink-muted)" }} />
                </div>
                <p className="repo-desc">{repo.description}</p>
                <div className="repo-meta">
                  <span className="repo-lang">{repo.language}</span>
                  {isLive && typeof repo.stars === "number" ? (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <FiStar size={12} />
                      {repo.stars}
                    </span>
                  ) : (
                    <span>Public repo</span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Github;
