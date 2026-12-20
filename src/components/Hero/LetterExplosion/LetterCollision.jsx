import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LetterDisplay from "./LetterDisplay";

gsap.registerPlugin(ScrollTrigger);

// Deterministic pseudo-random value in [0, 1) for letter i.
const hash = (i) => {
  const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

const SLOGAN = ["Create,", "Learn,", "Iterate,", "Improve,", "Repeat."];

/**
 * The slogan as a signature line. While the hero scrolls away, each letter
 * drifts at its own speed and rotates slightly, so the line comes apart.
 */
export default function LetterCollision() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const container = ref.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const letters = container.querySelectorAll(".letter");
      const travel = window.innerHeight * 0.45;

      letters.forEach((letter, i) => {
        // Fixed per-letter speed and rotation so refreshes don't jump.
        const speed = 0.8 + hash(i) * 0.7;
        const rot = (hash(i + 97) - 0.5) * 30;

        gsap.fromTo(
          letter,
          { y: 0, rotation: 0 },
          {
            y: -(speed - 0.8) * travel,
            rotation: rot,
            ease: "none",
            immediateRender: false,
            // Starts with the first scroll and finishes as the hero leaves.
            scrollTrigger: {
              start: 0,
              end: () => window.innerHeight,
              scrub: 0.4,
            },
          },
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <p
      ref={ref}
      aria-label={SLOGAN.join(" ")}
      className="flex flex-wrap gap-x-[0.28em] text-[clamp(1.6rem,3.9vw,3.75rem)] font-semibold leading-none tracking-heading text-muted/70"
    >
      {SLOGAN.map((word) => (
        <LetterDisplay key={word} word={word} />
      ))}
    </p>
  );
}
