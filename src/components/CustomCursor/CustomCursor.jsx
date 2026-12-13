import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cursor = cursorRef.current;

    if (!finePointer || reduced || !cursor) {
      return undefined;
    }

    document.body.classList.add("has-custom-cursor");

    const move = (event) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };

    const enter = (event) => {
      const target = event.target.closest("a, button, [data-cursor]");
      cursor.classList.toggle("is-expanded", Boolean(target));
      cursor.classList.toggle("is-card", Boolean(event.target.closest("[data-cursor='card']")));
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", enter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", enter);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}
