import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$<>/\\[]{}=+*";

type ScrambleOptions = {
  /** Start (or wait) — flip to true to run the decrypt animation. */
  play?: boolean;
  /** Total decrypt time in ms. */
  duration?: number;
  /** Delay before starting, in ms. */
  delay?: number;
};

/**
 * "Decrypts" text: random glyphs resolve left-to-right into the final string.
 * Spaces are preserved so the text keeps its word shape while scrambling.
 */
export function useScramble(
  text: string,
  { play = true, duration = 1100, delay = 0 }: ScrambleOptions = {},
) {
  const reduceMotion = useReducedMotion();
  const [output, setOutput] = useState(text);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (!play || reduceMotion) {
      return;
    }

    let frame = 0;
    let start = 0;
    let lastPaint = 0;

    const tick = (now: number) => {
      if (!start) {
        start = now;
      }

      const progress = Math.min(1, (now - start) / duration);

      if (now - lastPaint > 45 || progress === 1) {
        lastPaint = now;
        const revealed = Math.floor(progress * text.length);
        let next = "";

        for (let i = 0; i < text.length; i += 1) {
          const character = text[i];
          next +=
            character === " " || i < revealed
              ? character
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }

        setOutput(next);
      }

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [play, reduceMotion, text, duration, delay, runId]);

  const replay = useCallback(() => setRunId((id) => id + 1), []);

  return { output: reduceMotion ? text : output, replay };
}
