import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaAws, FaBug, FaCss3Alt, FaHtml5, FaLinux, FaMicrosoft, FaPython, FaSass } from "react-icons/fa";
import {
  FiBookOpen,
  FiCheckSquare,
  FiClock,
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiLayout,
  FiRadio,
  FiRefreshCw,
  FiRepeat,
  FiServer,
  FiShare2,
  FiTerminal,
  FiTool,
} from "react-icons/fi";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGraphql,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiWebpack,
} from "react-icons/si";
import { coreStackOrbit, skillCategories } from "../constants/portfolioData";
import type { SkillCategory } from "../constants/portfolioData";
import { easeOut, fadeUp, scaleIn, stagger } from "../animations/variants";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../utils/cn";
import { parseSkill } from "../utils/skills";
import type { CSSVars } from "../utils/style";
import SectionHeading from "./ui/SectionHeading";

/* Icon per skill name (bracket notes are ignored). Unknown skills get </> */
const skillIcons: Record<string, IconType> = {
  // Frontend
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Redux: SiRedux,
  "Context API": FiShare2,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  SCSS: FaSass,
  "Tailwind CSS": SiTailwindcss,
  // Backend
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": FiServer,
  GraphQL: SiGraphql,
  "JWT Authentication": SiJsonwebtokens,
  JWT: SiJsonwebtokens,
  WebSockets: FiRadio,
  "Cron Jobs": FiClock,
  // Databases
  PostgreSQL: SiPostgresql,
  SQL: FiDatabase,
  MongoDB: SiMongodb,
  // Programming & learning
  Python: FaPython,
  FastAPI: SiFastapi,
  // Testing
  Jest: SiJest,
  "React Testing Library": SiTestinglibrary,
  "Unit Testing": FiCheckSquare,
  Debugging: FaBug,
  // Cloud & DevOps
  AWS: FaAws,
  Docker: SiDocker,
  "CI/CD": FiRefreshCw,
  Linux: FaLinux,
  "Microsoft Azure Fundamentals": FaMicrosoft,
  Azure: FaMicrosoft,
  // Tools
  Git: SiGit,
  GitHub: SiGithub,
  "Agile Development": FiRepeat,
  "Webpack Module Federation": SiWebpack,
  Webpack: SiWebpack,
};

/* Panel icon + theme tone (.tone-1/2/3 in about-skills.css) per category */
const categoryMeta: Record<string, { tone: string; icon: IconType }> = {
  Frontend: { tone: "tone-1", icon: FiLayout },
  Backend: { tone: "tone-2", icon: FiServer },
  Databases: { tone: "tone-3", icon: FiDatabase },
  Programming: { tone: "tone-1", icon: FiTerminal },
  Testing: { tone: "tone-2", icon: FiCheckSquare },
  "Cloud & DevOps": { tone: "tone-3", icon: FiCloud },
  Tools: { tone: "tone-1", icon: FiTool },
  "Currently Learning": { tone: "tone-2", icon: FiBookOpen },
};
const fallbackMeta = { tone: "tone-1", icon: FiCode };

/* Orbit rings, inner → outer: radius (% of system), period (s), start angle, direction */
const ringLayout = [
  { radius: 26, duration: 34, offset: 0, reverse: false, tone: "tone-1" },
  { radius: 37, duration: 46, offset: 30, reverse: true, tone: "tone-2" },
  { radius: 48, duration: 60, offset: 12, reverse: false, tone: "tone-3" },
];

/* The two largest groups sit beside the orbit; the rest fill the grid below */
const primaryCategories = skillCategories.slice(0, 2);
const secondaryCategories = skillCategories.slice(2);

