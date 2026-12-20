import React from "react";

function BrandLogo({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-mark"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="#182333"
        stroke="#293647"
        strokeWidth="1.4"
      />
      <path
        d="M9.5 23V9.5H16.2C18.85 9.5 20.6 11.02 20.6 13.45C20.6 15.65 19.12 17.08 16.92 17.32L20.85 23H17.75L14.2 17.5H12.1V23H9.5ZM12.1 15.2H15.85C17.18 15.2 18 14.54 18 13.45C18 12.36 17.18 11.72 15.85 11.72H12.1V15.2Z"
        fill="#F4F7FB"
      />
      <rect x="22" y="20.4" width="2.9" height="2.6" rx="0.6" fill="#54D6E8" />
    </svg>
  );
}

export default BrandLogo;
