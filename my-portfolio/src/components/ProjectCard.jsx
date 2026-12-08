import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { easeOut } from "../lib/motion";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function ProjectCard({
  project,
  index,
  onOpen,
  reducedMotion = false,
}) {
  const visibleTech = project.tech.slice(0, 3);
  const extraTech = project.tech.slice(3);
  const extraCount = extraTech.length;

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.4,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: easeOut,
      }}
      className="group glass-panel flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl outline-none transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_32px_-18px_var(--glow)] focus-visible:ring-2 focus-visible:ring-primary"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
    >
      <div className="relative h-44 shrink-0 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-main">
            <span className="font-display text-4xl font-bold text-[#1a1714]/90">
              {getInitials(project.name)}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/50 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <span className="text-xs font-bold tracking-widest text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-ink transition group-hover:text-primary">
          {project.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
          className="mt-2 w-fit cursor-pointer text-sm font-semibold text-primary underline-offset-2 hover:underline"
        >
          View details
        </button>

        <div className="mt-4 flex flex-wrap gap-2">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-bg/70 px-2 py-0.5 text-[11px] font-medium text-muted"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 ? (
            <span
              className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
              title={extraTech.join(", ")}
            >
              +{extraCount} more
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-primary !px-3 !py-2 text-xs"
            >
              <FiExternalLink size={14} />
              Live demo
            </a>
          ) : (
            <span
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-xs font-semibold text-muted opacity-60"
              title="Private project"
            >
              <FiExternalLink size={14} />
              Live demo
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
