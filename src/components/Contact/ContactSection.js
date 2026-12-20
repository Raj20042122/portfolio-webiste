import React, { useState } from "react";
import { FaCheck, FaCopy, FaGithub, FaLinkedinIn, FaPaperPlane, FaPhoneAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.text) setStatus({ type: "", text: "" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({
        type: "error",
        text: `Copy failed — you can email me directly at ${PROFILE.email}.`,
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email address, and message before sending.",
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    const subjectText = formData.subject.trim() || `Portfolio inquiry from ${trimmedName}`;
    const bodyText = `Hi Raj,\n\n${trimmedMessage}\n\n— ${trimmedName}\nReply to: ${trimmedEmail}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setStatus({
      type: "success",
      text: "Your email client should open with your message ready to send. Prefer copying? Use the direct email link on the left.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="pf-section pf-section-alt">
      <div className="pf-container">
        <div className="contact-grid">
          <Reveal>
            <div className="section-header" style={{ marginBottom: "1.5rem" }}>
              <span className="section-eyebrow">06 / Contact</span>
              <h2 className="section-title">
                Let&apos;s build something <span className="text-accent">meaningful.</span>
              </h2>
              <p className="section-subtitle">
                Open to software engineering, backend, and DevOps internships, collaborations, and interesting technical conversations.
              </p>
            </div>

            <div className="contact-info-list">
              <div className="contact-info-item" style={{ justifyContent: "space-between" }}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  style={{ display: "flex", alignItems: "center", gap: "0.95rem", textDecoration: "none", color: "inherit", minWidth: 0 }}
                >
                  <span className="contact-info-icon" aria-hidden="true">
                    <HiOutlineMail />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="contact-info-label">Email</span>
                    <span className="contact-info-value">{PROFILE.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pf-social-btn"
                  aria-label="Copy email address"
                  title="Copy email address"
                  style={{ flexShrink: 0, cursor: "pointer" }}
                >
                  {copied ? <FaCheck size={13} color="#34d399" /> : <FaCopy size={13} />}
                </button>
              </div>

              <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="contact-info-item">
                <span className="contact-info-icon" aria-hidden="true">
                  <FaPhoneAlt />
                </span>
                <span>
                  <span className="contact-info-label">Phone</span>
                  <span className="contact-info-value">{PROFILE.phone}</span>
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  <FaLinkedinIn />
                </span>
                <span>
                  <span className="contact-info-label">LinkedIn</span>
                  <span className="contact-info-value">linkedin.com/in/pratush-raj</span>
                </span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  <FaGithub />
                </span>
                <span>
                  <span className="contact-info-label">GitHub</span>
                  <span className="contact-info-value">github.com/{PROFILE.githubUsername}</span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="contact-form-panel">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="pf-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Alex Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="pf-field">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="pf-field">
                  <label htmlFor="contact-subject">Subject (Optional)</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Internship opportunity / Project collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="pf-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about what you're building or the role you have in mind..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status.text && (
                  <div
                    role="status"
                    className={`form-feedback ${
                      status.type === "success" ? "is-success" : "is-error"
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <button type="submit" className="pf-btn pf-btn-primary">
                  <span>Send Message</span>
                  <FaPaperPlane size={13} />
                </button>

                <p className="form-helper">
                  No third-party trackers — submitting launches your email app pre-filled to {PROFILE.email}.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
