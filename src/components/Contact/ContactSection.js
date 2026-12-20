import React, { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import Reveal from "../Reveal";
import { PROFILE } from "../../data/portfolioData";

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (msg.text) setMsg({ type: "", text: "" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setMsg({ type: "err", text: `Copy unavailable — reach me at ${PROFILE.email}.` });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const body = form.message.trim();

    if (!name || !email || !body) {
      setMsg({ type: "err", text: "Please fill in your name, email, and message." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg({ type: "err", text: "Please enter a valid email address." });
      return;
    }

    const subject = form.subject.trim() || `Message from ${name}`;
    const mailBody = `Hi Raj,\n\n${body}\n\n— ${name}\nReply to: ${email}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(mailBody)}`;
    setMsg({
      type: "ok",
      text: "Opening your email client with the message pre-filled.",
    });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="band">
      <div className="wrap">
        <Reveal>
          <div className="band-head">
            <span className="band-label">Contact</span>
            <div>
              <h2 className="band-title">
                Get in <em>touch</em>
              </h2>
              <p className="band-desc">
                Available for software engineering, frontend, and DevOps roles or project collaborations.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="contact-layout">
            <div className="contact-rows">
              <div className="contact-row">
                <div>
                  <span className="contact-row-key">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-row-val">
                    {PROFILE.email}
                  </a>
                </div>
                <button type="button" onClick={copyEmail} className="copy-btn">
                  {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-row-key">Phone</span>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="contact-row-val">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-row-key">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row-val"
                  >
                    linkedin.com/in/pratush-raj
                  </a>
                </div>
                <FiArrowUpRight size={15} style={{ color: "var(--ink-muted)" }} />
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-row-key">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row-val"
                  >
                    github.com/{PROFILE.githubUsername}
                  </a>
                </div>
                <FiArrowUpRight size={15} style={{ color: "var(--ink-muted)" }} />
              </div>
            </div>

            <form className="flat-form" onSubmit={onSubmit} noValidate>
              <div className="flat-row-2">
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={onChange}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  name="subject"
                  type="text"
                  placeholder="Optional"
                  value={form.subject}
                  onChange={onChange}
                />
              </div>

              <div className="field">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  placeholder="Write a short note..."
                  value={form.message}
                  onChange={onChange}
                  required
                />
              </div>

              {msg.text && (
                <div role="status" className={`form-msg ${msg.type}`}>
                  {msg.text}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-solid">
                  Send message
                </button>
              </div>
              <p className="form-note">
                Submitting opens your default mail app addressed to {PROFILE.email}.
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
