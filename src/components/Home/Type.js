import React, { useEffect, useState } from "react";
import { PROFILE } from "../../data/portfolioData";

function Type() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-role" aria-live="polite">
      <span className="hero-role-prefix" aria-hidden="true">
        /
      </span>
      <span key={PROFILE.roles[index]} className="hero-role-word">
        {PROFILE.roles[index]}
      </span>
    </div>
  );
}

export default Type;
