import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import logo from "../Assets/logo.png";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-inner">
        <div className="pf-footer-brand">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
            <img src={logo} alt="RJ logo" style={{ height: 22, width: "auto" }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-primary)" }}>
              {PROFILE.fullName}
            </span>
          </div>
          <p className="pf-footer-copy">
            © {year} Raj · Engineered with React &amp; care.
          </p>
        </div>

        <nav className="pf-footer-links" aria-label="Footer navigation">
          <a href="/#home">Home</a>
          <a href="/#about">About</a>
          <a href="/#skills">Skills</a>
          <a href="/#projects">Projects</a>
          <Link to="/resume">Resume</Link>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="pf-footer-socials">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-social-btn"
            aria-label="GitHub"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-social-btn"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={16} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="pf-social-btn"
            aria-label="Send email"
          >
            <HiOutlineMail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
