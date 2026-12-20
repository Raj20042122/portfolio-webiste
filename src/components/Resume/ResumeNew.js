import React, { useEffect, useState } from "react";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import resumePdf from "../../Assets/Resume_raj.pdf";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ""}/pdf.worker.min.js`;

function ResumeNew() {
  const [pageWidth, setPageWidth] = useState(860);
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    const updateWidth = () => {
      const available = window.innerWidth - 72;
      setPageWidth(Math.max(280, Math.min(880, available)));
    };
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <section className="resume-page">
      <div className="pf-container">
        <Reveal>
          <div className="resume-toolbar">
            <div>
              <span className="section-eyebrow">Curriculum Vitae</span>
              <h1 className="section-title" style={{ marginBottom: "0.35rem" }}>
                {PROFILE.fullName}&apos;s <span className="text-accent">Resume</span>
              </h1>
              <p className="section-subtitle">
                Software engineering, Bus Booking Platform, EventViewz startup experience, Microsoft Azure certifications, and education.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={resumePdf}
                download="Resume_raj.pdf"
                className="pf-btn pf-btn-primary"
              >
                <FaDownload size={13} />
                <span>Download PDF</span>
              </a>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-btn pf-btn-secondary"
              >
                <span>Open in New Tab</span>
                <FaExternalLinkAlt size={11} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="resume-viewer-shell">
            {pdfError ? (
              <div className="resume-fallback">
                <p>Unable to render the inline PDF preview in this browser.</p>
                <a
                  href={resumePdf}
                  download="Resume_raj.pdf"
                  className="pf-btn pf-btn-primary"
                  style={{ marginTop: "0.75rem" }}
                >
                  <FaDownload size={13} />
                  <span>Download Resume_raj.pdf</span>
                </a>
              </div>
            ) : (
              <Document
                file={resumePdf}
                loading={
                  <div className="resume-fallback">Loading resume preview…</div>
                }
                onLoadError={() => setPdfError(true)}
                className="d-flex justify-content-center"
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
