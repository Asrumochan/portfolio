import { useMemo, useState } from "react";
import type { PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../constants/portfolioData";
import type { Project } from "../constants/portfolioData";
import { easeOut } from "../animations/variants";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../utils/cn";
import SectionHeading from "./ui/SectionHeading";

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
  number: String(index + 1).padStart(2, "0"),
}));

type ArchiveProject = (typeof archive)[number];

const previewSpring = { stiffness: 260, damping: 28, mass: 0.6 };

function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [preview, setPreview] = useState<ArchiveProject | null>(null);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const previewX = useSpring(pointerX, previewSpring);
  const previewY = useSpring(pointerY, previewSpring);

  const visible = useMemo(
    () => (filter === "all" ? archive : archive.filter((project) => project.category === filter)),
    [filter],
  );

  const trackPointer = (event: PointerEvent<HTMLOListElement>) => {
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
  };

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="03"
        kicker="Mission Archive"
        title="Selected missions,"
        accent="built & shipped."
        subtitle="Games, storefronts and AI experiments. Hover a mission to preview it."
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

      <ol
        className="mission-list"
        onPointerMove={finePointer ? trackPointer : undefined}
        onPointerLeave={() => setPreview(null)}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.title}
              className={cn("mission-row", index % 2 === 1 && "is-offset")}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -30 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: easeOut, layout: { duration: 0.45, ease: easeOut } }}
              onPointerEnter={finePointer ? () => setPreview(project) : undefined}
            >
              <span className="mission-num" aria-hidden="true">
                {project.number}
              </span>

              <div className="mission-main">
                <p className="mission-meta">
                  <span className="mission-cat">{categoryLabels[project.category]}</span>
                  {project.tech.map((stack) => (
                    <span key={stack}>{stack}</span>
                  ))}
                </p>
                <h3 className="mission-title">{project.title}</h3>
                <p className="mission-desc">{project.description}</p>
                <img
                  className="mission-thumb"
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mission-actions">
                <a
                  className="mission-link is-primary"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Live demo of ${project.title}`}
                >
                  Live <FiArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className="mission-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Source code of ${project.title}`}
                >
                  <FiGithub aria-hidden="true" /> Code
                </a>
              </div>

              <span className="mission-beam" aria-hidden="true" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      {/* Holographic preview that follows the cursor (mouse users only) */}
      {finePointer ? (
        <motion.div
          className="mission-preview"
          style={{ x: previewX, y: previewY }}
          initial={false}
          animate={{ opacity: preview ? 1 : 0, scale: preview ? 1 : 0.85 }}
          transition={{ duration: 0.25, ease: easeOut }}
          aria-hidden="true"
        >
          <AnimatePresence>
            {preview ? (
              <motion.img
                key={preview.title}
                src={preview.image}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: easeOut }}
              />
            ) : null}
          </AnimatePresence>
          <span className="mission-preview-label">
            {preview ? `PRJ_${preview.number} // preview` : ""}
          </span>
        </motion.div>
      ) : null}
    </section>
  );
}

export default Projects;
