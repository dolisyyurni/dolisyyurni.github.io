import { useEffect, useState } from "react";
import { init, send } from "emailjs-com";
import {
  FaCheck,
  FaCheckCircle,
  FaCopy,
  FaEnvelope,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaGithub,
  FaInstagram,
  FaLine,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaWhatsapp,
} from "react-icons/fa";
import Reveal from "./Reveal";
import "./Contact.css";

const CONTACT_EMAIL = "yurnidolisy@gmail.com";
const CONTACT_PHONE = "+62 83801999407";
const WHATSAPP_URL = "https://wa.me/6283801999407";

const INQUIRY_TOPICS = [
  "Collaboration",
  "Internship / Role",
  "Project Inquiry",
  "General",
];

const PROFESSIONAL_CHANNELS = [
  {
    name: "LinkedIn",
    handle: "in/dolisy-febriani-yurni",
    href: "https://www.linkedin.com/in/dolisy-febriani-yurni/",
    Icon: FaLinkedinIn,
  },
  {
    name: "GitHub",
    handle: "@dolisyyurni",
    href: "https://github.com/dolisyyurni",
    Icon: FaGithub,
  },
  {
    name: "Instagram",
    handle: "@dolisyuu",
    href: "https://instagram.com/dolisyuu",
    Icon: FaInstagram,
  },
  {
    name: "LINE",
    handle: "Direct message",
    href: "https://line.me/ti/p/GrKcxyc5qX",
    Icon: FaLine,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Collaboration",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    init("ZuOK4LvDo0f2WhcST");
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = CONTACT_EMAIL;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (status === "success" || status === "error") {
      setStatus("idle");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    const emailParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: `[${formData.topic}]\n\n${formData.message}`,
    };

    send("service_g743mtc", "template_jb7a1me", emailParams)
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", topic: "Collaboration", message: "" });
      })
      .catch((error) => {
        console.error("Failed to send email:", error);
        setStatus("error");
      });
  };

  return (
    <div className="contact-container">
      <div className="contact-grid">
        {/* Left: Direct Professional Information */}
        <Reveal variant="fade-up" className="contact-info-column">
          <span className="editorial-kicker">06 / Get in Touch</span>
          <h2 className="contact-heading">
            Let&apos;s build something <em>meaningful</em> together.
          </h2>
          <p className="contact-lead">
            Whether you&apos;re hiring for an internship, looking for a thoughtful web
            developer to collaborate with, or simply want to discuss an idea — my inbox
            is always open.
          </p>

          <div className="contact-availability">
            <span className="availability-dot" aria-hidden="true" />
            <span>Open to internships, freelance &amp; research collaborations</span>
          </div>

          {/* Direct Email Card with One-Click Copy */}
          <div className="email-card">
            <div className="email-card-left">
              <span className="email-card-icon" aria-hidden="true">
                <FaEnvelope />
              </span>
              <div className="email-card-meta">
                <span className="email-card-label">Direct Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="email-card-address">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <button
              type="button"
              className={`copy-email-btn ${copied ? "is-copied" : ""}`}
              onClick={handleCopyEmail}
              aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
            >
              {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          {/* Phone / WhatsApp Card */}
          <div className="email-card">
            <div className="email-card-left">
              <span className="email-card-icon is-sage" aria-hidden="true">
                <FaWhatsapp />
              </span>
              <div className="email-card-meta">
                <span className="email-card-label">Phone / WhatsApp</span>
                <a href="tel:+6283801999407" className="email-card-address">
                  {CONTACT_PHONE}
                </a>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="copy-email-btn"
              aria-label="Chat via WhatsApp"
            >
              <span>Message</span>
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>

          <div className="contact-location-row">
            <FaMapMarkerAlt aria-hidden="true" />
            <span>Bogor, West Java, Indonesia · IPB University (WIB / UTC+7)</span>
          </div>

          {/* Structured Professional Social Directory */}
          <div className="contact-channels" aria-label="Professional Profiles">
            <span className="channels-label">Connect Elsewhere</span>
            <div className="channels-grid">
              {PROFESSIONAL_CHANNELS.map(({ name, handle, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-card"
                >
                  <span className="channel-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="channel-text">
                    <span className="channel-name">{name}</span>
                    <span className="channel-handle">{handle}</span>
                  </div>
                  <FaExternalLinkAlt className="channel-ext" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: Elevated Editorial Inquiry Form */}
        <Reveal variant="fade-up" delay={110} className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3 className="form-title">Send a Message</h3>
              <p className="form-subtitle">
                Typically responds within 24–48 hours.
              </p>
            </div>

            <div className="form-group">
              <span className="field-label">Topic</span>
              <div className="topic-pills" role="radiogroup" aria-label="Inquiry topic">
                {INQUIRY_TOPICS.map((topic) => {
                  const selected = formData.topic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`topic-pill ${selected ? "is-selected" : ""}`}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, topic }))
                      }
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="field-label">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="field-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message" className="field-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me a little about the role, project, or idea you'd like to discuss..."
                required
              />
            </div>

            {status === "success" && (
              <div className="form-feedback is-success" role="status">
                <FaCheckCircle aria-hidden="true" />
                <span>Message received! Thank you for reaching out — I&apos;ll reply soon.</span>
              </div>
            )}

            {status === "error" && (
              <div className="form-feedback is-error" role="alert">
                <FaExclamationCircle aria-hidden="true" />
                <span>
                  Unable to send right now. Please email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="submit-button"
              disabled={status === "sending"}
            >
              <span>{status === "sending" ? "Sending message…" : "Send Message"}</span>
              <FaPaperPlane className="submit-icon" aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
