import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import profilePhoto from "../assets/PXL_20260126_101507672.jpg";
import { easeOut } from "../animations/variants";
import { cn } from "../utils/cn";

const BOOT_STEPS = [
  { label: "Initializing core systems", at: 0 },
  { label: "Calibrating holo-display", at: 30 },
  { label: "Loading mission archive", at: 55 },
  { label: "Establishing secure uplink", at: 80 },
];

const BOOT_DURATION = 2100;

type LoaderProps = {
  onComplete: () => void;
};

function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Warm the browser cache so the hero portrait is ready when the boot ends
    const preload = new Image();
    preload.src = profilePhoto;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduceMotion ? 500 : BOOT_DURATION;
    const start = performance.now();
    let frame = 0;
    let finishTimer = 0;
    let cancelled = false;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }

      // Hold briefly for web fonts (max 1.2s) to avoid a flash of fallback type
      const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
      const timeout = new Promise((resolve) => window.setTimeout(resolve, 1200));
      Promise.race([fontsReady, timeout]).then(() => {
        if (!cancelled) {
          finishTimer = window.setTimeout(onComplete, 250);
        }
      });
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="boot"
      role="status"
      aria-label="Loading portfolio"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: easeOut } }}
    >
      <span className="boot-corner tl">SYS.BOOT // v2.6</span>
      <span className="boot-corner br">Secure channel</span>

      <motion.div
        className="boot-center"
        exit={{ scale: 1.15, opacity: 0, transition: { duration: 0.6, ease: easeOut } }}
      >
        <div className="boot-reactor" aria-hidden="true">
          <span className="boot-ring r1" />
          <span className="boot-ring r2" />
          <span className="boot-ring r3" />
          <span className="boot-ring r4" />
          <span className="boot-pct">
            {String(progress).padStart(2, "0")}
            <small>%</small>
          </span>
        </div>

        <p className="boot-title">
          ASRUMOCHAN<span>//</span>OS
        </p>

        <div className="boot-bar" aria-hidden="true">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <ul className="boot-log" aria-hidden="true">
          {BOOT_STEPS.map((step, index) => {
            const next = BOOT_STEPS[index + 1]?.at ?? 100;
            const done = progress >= next;
            const active = !done && progress >= step.at;

            return (
              <li key={step.label} className={cn("boot-line", active && "is-active", done && "is-done")}>
                <span>&gt; {step.label}</span>
                <span className="boot-status">{done ? "OK" : active ? "···" : "--"}</span>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default Loader;
