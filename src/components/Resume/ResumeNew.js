import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import resumePdf from "../../Assets/Resume_raj.pdf";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ""}/pdf.worker.min.js`;

function ResumeNew() {
  const [pageWidth, setPageWidth] = useState(840);
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    const updateWidth = () => {
      setPageWidth(Math.max(280, Math.min(860, window.innerWidth - 72)));
    };
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <section className="resume-page">
      <div className="wrap">
        <Reveal>
          <div className="resume-top">
            <div>
              <span className="sec-eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
                Curriculum Vitae
              </span>
              <h1 className="sec-title" style={{ fontSize: "clamp(2rem, 4vw, 2.85rem)" }}>
                {PROFILE.fullName}&apos;s <em>resume</em>
              </h1>
            </div>

            <div className="btn-row">
              <a href={resumePdf} download="Resume_raj.pdf" className="btn btn-primary">
                <FiDownload size={14} />
                <span>Download PDF</span>
              </a>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <span>Open tab</span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="resume-shell">
            {pdfError ? (
              <div className="resume-msg">
                <p>Inline preview isn&apos;t available in this browser.</p>
                <a href={resumePdf} download="Resume_raj.pdf" className="btn btn-primary">
                  <FiDownload size={14} />
                  <span>Download Resume_raj.pdf</span>
                </a>
              </div>
            ) : (
              <Document
                file={resumePdf}
                loading={<div className="resume-msg">Loading preview…</div>}
                onLoadError={() => setPdfError(true)}
              >
                <Page
                  pageNumber={1}
                  width={pageWidth}
                  renderTextLayer={false}
                  renderAnnotationLayer={true}
                />
              </Document>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ResumeNew;
