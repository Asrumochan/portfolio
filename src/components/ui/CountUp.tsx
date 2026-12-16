import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { easeOut } from "../../animations/variants";

type CountUpProps = {
  to: number;
  suffix?: string;
  /** Zero-pad to this many digits (HUD style, e.g. 04). */
  pad?: number;
  /** Seconds. */
  duration?: number;
};

/** Counts from 0 to `to` the first time it scrolls into view. */
function CountUp({ to, suffix = "", pad = 2, duration = 1.8 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: easeOut,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, to, duration]);

  const shown = reduceMotion ? to : value;

  return (
    <span ref={ref}>
      {String(shown).padStart(pad, "0")}
      {suffix}
    </span>
  );
}

export default CountUp;
