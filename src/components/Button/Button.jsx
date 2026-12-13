import { Link } from "react-router-dom";
import "./Button.css";

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
}) {
  const className = `max-button max-button-${variant}`;

  if (to) {
    return (
      <Link className={className} to={to} onClick={onClick}>
        <span>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick} disabled={disabled}>
      <span>{children}</span>
    </button>
  );
}
