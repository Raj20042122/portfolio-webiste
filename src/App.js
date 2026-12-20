import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Preloader from "./components/Pre";
import Navbar from "./components/Navbar";
import Particle from "./components/Particle";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./components/Home/Home";
import AboutSection from "./components/About/AboutSection";
import Techstack from "./components/About/Techstack";
import Projects from "./components/Projects/Projects";
import Timeline from "./components/About/Timeline";
import Github from "./components/About/Github";
import ContactSection from "./components/Contact/ContactSection";
import About from "./components/About/About";
import Resume from "./components/Resume/ResumeNew";
import Footer from "./components/Footer";
import "./style.css";

function LandingPage() {
  return (
    <>
      <Home />
      <div className="pf-divider" aria-hidden="true" />
      <AboutSection />
      <div className="pf-divider" aria-hidden="true" />
      <Techstack />
      <div className="pf-divider" aria-hidden="true" />
      <Projects />
      <div className="pf-divider" aria-hidden="true" />
      <Timeline />
      <div className="pf-divider" aria-hidden="true" />
      <Github />
      <div className="pf-divider" aria-hidden="true" />
      <ContactSection />
    </>
  );
}

function App() {
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Preloader load={load} />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <Particle />
        <Navbar />
        <ScrollToTop />
        <main id="main-content" className="app-main">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Projects standalone />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
