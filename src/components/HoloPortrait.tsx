import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import profilePhoto from "../assets/PXL_20260126_101507672.jpg";
import { profile } from "../constants/portfolioData";
import { easeOut } from "../animations/variants";
import { useMediaQuery } from "../hooks/useMediaQuery";

const tiltSpring = { stiffness: 60, damping: 18, mass: 0.8 };

function HoloPortrait() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-14, 14]), tiltSpring);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [12, -12]), tiltSpring);

  useEffect(() => {
    if (!finePointer || reduceMotion) {
      return;
    }

    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [finePointer, reduceMotion, pointerX, pointerY]);

  return (
    <motion.div
      className="holo"
      initial={{ opacity: 0, scale: 0.82, rotate: -20 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.3, delay: 0.25, ease: easeOut }}
    >
      <motion.div className="holo-stage" style={{ rotateX, rotateY, transformPerspective: 900 }}>
        <div className="holo-glow" />
        <div className="holo-ticks" />

        <svg className="holo-ring holo-ring--dots" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="49" pathLength={360} strokeDasharray="0.01 3" />
        </svg>

        <svg className="holo-ring holo-ring--arcs" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="holo-arc-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="holo-arc-stop-a" />
              <stop offset="1" className="holo-arc-stop-b" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="45.5"
            stroke="url(#holo-arc-gradient)"
            pathLength={100}
            strokeDasharray="20 3 7 3 30 3 12 3 16 3"
          />
        </svg>

        <svg className="holo-ring holo-ring--inner" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="41" />
        </svg>

        <div className="holo-orbit" aria-hidden="true">
          <span className="holo-sat" />
        </div>
        <div className="holo-orbit is-slow" aria-hidden="true">
          <span className="holo-sat" />
        </div>

        <div className="holo-frame">
          <img
            className="holo-photo"
            src={profilePhoto}
            alt={`Portrait of ${profile.name}`}
            loading="eager"
            decoding="async"
          />
          <span className="holo-tint" aria-hidden="true" />
          <span className="holo-scan" aria-hidden="true" />
        </div>

        <span className="holo-tag holo-tag--id" aria-hidden="true">
          ID // AP-2022
        </span>
        <span className="holo-tag holo-tag--status" aria-hidden="true">
          <span className="led is-alt" /> Online
        </span>
        <span className="holo-tag holo-tag--loc" aria-hidden="true">
          <FiMapPin /> {profile.location}
        </span>

        {/* Rotating circular stamp */}
        <div className="holo-badge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path id="holo-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text>
              <textPath href="#holo-badge-path" textLength={286} lengthAdjust="spacing">
                OPEN TO COLLABORATION • REMOTE READY • FULL STACK •
              </textPath>
            </text>
          </svg>
          <span className="holo-badge-core">✦</span>
        </div>
      </motion.div>

      <p className="holo-caption" aria-hidden="true">
        fig. 01 — the engineer, mid-deploy
      </p>
    </motion.div>
  );
}

export default HoloPortrait;
