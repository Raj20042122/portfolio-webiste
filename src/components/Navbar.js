import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import logo from "../Assets/logo.png";
import { PROFILE } from "../data/portfolioData";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 24);

      if (location.pathname === "/") {
        const sections = ["home", "about", "skills", "projects", "journey", "github", "contact"];
        const scrollPos = window.scrollY + 180;
        let current = "home";
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionLink = (event, sectionId) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location.pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const isHomeActive = location.pathname === "/" && activeSection === "home";
  const isAboutActive =
    location.pathname === "/about" ||
    (location.pathname === "/" &&
      ["about", "skills", "journey", "github"].includes(activeSection));
  const isProjectsActive =
    location.pathname === "/project" || (location.pathname === "/" && activeSection === "projects");
  const isResumeActive = location.pathname === "/resume";

  return (
    <header className={`pf-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="pf-container pf-nav-inner">
        <Link
          to="/"
          className="pf-brand"
          aria-label="Raj Portfolio Home"
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <img src={logo} alt="RJ monogram logo" className="pf-brand-logo" />
          <span>
            Raj<span className="pf-brand-dot">.</span>
          </span>
        </Link>

        <button
          type="button"
          className="pf-nav-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`pf-nav-menu ${menuOpen ? "is-open" : ""}`}
        >
          <ul className="pf-nav-links">
            <li>
              <a
                href="/#home"
                className={`pf-nav-link ${isHomeActive ? "is-active" : ""}`}
                onClick={(e) => handleSectionLink(e, "home")}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/#about"
                className={`pf-nav-link ${isAboutActive ? "is-active" : ""}`}
                onClick={(e) => handleSectionLink(e, "about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/#projects"
                className={`pf-nav-link ${isProjectsActive ? "is-active" : ""}`}
                onClick={(e) => handleSectionLink(e, "projects")}
              >
                Projects
              </a>
            </li>
            <li>
              <Link
                to="/resume"
                className={`pf-nav-link ${isResumeActive ? "is-active" : ""}`}
              >
                Resume
              </Link>
            </li>
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-github-btn"
                aria-label="Visit Raj's GitHub profile"
              >
                <FaGithub size={16} />
                <span>GitHub</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
