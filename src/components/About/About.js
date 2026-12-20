import React from "react";
import AboutSection from "./AboutSection";
import Techstack from "./Techstack";
import Timeline from "./Timeline";
import Github from "./Github";

function About() {
  return (
    <div style={{ paddingTop: "var(--nav-height)" }}>
      <AboutSection />
      <div className="pf-divider" aria-hidden="true" />
      <Techstack />
      <div className="pf-divider" aria-hidden="true" />
      <Timeline />
      <div className="pf-divider" aria-hidden="true" />
      <Github />
    </div>
  );
}

export default About;
