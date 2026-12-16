import { skillCategories } from "../constants/portfolioData";

const technologies = skillCategories.flatMap((category) => category.items);
// Rendered twice so the marquee can loop seamlessly at -50%
const loop = [...technologies, ...technologies];

/** Full-width scrolling band of technologies between the hero and About. */
function TechTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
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
