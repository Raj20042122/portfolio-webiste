import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <BrandLogo size={24} />
          <span>
            raj<span className="brand-ext-dim">.dev</span>
          </span>
          <span style={{ fontWeight: 400, color: "var(--ink-muted)", fontSize: "0.8rem" }}>
            · © {year} {PROFILE.fullName}
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <a href="/#projects">Projects</a>
          <a href="/#architecture">Architecture</a>
          <a href="/#about">About</a>
          <Link to="/resume">Resume</Link>
          <a href="/#contact">Contact</a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>

        <button type="button" onClick={scrollTop} className="back-top-btn" aria-label="Back to top">
          <FiArrowUp size={13} />
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
}

export default Footer;
