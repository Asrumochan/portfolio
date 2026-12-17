import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { easeOut, fadeUp, lineGrow, stagger } from "../../animations/variants";
import { cn } from "../../utils/cn";
import ScrambleText from "./ScrambleText";

type SectionHeadingProps = {
  index: string;
  kicker: string;
  /** Headline sentence, e.g. "The developer" */
  title: string;
  /** Phrase shown in italic serif with the accent gradient, e.g. "behind the console." */
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
};

const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.85, ease: easeOut } },
};

/** Splits text into words that slide up from behind a mask, one after another. */
function RevealWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className={cn("word", className)}>
            <motion.span className="word-inner" variants={wordReveal}>
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

function SectionHeading({ index, kicker, title, accent, subtitle, align = "left" }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={cn("sec-head", align === "center" && "is-center")}
      variants={stagger(0.12)}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      <motion.span className="sec-kicker" variants={fadeUp}>
        <span className="sec-index">[{index}]</span>
        <ScrambleText text={kicker} play={inView} duration={700} />
      </motion.span>

      <motion.h2 className="sec-title" variants={stagger(0.06)}>
        <RevealWords text={title} />
        {accent ? (
          <>
            {" "}
            <RevealWords text={accent} className="is-accent" />
          </>
        ) : null}
      </motion.h2>

      <motion.span className="sec-rule" variants={lineGrow} aria-hidden="true" />

      {subtitle ? (
        <motion.p className="sec-sub" variants={fadeUp}>
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeading;
