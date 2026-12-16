import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gold→cherry beam across the top showing page scroll progress. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export default ScrollProgress;
