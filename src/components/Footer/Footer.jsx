import { Link } from "react-router-dom";
import { footerNav } from "../../data/navigation.js";
import MaxTechLogo from "../MaxTechLogo/MaxTechLogo.jsx";
import "./Footer.css";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20h-3.37v-5.6c0-1.34-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.7V8.5h3.23v1.57h.05c.45-.85 1.55-1.75 3.19-1.75 3.41 0 4.04 2.24 4.04 5.16V20Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M18.9 3H21l-6.55 7.49L22 21h-5.6l-4.38-5.72L7.1 21H5l7.02-8.02L2.5 3h5.74l3.96 5.24L18.9 3Zm-1.96 16.2h1.55L7.18 4.7H5.52l11.42 14.5Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.58a2.98 2.98 0 1 1 0-5.96 2.98 2.98 0 0 1 0 5.96Zm5.86-7.76a1.07 1.07 0 1 1-2.15 0 1.07 1.07 0 0 1 2.15 0Zm3.05 1.09c-.07-1.45-.4-2.74-1.46-3.8-1.06-1.06-2.35-1.39-3.8-1.46-1.5-.08-5.98-.08-7.48 0-1.44.07-2.73.39-3.8 1.45-1.06 1.07-1.38 2.36-1.46 3.81-.08 1.5-.08 5.98 0 7.48.07 1.45.4 2.74 1.46 3.8 1.07 1.07 2.36 1.39 3.8 1.46 1.5.08 5.98.08 7.48 0 1.45-.07 2.74-.4 3.8-1.46 1.07-1.06 1.39-2.35 1.46-3.8.08-1.5.08-5.98 0-7.48Zm-1.92 9.09a3.14 3.14 0 0 1-1.77 1.77c-1.23.49-4.14.38-5.49.38s-4.27.11-5.49-.38a3.14 3.14 0 0 1-1.77-1.77c-.49-1.22-.38-4.14-.38-5.49s-.1-4.27.38-5.49A3.14 3.14 0 0 1 6.48 4.2c1.22-.49 4.14-.38 5.49-.38s4.27-.1 5.49.38a3.14 3.14 0 0 1 1.77 1.77c.49 1.22.38 4.14.38 5.49s.1 4.27-.38 5.49Z"
      />
    </svg>
  );
}

const socialIcons = {
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Instagram: InstagramIcon,
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container site-footer-grid">
        <div>
          <MaxTechLogo className="site-footer-logo" />
          <p>
            Network. Data. Technology. Intelligence. Digital solutions built around
            the way your business needs to move.
          </p>
        </div>

        <div>
          <h2>Navigation</h2>
          {footerNav.navigation.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <h2>Services</h2>
          {footerNav.services.map((item) => (
            <Link key={item.label} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <h2>Contact</h2>
          {footerNav.contact.map((item) => (
            <Link key={item.label} to={item.path}>
              {item.label}
            </Link>
          ))}
          <div className="site-footer-social">
            {footerNav.social.map((item, index) => {
              const Icon = socialIcons[item.label];
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`site-footer-social-link is-${item.label.toLowerCase()}`}
                  style={{ "--social-delay": `${index * 0.18}s` }}
                  aria-label={item.label}
                >
                  {Icon ? <Icon /> : null}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="page-container site-footer-bottom">
        <p>© 2026 MAX TECH</p>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/domain-search">Domain Search</Link>
        </div>
      </div>
    </footer>
  );
}
