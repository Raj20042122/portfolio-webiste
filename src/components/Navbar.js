import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import { PROFILE } from "../data/portfolioData";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (location.pathname !== "/") return;

      const ids = ["home", "projects", "architecture", "about", "skills", "experience", "github", "contact"];
      const y = window.scrollY + 180;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const goSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === "/") {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="wrap nav-bar">
        <Link
          to="/"
          className="brand"
          aria-label="Raj home"
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <BrandLogo size={30} />
          <span className="brand-wordmark">
            raj<span className="brand-ext-dim">.dev</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
        </button>

        <nav id="site-nav" className={`nav-menu ${menuOpen ? "is-open" : ""}`} aria-label="Primary">
          <ul className="nav-links">
            <li>
              <a
                href="/#home"
                className={`nav-link ${location.pathname === "/" && active === "home" ? "is-active" : ""}`}
                onClick={(e) => goSection(e, "home")}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/#projects"
                className={`nav-link ${
                  location.pathname === "/project" ||
                  (location.pathname === "/" && ["projects", "architecture"].includes(active))
                    ? "is-active"
                    : ""
                }`}
                onClick={(e) => goSection(e, "projects")}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="/#about"
                className={`nav-link ${
                  location.pathname === "/about" ||
                  (location.pathname === "/" && ["skills", "about", "experience", "github"].includes(active))
                    ? "is-active"
                    : ""
                }`}
                onClick={(e) => goSection(e, "about")}
              >
                About
              </a>
            </li>
            <li>
              <Link
                to="/resume"
                className={`nav-link ${location.pathname === "/resume" ? "is-active" : ""}`}
              >
                Resume
              </Link>
            </li>
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-ext"
              >
                <span>GitHub</span>
                <FiArrowUpRight size={14} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
