import React from "react";
import GitHubCalendar from "react-github-calendar";
import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

function Github() {
  return (
    <section id="github" className="section section-alt">
      <div className="wrap">
        <Reveal>
          <div className="sec-header">
            <div className="sec-header-main">
              <span className="sec-eyebrow">Activity</span>
              <h2 className="sec-title">
                GitHub <em>contributions</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="gh-box">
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
                <span>View profile</span>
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
                  level0: "#171420",
                  level1: "#2e2152",
                  level2: "#4c3585",
                  level3: "#7c5cc4",
                  level4: "#a78bfa",
                }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Github;
