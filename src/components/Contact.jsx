import { useEffect, useState } from "react";
import { init, send } from "emailjs-com";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaInstagram,
  FaLine,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";
import Reveal from "./Reveal";
import "./Contact.css";

const SOCIAL_CHANNELS = [
  {
    name: "LINE",
    href: "https://line.me/ti/p/GrKcxyc5qX",
    Icon: FaLine,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/dolisyuu",
    Icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://ipb.link/linkedin-dolisy",
    Icon: FaLinkedinIn,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  useEffect(() => {
    init("ZuOK4LvDo0f2WhcST");
  }, []);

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
      message: formData.message,
    };

    send("service_g743mtc", "template_jb7a1me", emailParams)
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("Failed to send email:", error);
        setStatus("error");
      });
  };

  return (
    <div className="contact-container">
      <Reveal variant="fade-up" className="editorial-section-head editorial-section-head--centered">
        <span className="editorial-kicker">05 / Correspondence</span>
        <h2 className="editorial-title">
          Get in <em>Touch</em>
        </h2>
        <p className="editorial-lead">
          Open to technical collaborations, design conversations, or a friendly hello.
        </p>
      </Reveal>

      {/* Horizontal Logo-Only Social Links */}
      <Reveal variant="fade-up" delay={70} className="contact-social-row" aria-label="Social Media">
        {SOCIAL_CHANNELS.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-logo"
            aria-label={name}
            title={name}
          >
            <Icon aria-hidden="true" />
          </a>
        ))}
      </Reveal>

      <Reveal variant="fade-up" delay={130} className="contact-form-wrap">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Write your message here..."
              required
            />
          </div>

          {status === "success" && (
            <div className="form-feedback is-success" role="status">
              <FaCheckCircle aria-hidden="true" />
              <span>Your message has been sent. Thank you for reaching out!</span>
            </div>
          )}

          {status === "error" && (
            <div className="form-feedback is-error" role="alert">
              <FaExclamationCircle aria-hidden="true" />
              <span>Unable to send right now. Please try again or connect via LinkedIn.</span>
            </div>
          )}

          <button
            type="submit"
            className="submit-button"
            disabled={status === "sending"}
          >
            <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
            <FaPaperPlane className="submit-icon" aria-hidden="true" />
          </button>
        </form>
      </Reveal>
    </div>
  );
};

export default Contact;
