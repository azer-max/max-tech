import logoSrc from "../../assets/images/max-tech-logo.jpg";
import "./MaxTechLogo.css";

export default function MaxTechLogo({
  animated = false,
  loop = false,
  className = "",
  title = "MAX TECH",
}) {
  const stateClass = animated ? (loop ? "is-looping" : "is-animated") : "is-static";

  return (
    <img
      className={`max-tech-logo ${stateClass} ${className}`}
      src={logoSrc}
      alt={title}
    />
  );
}
