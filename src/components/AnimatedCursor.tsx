import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../utils/cn";

const INTERACTIVE = "a, button, [role='button'], [role='tab'], label, summary, .orbit-node";
const TEXT_INPUT = "input, textarea, select, [contenteditable='true']";

/** Targeting-reticle cursor. Only mounts for mouse users who allow motion. */
function AnimatedCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduceMotion = useReducedMotion();

  return finePointer && !reduceMotion ? <Reticle /> : null;
}

function Reticle() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 });
  const glowX = useSpring(x, { stiffness: 90, damping: 22 });
  const glowY = useSpring(y, { stiffness: 90, damping: 22 });

  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-reticle");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      setHidden(Boolean(target?.closest(TEXT_INPUT)));
      setHovering(Boolean(target?.closest(INTERACTIVE)));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setHidden(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      root.classList.remove("has-reticle");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className={cn("cursor-layer cursor-glow", hidden && "is-hidden")}
        style={{ x: glowX, y: glowY }}
        aria-hidden="true"
      />
      <motion.div
        className={cn(
          "cursor-layer cursor-ring",
          hovering && "is-hover",
          pressed && "is-down",
          hidden && "is-hidden",
        )}
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
      >
        <div className="cursor-ring-inner" />
      </motion.div>
      <motion.div
        className={cn("cursor-layer cursor-dot", hidden && "is-hidden")}
        style={{ x, y }}
        aria-hidden="true"
      />
    </>
  );
}

export default AnimatedCursor;
