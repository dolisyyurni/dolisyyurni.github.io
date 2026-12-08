import PropTypes from "prop-types";
import { useInView } from "../hooks/useScrollReveal";
import "./Reveal.css";

/**
 * Scroll-triggered reveal wrapper with GPU-accelerated motion variants.
 */
const Reveal = ({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.12,
  className = "",
  as: Tag = "div",
  ...rest
}) => {
  const [ref, inView] = useInView({ threshold, once: true });

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? "is-visible" : ""} ${className}`}
      style={{
        "--reveal-delay": `${delay}ms`,
        "--reveal-duration": `${duration}ms`,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    "fade-up",
    "fade-down",
    "fade-left",
    "fade-right",
    "scale-up",
    "blur-in",
  ]),
  delay: PropTypes.number,
  duration: PropTypes.number,
  threshold: PropTypes.number,
  className: PropTypes.string,
  as: PropTypes.elementType,
};

export default Reveal;
