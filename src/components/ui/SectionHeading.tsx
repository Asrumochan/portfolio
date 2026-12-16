import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, lineGrow, stagger } from "../../animations/variants";
import { cn } from "../../utils/cn";
import ScrambleText from "./ScrambleText";

type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
};

function SectionHeading({ index, kicker, title, accent, subtitle, align = "left" }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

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
        {kicker}
      </motion.span>

      <motion.h2 className="sec-title" variants={fadeUp}>
        <ScrambleText text={title} play={inView} />
        {accent ? (
          <>
            {" "}
            <span className="accent">
              <ScrambleText text={accent} play={inView} delay={180} />
            </span>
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
