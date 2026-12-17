import { skillCategories } from "../constants/portfolioData";
import { uniqueSkillNames } from "../utils/skills";

// Each technology once (bracket notes removed), in skills order
const technologies = uniqueSkillNames(skillCategories);
// Rendered twice so the marquee can loop seamlessly at -50%
const loop = [...technologies, ...technologies];
// Keep a steady reading speed however many skills there are
const durationSeconds = Math.max(30, technologies.length * 2.6);

/** Full-width scrolling band of technologies between the hero and About. */
function TechTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" style={{ animationDuration: `${durationSeconds}s` }}>
        {loop.map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`}>
            {item}
            <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default TechTicker;
