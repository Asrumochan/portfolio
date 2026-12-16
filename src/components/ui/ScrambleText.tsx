import { useScramble } from "../../hooks/useScramble";
import { cn } from "../../utils/cn";

type ScrambleTextProps = {
  text: string;
  play?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
};

/**
 * Decrypting text. An invisible copy of the final text reserves the space,
 * so the scrambling glyphs never cause layout shift.
 */
function ScrambleText({ text, play = true, delay = 0, duration = 1000, className }: ScrambleTextProps) {
  const { output } = useScramble(text, { play, delay, duration });

  return (
    <span className={cn("scramble", className)}>
      <span className="scramble-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="scramble-live" aria-hidden="true">
        {output}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

export default ScrambleText;
