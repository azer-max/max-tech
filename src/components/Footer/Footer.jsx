import { Link } from "react-router-dom";
import { footerNav } from "../../data/navigation.js";
import MaxTechLogo from "../MaxTechLogo/MaxTechLogo.jsx";
import "./Footer.css";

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
            {footerNav.social.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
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
