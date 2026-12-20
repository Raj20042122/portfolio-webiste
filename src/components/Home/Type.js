import React, { useEffect, useState } from "react";
import { PROFILE } from "../../data/portfolioData";

function Type() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-role-row" aria-live="polite">
      <span className="hero-role-prompt" aria-hidden="true">
        &gt;
      </span>
      <span key={PROFILE.roles[index]} className="hero-role-text">
        {PROFILE.roles[index]}
      </span>
      <span className="hero-role-caret" aria-hidden="true" />
    </div>
  );
}

export default Type;
