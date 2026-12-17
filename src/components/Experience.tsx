import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { experience } from "../constants/portfolioData";
import { fadeUp, stagger } from "../animations/variants";
import { cn } from "../utils/cn";
import SectionHeading from "./ui/SectionHeading";

const workCount = experience.filter((item) => item.kind === "work").length;
const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const headline = `${numberWords[workCount] ?? String(workCount)} ${workCount === 1 ? "role" : "roles"},`;

function Experience() {
  const careerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: careerRef, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="experience" className="section">
      <span className="section-glow" style={{ bottom: "-10%", right: "-30%" }} aria-hidden="true" />

      <SectionHeading
        index="04"
        kicker="Flight Log"
        title={headline}
        accent="one steady climb."
        subtitle="A snapshot of my journey building scalable products across teams and domains."
      />

      <div className="career" ref={careerRef}>
        <div className="career-rail" aria-hidden="true">
          <motion.div className="career-rail-fill" style={{ scaleY: fill }} />
        </div>

        {/* Work and education share one timeline, in the order listed in portfolioData */}
        <ol className="career-list">
          {experience.map((item) => {
            const isCurrent = item.period.includes("Present");
            const isEducation = item.kind === "education";

            return (
              <motion.li
                key={`${item.period}-${item.role}`}
                className="career-item"
                variants={stagger(0.08)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
              >
                <span className={cn("career-node", isCurrent && "is-current")} aria-hidden="true" />
                <motion.p className="career-date" variants={fadeUp}>
                  {item.period}
                </motion.p>
                <motion.div className="career-body" variants={fadeUp}>
                  <h3 className="career-role">
                    {item.role}
                    {isCurrent ? (
                      <span className="career-tag">
                        <span className="led is-alt" /> Now
                      </span>
                    ) : null}
                    {isEducation ? (
                      <span className="career-tag is-edu">
                        <FaGraduationCap aria-hidden="true" /> Education
                      </span>
                    ) : null}
                  </h3>
                  <p className="career-org">{item.org}</p>
                  <p className="career-desc">{item.description}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
