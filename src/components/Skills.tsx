import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiCode, FiCpu, FiLayout, FiServer, FiSmartphone, FiTool } from "react-icons/fi";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { skillCategories } from "../constants/portfolioData";
import { fadeUp, scaleIn, stagger } from "../animations/variants";
import { cn } from "../utils/cn";
import type { CSSVars } from "../utils/style";
import SectionHeading from "./ui/SectionHeading";

const skillIcons: Record<string, IconType> = {
  React: SiReact,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Responsive Design": FiSmartphone,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  JWT: SiJsonwebtokens,
  "REST APIs": FiServer,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  "VS Code": FiCode,
  Postman: SiPostman,
};

/* Each category gets one palette colour: gold, cherry, eggshell */
const categoryMeta: Record<string, { tone: string; icon: IconType }> = {
  Frontend: { tone: "tone-gold", icon: FiLayout },
  Backend: { tone: "tone-cherry", icon: FiServer },
  Tools: { tone: "tone-eggshell", icon: FiTool },
};
const fallbackMeta = { tone: "tone-gold", icon: FiCode };

/* Orbit radius (% of the system), period (s), start angle offset, direction */
const orbits = [
  { radius: 26, duration: 34, offset: 0, reverse: false },
  { radius: 37, duration: 46, offset: 36, reverse: true },
  { radius: 48, duration: 60, offset: 18, reverse: false },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <span className="section-glow is-gold" style={{ top: "5%", left: "-30%" }} aria-hidden="true" />

      <SectionHeading
        index="02"
        kicker="Tech Arsenal"
        title="Skills &"
        accent="Stack"
        subtitle="Battle-tested tools I use to design, build and ship production-grade web applications."
      />

      <div className="skills-grid">
        <motion.div
          className="orbit"
          aria-hidden="true"
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="orbit-radar" />

          {skillCategories.slice(0, orbits.length).map((category, ringIndex) => {
            const orbit = orbits[ringIndex];
            const meta = categoryMeta[category.title] ?? fallbackMeta;
            const step = 360 / category.items.length;

            return (
              <div
                key={category.title}
                className={cn("orbit-ring", meta.tone)}
                data-reverse={orbit.reverse ? "" : undefined}
                style={{ "--r": `${orbit.radius}%`, "--dur": `${orbit.duration}s` } as CSSVars}
              >
                {category.items.map((item, index) => {
                  const Icon = skillIcons[item] ?? FiCode;
                  return (
                    <div
                      key={item}
                      className="orbit-slot"
                      style={{ "--a": `${orbit.offset + index * step}deg` } as CSSVars}
                    >
                      <div className="orbit-pos">
                        <div className="orbit-spin">
                          <span className="orbit-node" data-label={item}>
                            <Icon />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          <div className="orbit-core">
            <FiCpu />
            <span>CORE</span>
          </div>
        </motion.div>

        <motion.div
          className="skill-panels"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillCategories.map((category) => {
            const meta = categoryMeta[category.title] ?? fallbackMeta;
            const CategoryIcon = meta.icon;

            return (
              <motion.article
                key={category.title}
                className={cn("hud-panel hud-corners skill-panel", meta.tone)}
                variants={fadeUp}
              >
                <header className="skill-panel-head">
                  <span className="skill-panel-icon" aria-hidden="true">
                    <CategoryIcon />
                  </span>
                  <h3>{category.title}</h3>
                  <span className="skill-panel-count">
                    {String(category.items.length).padStart(2, "0")} modules
                  </span>
                </header>
                <ul className="skill-list">
                  {category.items.map((item) => {
                    const Icon = skillIcons[item] ?? FiCode;
                    return (
                      <li key={item} className="skill-tile">
                        <Icon aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
