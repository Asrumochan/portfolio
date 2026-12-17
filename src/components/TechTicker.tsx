import { profile, skillCategories } from "../constants/portfolioData";
import { uniqueSkillNames } from "../utils/skills";

// Front tape: each technology once (bracket notes removed), in skills order
const technologies = uniqueSkillNames(skillCategories);

// Back tape: short mottos taken from the profile
const mottos = [
  "Open to collaboration",
  `${profile.location} ready`,
  "Clean architecture",
  "Performance first",
  "User-first delivery",
  profile.role,
];

type TapeProps = {
  items: string[];
  variant: "front" | "back";
  /** Seconds for one full loop */
  seconds: number;
};

function Tape({ items, variant, seconds }: TapeProps) {
  // Rendered twice so the marquee can loop seamlessly at -50%
  const loop = [...items, ...items];

  return (
    <div className={`tape tape--${variant}`}>
      <div className="tape-track" style={{ animationDuration: `${seconds}s` }}>
        {loop.map((item, index) => (
          <span
            // Alternate outline / italic serif, consistently across both copies
            className={(index % items.length) % 2 === 0 ? "tape-item" : "tape-item is-serif"}
            key={`${item}-${index}`}
          >
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two crossed, tilted tapes scrolling in opposite directions. */
function TechTicker() {
  return (
    <div className="tapes" aria-hidden="true">
      <Tape items={mottos} variant="back" seconds={Math.max(30, mottos.length * 7)} />
      <Tape items={technologies} variant="front" seconds={Math.max(30, technologies.length * 2.8)} />
    </div>
  );
}

export default TechTicker;
