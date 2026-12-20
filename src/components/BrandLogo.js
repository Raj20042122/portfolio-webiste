import React from "react";

function BrandLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-mark-svg"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="#12101a"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <path
        d="M9.5 23V9.5H16.2C18.85 9.5 20.6 11.02 20.6 13.45C20.6 15.65 19.12 17.08 16.92 17.32L20.85 23H17.75L14.2 17.5H12.1V23H9.5ZM12.1 15.2H15.85C17.18 15.2 18 14.54 18 13.45C18 12.36 17.18 11.72 15.85 11.72H12.1V15.2Z"
        fill="#f3f2f6"
      />
      <rect x="22" y="20.4" width="2.8" height="2.6" rx="0.6" fill="#a78bfa" />
    </svg>
  );
}

export default BrandLogo;
