import { useEffect, useRef } from "react";
import "./NetworkCanvas.css";

function createNodes(count, width, height) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    r: Math.random() * 1.4 + 0.8,
    pulse: Math.random() * Math.PI * 2,
  }));
}

export default function NetworkCanvas({ density = 42, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;

    if (!canvas || reduced) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    let nodes = [];
    let pulses = [];

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = createNodes(mobile ? Math.min(18, density) : density, width, height);
    };

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      nodes.forEach((node, index) => {
        node.x += node.vx + pointer.x * 0.12;
        node.y += node.vy + pointer.y * 0.08;
        node.pulse += 0.02;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        for (let next = index + 1; next < nodes.length; next += 1) {
          const other = nodes[next];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 240, ${0.12 - dist / 1600})`;
            ctx.lineWidth = 1;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        const glow = 0.35 + Math.sin(node.pulse) * 0.25;
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 255, 255, ${glow})`;
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (frame % 90 === 0 && nodes.length > 2) {
        const from = nodes[Math.floor(Math.random() * nodes.length)];
        const to = nodes[Math.floor(Math.random() * nodes.length)];
        pulses.push({ from, to, t: 0 });
      }

      pulses = pulses.filter((pulse) => pulse.t < 1);
      pulses.forEach((pulse) => {
        pulse.t += 0.012;
        const x = pulse.from.x + (pulse.to.x - pulse.from.x) * pulse.t;
        const y = pulse.from.y + (pulse.to.y - pulse.from.y) * pulse.t;
        ctx.beginPath();
        ctx.fillStyle = "rgba(0, 255, 255, 0.85)";
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      frame += 1;
      requestId = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.4;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };

    let requestId = 0;
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(requestId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={`network-canvas ${className}`} aria-hidden="true" />;
}
