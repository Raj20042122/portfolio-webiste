import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import ArchitectureShowcase from "./components/Projects/ArchitectureShowcase";
import Techstack from "./components/About/Techstack";
import AboutSection from "./components/About/AboutSection";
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
      <Projects />
      <ArchitectureShowcase />
      <AboutSection />
      <Techstack />
      <Timeline />
      <Github />
      <ContactSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="App">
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
