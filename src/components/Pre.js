import React from "react";
import logo from "../Assets/logo.png";

function Pre({ load }) {
  return (
    <div id={load ? "preloader" : "preloader-none"} aria-hidden={!load}>
      <div className="preloader-mark">
        <img src={logo} alt="" style={{ height: 34, width: "auto", opacity: 0.92 }} />
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}

export default Pre;
