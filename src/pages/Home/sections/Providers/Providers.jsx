import { useRef } from "react";
import {
  providerBrands,
  providerJunctions,
  providerLinks,
  providerNodes,
} from "../../../../data/providers.js";
import BackgroundSystem from "../../../../components/BackgroundSystem/BackgroundSystem.jsx";
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from "../../../../lib/gsapSetup.js";
import ProviderIcon from "./ProviderIcon.jsx";
import "./Providers.css";

registerGsap();

const points = {
  hub: { x: 50, y: 50 },
  ...Object.fromEntries(providerNodes.map((node) => [node.id, node])),
  ...Object.fromEntries(providerJunctions.map((node) => [node.id, node])),
};

const junctionBySide = {
  n: "jn",
  s: "js",
  w: "jw",
  e: "je",
};

const signalRoutes = providerNodes.map((node) => {
  const side = node.id.split("-")[0];
  const junction = points[junctionBySide[side]];

  return {
    id: node.id,
    path: [points.hub, junction, { x: node.x, y: node.y }],
  };
});

const SIGNAL_POOL = 5;

export default function Providers() {
  const mapRef = useRef(null);

  useGSAP(
    () => {
      const root = mapRef.current;
      if (!root || prefersReducedMotion()) {
        return;
      }

      const pulses = gsap.utils.toArray(".providers-pulse", root);
      const hub = root.querySelector(".providers-hub");
      let alive = true;
      const timers = [];

      const flashNode = (nodeId) => {
        const node = root.querySelector(`[data-node-id="${nodeId}"]`);
        const icon = node?.querySelector(".providers-node-icon");
        if (!icon) {
          return;
        }

        gsap.fromTo(
          icon,
          { boxShadow: "0 0 0 rgba(0, 240, 240, 0)", borderColor: "rgba(255,255,255,0.16)" },
          {
            boxShadow: "0 0 22px rgba(0, 240, 240, 0.65)",
            borderColor: "rgba(0, 240, 240, 0.7)",
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "power1.out",
          }
        );
      };

      const fireSignal = (pulse) => {
        if (!alive) {
          return;
        }

        const route = gsap.utils.random(signalRoutes);
        const [start, mid, end] = route.path;
        const travel = gsap.utils.random(0.55, 0.95);

        gsap.killTweensOf(pulse);
        gsap.set(pulse, {
          attr: { cx: start.x, cy: start.y, r: 1.1 },
          opacity: 0,
        });

        gsap.fromTo(
          hub,
          { boxShadow: "0 10px 28px rgba(0, 6, 18, 0.4), 0 0 0 rgba(0, 240, 240, 0)" },
          {
            boxShadow: "0 10px 28px rgba(0, 6, 18, 0.4), 0 0 24px rgba(0, 240, 240, 0.55)",
            duration: 0.16,
            yoyo: true,
            repeat: 1,
            ease: "power1.out",
          }
        );

        const tl = gsap.timeline({
          onComplete: () => {
            if (!alive) {
              return;
            }
            const wait = gsap.utils.random(0.35, 1.4);
            const timer = gsap.delayedCall(wait, () => fireSignal(pulse));
            timers.push(timer);
          },
        });

        tl.to(pulse, {
          opacity: 1,
          duration: 0.08,
          ease: "power1.out",
        })
          .to(pulse, {
            attr: { cx: mid.x, cy: mid.y },
            duration: travel * 0.38,
            ease: "power1.inOut",
          })
          .to(pulse, {
            attr: { cx: end.x, cy: end.y },
            duration: travel * 0.62,
            ease: "power1.in",
          })
          .to(
            pulse,
            {
              opacity: 0,
              attr: { r: 1.8 },
              duration: 0.18,
              ease: "power1.out",
              onStart: () => flashNode(route.id),
            },
            "-=0.05"
          );
      };

      pulses.forEach((pulse, index) => {
        const starter = gsap.delayedCall(index * 0.35 + gsap.utils.random(0.1, 0.6), () => {
          fireSignal(pulse);
        });
        timers.push(starter);
      });

      return () => {
        alive = false;
        timers.forEach((timer) => timer.kill());
      };
    },
    { scope: mapRef }
  );

  return (
    <BackgroundSystem variant="navy grid" className="providers-section" id="providers">
      <div className="page-container">
        <p className="section-eyebrow">Integrations</p>
        <h2>
          <span>Scale more.</span>
          <span>
            Connect you with <em>25+ data providers</em>.
          </span>
        </h2>

        <div ref={mapRef} className="providers-map" aria-hidden="true">
          <svg className="providers-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
            {providerLinks.map(([from, to]) => {
              const a = points[from];
              const b = points[to];
              return (
                <g key={`${from}-${to}`}>
                  <line className="providers-line-glow" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                  <line className="providers-line" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                </g>
              );
            })}

            {Array.from({ length: SIGNAL_POOL }, (_, index) => (
              <circle
                key={`pulse-${index}`}
                className="providers-pulse"
                cx="50"
                cy="50"
                r="1.1"
                opacity="0"
              />
            ))}
          </svg>

          <div className="providers-hub" style={{ left: "50%", top: "50%" }}>
            <ProviderIcon name="hub" />
          </div>

          {providerJunctions.map((node) => (
            <span
              key={node.id}
              className="providers-dot"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            />
          ))}

          {providerNodes.map((node) => (
            <div
              key={node.id}
              data-node-id={node.id}
              className={`providers-node providers-node--${node.labelPos}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span>{node.label}</span>
              <div className="providers-node-icon">
                <ProviderIcon name={node.icon} />
              </div>
            </div>
          ))}
        </div>

        <ul className="providers-mobile">
          {providerBrands.map((brand) => (
            <li key={brand.id}>
              <div className="providers-node-icon">
                <ProviderIcon name={brand.icon} />
              </div>
              <span>{brand.label}</span>
            </li>
          ))}
          <li className="providers-mobile-more">+21 more</li>
        </ul>
      </div>
    </BackgroundSystem>
  );
}
