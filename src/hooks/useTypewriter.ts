import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypewriterOptions = {
  /** Milliseconds per character. */
  speed?: number;
  /** Delay before typing starts, in ms. */
  delay?: number;
};

/** Types `text` out one character at a time. */
export function useTypewriter(text: string, { speed = 22, delay = 0 }: TypewriterOptions = {}) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    let interval = 0;
    let typed = 0;

    const timer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        typed += 1;
        setCount(typed);
        if (typed >= text.length) {
          window.clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [text, speed, delay, reduceMotion]);

  const visible = reduceMotion ? text.length : count;

  return { typed: text.slice(0, visible), done: visible >= text.length };
}
