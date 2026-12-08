import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { easeOut } from "../lib/motion";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function ProjectModal({ project, onClose }) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const content = (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.button
            type="button"
            aria-label="Close modal backdrop"
            className="absolute inset-0 cursor-pointer bg-[#0a0a0f]/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, y: 40, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.32, ease: easeOut }}
            className="glass-panel relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-surface text-ink shadow-lg transition hover:border-primary hover:bg-primary hover:text-[#0A0A0F]"
            >
              <FiX size={20} strokeWidth={2.5} />
            </button>

            <div className="overflow-hidden rounded-2xl">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-48 w-full object-cover sm:h-56"
                />
              ) : (
                <div className="flex h-48 items-center justify-center bg-gradient-main sm:h-56">
                  <span className="font-display text-5xl font-bold text-[#1a1714]/90">
                    {getInitials(project.name)}
                  </span>
                </div>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="font-display mt-6 pr-10 text-2xl font-bold text-ink sm:text-3xl"
            >
              {project.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <FiGithub /> Code
                </a>
              ) : (
                <span
                  className="btn-outline cursor-not-allowed opacity-60"
                  title="Private project"
                >
                  <FiGithub /> Code
                </span>
              )}

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <FiExternalLink /> Live demo
                </a>
              ) : (
                <span
                  className="btn-outline cursor-not-allowed opacity-60"
                  title="Private project"
                >
                  <FiExternalLink /> Live demo
                </span>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
}
