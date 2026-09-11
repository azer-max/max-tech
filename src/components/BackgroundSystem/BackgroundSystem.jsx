import "./BackgroundSystem.css";

export default function BackgroundSystem({
  variant = "grid",
  glow = true,
  children,
  className = "",
  id,
}) {
  return (
    <div
      id={id}
      className={`background-system ${variant
        .split(" ")
        .map((item) => `background-${item}`)
        .join(" ")} ${className}`}
    >
      {glow ? <div className="background-glow" /> : null}
      {variant === "lines" ? <div className="background-lines" /> : null}
      {children}
    </div>
  );
}
