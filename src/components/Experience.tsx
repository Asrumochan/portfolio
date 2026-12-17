import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { experience } from "../constants/portfolioData";
import { fadeUp, stagger } from "../animations/variants";
import { cn } from "../utils/cn";
import SectionHeading from "./ui/SectionHeading";

const work = experience.filter((item) => item.kind === "work");
const education = experience.filter((item) => item.kind === "education");

/* If every role is at one company, show it once as a header */
const organisations = [...new Set(work.map((item) => item.org))];
const singleOrg = organisations.length === 1 ? organisations[0] : null;
const firstStart = work.length ? work[work.length - 1].period.split(/\s[–-]\s/)[0] : "";

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const roleCount = numberWords[work.length] ?? String(work.length);
const headline = `${roleCount} ${work.length === 1 ? "role" : "roles"},`;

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

      {singleOrg ? (
        <motion.div
          className="career-org"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
        >
          <p className="career-org-name">{singleOrg}</p>
          <p className="career-org-meta">
            {work.length} {work.length === 1 ? "role" : "roles"}
            {firstStart ? ` · since ${firstStart}` : ""}
          </p>
        </motion.div>
      ) : null}

      <div className="career" ref={careerRef}>
        <div className="career-rail" aria-hidden="true">
          <motion.div className="career-rail-fill" style={{ scaleY: fill }} />
        </div>

        <ol className="career-list">
          {work.map((item) => {
            const isCurrent = item.period.includes("Present");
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
                      <span className="career-now">
                        <span className="led is-alt" /> Now
                      </span>
                    ) : null}
                  </h3>
                  {singleOrg ? null : <p className="career-org-inline">{item.org}</p>}
                  <p className="career-desc">{item.description}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {education.map((item) => (
        <motion.article
          key={`${item.period}-${item.role}`}
          className="hud-panel hud-corners career-edu"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="career-edu-icon" aria-hidden="true">
            <FaGraduationCap />
          </span>
          <div>
            <p className="career-edu-kicker">Education · {item.period}</p>
            <h3 className="career-edu-title">{item.role}</h3>
            <p className="career-edu-org">{item.org}</p>
            <p className="career-edu-desc">{item.description}</p>
          </div>
        </motion.article>
      ))}
    </section>
  );
}

export default Experience;