function SkillPanel({ category }: { category: SkillCategory }) {
  const meta = categoryMeta[category.title] ?? fallbackMeta;
  const CategoryIcon = meta.icon;

  return (
    <motion.article
      className={cn("hud-panel hud-corners skill-panel", meta.tone, category.learning && "is-learning")}
      variants={fadeUp}
    >
      <header className="skill-panel-head">
        <span className="skill-panel-icon" aria-hidden="true">
          <CategoryIcon />
        </span>
        <div className="skill-panel-titles">
          <h3>{category.title}</h3>
          <span className="skill-panel-count">
            {category.learning ? (
              <>
                <span className="led" /> In training
              </>
            ) : (
              `${String(category.items.length).padStart(2, "0")} modules`
            )}
          </span>
        </div>
      </header>

      <ul className="skill-list">
        {category.items.map((item) => {
          const { name, note } = parseSkill(item);
          const Icon = skillIcons[name] ?? FiCode;
          return (
            <li key={item} className="skill-tile">
              <Icon aria-hidden="true" />
              <span className="skill-name">
                {name}
                {note ? <small>{note}</small> : null}
              </span>
            </li>
          );
        })}
      </ul>

      {category.learning ? <span className="skill-progress" aria-hidden="true" /> : null}
    </motion.article>
  );
}

/** Phones: pick a category from a compact tab grid; one panel is shown at a time. */
function SkillTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = skillCategories[activeIndex] ?? skillCategories[0];

  return (
    <div className="skill-tabs">
      <div className="skill-tablist" role="tablist" aria-label="Skill categories">
        {skillCategories.map((category, index) => {
          const meta = categoryMeta[category.title] ?? fallbackMeta;
          const Icon = meta.icon;
          const selected = index === activeIndex;

          return (
            <button
              key={category.title}
              type="button"
              role="tab"
              id={`skill-tab-${index}`}
              aria-selected={selected}
              aria-controls="skill-tabpanel"
              className={cn("skill-tab", meta.tone, selected && "is-active")}
              onClick={() => setActiveIndex(index)}
            >
              {selected ? (
                <motion.span
                  layoutId="skill-tab-bg"
                  className="skill-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <Icon aria-hidden="true" />
              <span className="skill-tab-label">{category.title}</span>
              <span className="skill-tab-count">
                {category.learning ? "NEW" : String(category.items.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div id="skill-tabpanel" role="tabpanel" aria-labelledby={`skill-tab-${activeIndex}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <SkillPanel category={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Skills() {
  // Phones get the compact tab picker; larger screens show every panel
  const compact = useMediaQuery("(max-width: 760px)");

  return (
    <section id="skills" className="section">
      <span className="section-glow is-accent" style={{ top: "5%", left: "-30%" }} aria-hidden="true" />

      <SectionHeading
        index="02"
        kicker="Tech Arsenal"
        title="A full-stack arsenal,"
        accent="tuned for production."
        subtitle="From React and Next.js front-ends to Node.js, GraphQL and PostgreSQL back-ends — tested with Jest and shipped on AWS with Docker and CI/CD."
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

          {coreStackOrbit.slice(0, ringLayout.length).map((ring, ringIndex) => {
            const layout = ringLayout[ringIndex];
            const step = 360 / ring.length;

            return (
              <div
                key={`ring-${ringIndex}`}
                className={cn("orbit-ring", layout.tone)}
                data-reverse={layout.reverse ? "" : undefined}
                style={{ "--r": `${layout.radius}%`, "--dur": `${layout.duration}s` } as CSSVars}
              >
                {ring.map((item, index) => {
                  const Icon = skillIcons[item] ?? FiCode;
                  return (
                    <div
                      key={item}
                      className="orbit-slot"
                      style={{ "--a": `${layout.offset + index * step}deg` } as CSSVars}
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

        {compact ? null : (
          <motion.div
            className="skill-panels"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {primaryCategories.map((category) => (
              <SkillPanel key={category.title} category={category} />
            ))}
          </motion.div>
        )}
      </div>

      {compact ? (
        <SkillTabs />
      ) : (
        <motion.div
          className="skills-secondary"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {secondaryCategories.map((category) => (
            <SkillPanel key={category.title} category={category} />
          ))}
        </motion.div>
      )}
    </section>
  );
}

export default Skills;
