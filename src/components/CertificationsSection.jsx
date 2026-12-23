import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import cert1 from "../assets/images/cert1.jpeg";
import Reveal from "./Reveal";
import "./CertificationsSection.css";

const CertificationsSection = () => {
  return (
    <section className="certifications-section" aria-labelledby="certifications-heading">
      <Reveal variant="fade-up" className="certification-spread">
        <div className="certification-media">
          <img
            src={cert1}
            alt="Career Essentials Certificate issued by Microsoft and LinkedIn"
            className="certification-thumb"
            loading="lazy"
          />
        </div>

        <div className="certification-body">
          <span className="editorial-kicker">03 / Credential · 2025</span>
          <h2 id="certifications-heading" className="certification-title">
            Career Essentials in <em>Cybersecurity</em>
          </h2>
          <p className="certification-issuer">
            Issued by Microsoft &amp; LinkedIn Learning, covering foundational threat
            landscape analysis, security hygiene, and network defense principles.
          </p>

          <div className="certification-footer">
            <span className="cert-verified">
              <FaCheckCircle aria-hidden="true" />
              <span>Verified Credential</span>
            </span>

            <a
              href="https://www.linkedin.com/learning/certificates/eb7e3d8867a2205555af7671df545d5eb6f671ef8e7a7d3cc01765d064ba9d1d?trk=share_certificate"
              target="_blank"
              rel="noopener noreferrer"
              className="certification-cta"
            >
              <span>Verify Certificate</span>
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default CertificationsSection;
