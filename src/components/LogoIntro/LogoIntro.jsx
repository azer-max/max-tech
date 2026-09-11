import { useEffect, useState } from "react";
import MaxTechLogo from "../MaxTechLogo/MaxTechLogo.jsx";
import "./LogoIntro.css";

const STORAGE_KEY = "max-tech-intro-seen";

export default function LogoIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return !sessionStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 200
      : 2400;

    const hide = window.setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(hide);
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div className="logo-intro" aria-hidden="true">
      <MaxTechLogo animated className="logo-intro-mark" />
    </div>
  );
}
