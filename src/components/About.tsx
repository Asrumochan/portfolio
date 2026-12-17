import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiActivity, FiBriefcase, FiCheck, FiCpu, FiLayers } from "react-icons/fi";
import { coreStackOrbit, experience, profile, projects, skillCategories } from "../constants/portfolioData";
import { fadeUp, stagger } from "../animations/variants";
import { parseSkill, uniqueSkillNames } from "../utils/skills";
import CountUp from "./ui/CountUp";
import SectionHeading from "./ui/SectionHeading";

/* Chips = the two inner rings of the Skills orbit (frontend + backend core) */
const highlights = coreStackOrbit.slice(0, 2).flat();

const skillNamesIn = (title: string) =>
  (skillCategories.find((category) => category.title === title)?.items ?? []).map(
    (item) => parseSkill(item).name,
  );

const cloudStack = skillNamesIn("Cloud & DevOps").slice(0, 4).join(" · ");
const learningStack = skillCategories
  .filter((category) => category.learning)
  .flatMap((category) => category.items.map((item) => parseSkill(item).name))
  .join(" · ");
const techSkillCount = uniqueSkillNames(skillCategories.filter((category) => !category.learning)).length;

type Stat = { value: number; suffix: string; label: string; icon: IconType };

const stats: Stat[] = [
  {
    value: Number.parseInt(profile.years, 10) || 0,
    suffix: profile.years.replace(/\d/g, ""),
    label: "Years Experience",
    icon: FiActivity,
  },
  { value: projects.length, suffix: "", label: "Projects Built", icon: FiLayers },
  { value: techSkillCount, suffix: "", label: "Tech Skills", icon: FiCpu },
  {
    value: experience.filter((item) => item.kind === "work").length,
    suffix: "",
    label: "Roles Held",
    icon: FiBriefcase,
  },
];

function About() {
  return (
    <section id="about" className="section">
      <span className="section-glow" style={{ top: "-10%", right: "-25%" }} aria-hidden="true" />

      <SectionHeading
        index="01"
        kicker="Identity"
        title="About"
        accent="Me"
        subtitle="The human behind the terminal — what I build, how I work, and the stack I fly with."
      />

      <div className="about-grid">
        <motion.article
          className="hud-panel hud-corners hud-topline"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="panel-bar">
            <span className="panel-bar-title">SYS://profile.log</span>
            <span className="panel-bar-status">
              <span className="led is-alt" /> Live
            </span>
          </div>

          <div className="about-body">
            <p className="about-cmd">
              <span>&gt;</span>cat mission.txt
            </p>
            <p className="about-lead">
              Full stack developer with <strong>{profile.years} years of experience</strong> delivering
              reliable products end-to-end, collaborating across distributed teams, and turning business
              ideas into fast, accessible, maintainable web apps.
            </p>

            <dl className="about-specs">
              <div>
                <dt>Role</dt>
                <dd>{profile.role}</dd>
              </div>
              <div>
                <dt>Core stack</dt>
                <dd>MERN · Next.js · PostgreSQL</dd>
              </div>
              {cloudStack ? (
                <div>
                  <dt>Cloud &amp; DevOps</dt>
                  <dd>{cloudStack}</dd>
                </div>
              ) : null}
              {learningStack ? (
                <div>
                  <dt>Currently learning</dt>
                  <dd>{learningStack}</dd>
                </div>
              ) : null}
              <div>
                <dt>Base</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd className="is-live">Open to collaboration</dd>
              </div>
            </dl>

            <p className="about-cmd">
              <span>&gt;</span>modules --loaded
            </p>
            <ul className="module-chips">
              {highlights.map((item) => (
                <li className="module-chip" key={item}>
                  <FiCheck aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>

        <motion.div
          className="about-stats"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div className="hud-panel hud-corners stat-card" key={stat.label} variants={fadeUp}>
                <span className="stat-gauge" aria-hidden="true">
                  <Icon />
                </span>
                <p className="stat-value">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
