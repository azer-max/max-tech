import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { primaryNav } from "../../data/navigation.js";
import MaxTechLogo from "../MaxTechLogo/MaxTechLogo.jsx";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="MAX TECH home">
          <MaxTechLogo className="navbar-logo-mark" />
        </Link>

        <nav className="navbar-center" aria-label="Primary">
          {primaryNav.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          <Link className="navbar-domain" to="/domain-search">
            Search Domain
          </Link>
          <Link className="navbar-talk" to="/contact">
            Let's Talk →
          </Link>
          <button
            className={`navbar-menu-button ${open ? "is-open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>

        <div className={`navbar-mobile ${open ? "is-open" : ""}`}>
          <nav aria-label="Mobile">
            {primaryNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/domain-search" onClick={() => setOpen(false)}>
              Search Domain
            </Link>
            <Link className="navbar-talk" to="/contact" onClick={() => setOpen(false)}>
              Let's Talk →
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
