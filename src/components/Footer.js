import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          {PROFILE.fullName} · © {year}
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="/#projects">Projects</a>
          <a href="/#skills">Skills</a>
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
      </div>
    </footer>
  );
}

export default Footer;
