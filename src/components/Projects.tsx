import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../constants/portfolioData";
import type { Project } from "../constants/portfolioData";
import { easeOut } from "../animations/variants";
import { cn } from "../utils/cn";
import SectionHeading from "./ui/SectionHeading";
import TiltCard from "./ui/TiltCard";

type Category = Project["category"];
type Filter = "all" | Category;

const categoryLabels: Record<Category, string> = {
  fullstack: "Full Stack",
  frontend: "Frontend",
  ai: "AI",
};

const categoryOrder: Category[] = ["fullstack", "frontend", "ai"];

/* Only show filters that actually have projects */
const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  ...categoryOrder
    .map((id) => ({
      id,
      label: categoryLabels[id],
      count: projects.filter((project) => project.category === id).length,
    }))
    .filter((filter) => filter.count > 0),
];

const archive = projects.map((project, index) => ({
  ...project,
  code: `PRJ_${String(index + 1).padStart(2, "0")}`,
}));

function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? archive : archive.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="03"
        kicker="Mission Archive"
        title="Featured"
        accent="Projects"
        subtitle="Selected builds from the archive — games, storefronts and AI experiments. Hover a card to scan it."
      />

      <div className="proj-filters" role="tablist" aria-label="Filter projects by category">
        {filters.map((item) => {
          const isActive = item.id === filter;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={cn("proj-filter", isActive && "is-active")}
              onClick={() => setFilter(item.id)}
            >
              {isActive ? (
                <motion.span
                  layoutId="proj-filter-bg"
                  className="proj-filter-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              {item.label}
              <span className="proj-filter-count">{String(item.count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <motion.ul className="proj-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.title}
              className="proj-cell"
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.08,
                ease: easeOut,
                layout: { duration: 0.45, ease: easeOut },
              }}
            >
              <TiltCard className="hud-panel hud-corners proj-card">
                <div className="proj-media">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="proj-scanbar" aria-hidden="true" />
                  <span className="proj-id">{project.code}</span>
                  <span className="proj-cat">{categoryLabels[project.category]}</span>
                </div>

                <div className="proj-body">
                  <h3 className="proj-title">{project.title}</h3>
                  <p className="proj-desc">{project.description}</p>
                  <ul className="proj-tags" aria-label="Tech stack">
                    {project.tech.map((stack) => (
                      <li key={stack}>{stack}</li>
                    ))}
                  </ul>
                  <div className="proj-actions">
                    <a className="proj-link" href={project.demo} target="_blank" rel="noreferrer">
                      Live demo <FiArrowUpRight aria-hidden="true" />
                    </a>
                    <a className="proj-link is-alt" href={project.github} target="_blank" rel="noreferrer">
                      <FiGithub aria-hidden="true" /> Source
                    </a>
                  </div>
                </div>

                <span className="proj-glare" aria-hidden="true" />
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}

export default Projects;
