import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CustomEase from "gsap/CustomEase";

let registered = false;

export function registerGsap() {
  if (registered) {
    return;
  }

  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  try {
    CustomEase.create("maxtech", "0.16,1,0.3,1");
  } catch {
    gsap.defaults({ ease: "expo.out" });
  }
  registered = true;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
