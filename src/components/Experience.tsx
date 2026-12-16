import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { FiBriefcase, FiCalendar } from "react-icons/fi";
import { experience } from "../constants/portfolioData";
import { scaleIn, slideIn } from "../animations/variants";
import { cn } from "../utils/cn";
import SectionHeading from "./ui/SectionHeading";

const fromLeft = slideIn("left");
const fromRight = slideIn("right");

function Experience() {
  const logRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: logRef, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const headTop = useTransform(fill, (value) => `${value * 100}%`);

  return (
    <section id="experience" className="section">
      <span className="section-glow" style={{ bottom: "-10%", right: "-30%" }} aria-hidden="true" />

      <SectionHeading
        index="04"
        kicker="Flight Log"
        title="Career"
        accent="Trajectory"
        subtitle="A snapshot of my journey building scalable products across teams and domains."
      />

      <div className="log" ref={logRef}>
        <div className="log-rail" aria-hidden="true">
          <motion.div className="log-rail-fill" style={{ scaleY: fill }} />
          <motion.div className="log-rail-head" style={{ top: headTop }} />
        </div>

        <ol className="log-list">
          {experience.map((item, index) => {
            const isLeft = index % 2 === 0;
            const isEducation = item.kind === "education";
            const isCurrent = item.period.includes("Present");
            const Icon = isEducation ? FaGraduationCap : FiBriefcase;

            return (
              <motion.li
                key={`${item.period}-${item.role}`}
                className={cn("log-entry", isLeft ? "is-left" : "is-right")}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.35 }}
              >
                <motion.div className={cn("log-node", isEducation && "is-edu")} variants={scaleIn} aria-hidden="true">
                  <Icon />
                </motion.div>

                <motion.article className="hud-panel hud-corners log-card" variants={isLeft ? fromLeft : fromRight}>
                  <header className="log-meta">
                    <span className="log-id">LOG_{String(index + 1).padStart(2, "0")}</span>
                    <span className="log-date">
                      <FiCalendar aria-hidden="true" /> {item.period}
                    </span>
                  </header>
                  <h3 className="log-role">{item.role}</h3>
                  <p className="log-org">{item.org}</p>
                  <p className="log-desc">{item.description}</p>
                  {isCurrent ? (
                    <span className="log-live">
                      <span className="led is-cherry" /> Current mission
                    </span>
                  ) : null}
                </motion.article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
