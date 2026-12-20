import React from "react";
import AboutSection from "./AboutSection";
import Techstack from "./Techstack";
import Timeline from "./Timeline";
import Github from "./Github";

function About() {
  return (
    <div style={{ paddingTop: "var(--nav-h)" }}>
      <AboutSection />
      <Techstack />
      <Timeline />
      <Github />
    </div>
  );
}

export default About;
