import React, { useEffect, useState } from "react";
import Particles from "react-tsparticles";

function Particle() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const handleChange = (event) => setReducedMotion(event.matches);
    if (media.addEventListener) {
      media.addEventListener("change", handleChange);
      return () => media.removeEventListener("change", handleChange);
    }
    return undefined;
  }, []);

  if (reducedMotion) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        fpsLimit: 60,
        particles: {
          number: {
            value: 44,
            density: {
              enable: true,
              value_area: 1400,
            },
          },
          color: {
            value: ["#c4b5fd", "#a78bfa", "#e9d5ff"],
          },
          shape: {
            type: "circle",
          },
          opacity: {
            value: 0.24,
            random: { enable: true, minimumValue: 0.06 },
            animation: {
              enable: true,
              speed: 0.45,
              minimumValue: 0.06,
              sync: false,
            },
          },
          size: {
            value: 1.8,
            random: { enable: true, minimumValue: 0.8 },
          },
          links: {
            enable: true,
            distance: 145,
            color: "#8b5cf6",
            opacity: 0.065,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.22,
            direction: "none",
            random: true,
            straight: false,
            outModes: {
              default: "out",
            },
          },
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: {
              enable: false,
            },
            onClick: {
              enable: false,
            },
            resize: true,
          },
        },
        detectRetina: true,
      }}
    />
  );
}

export default Particle;
