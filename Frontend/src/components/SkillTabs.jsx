import { useRef } from "react";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function SkillTabs({
  categories = [],
  counts = {},
  active,
  onChange,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef([]);

  const onKeyDown = (e, index) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();

    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % categories.length;
    if (e.key === "ArrowLeft")
      next = (index - 1 + categories.length) % categories.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = categories.length - 1;

    onChange(categories[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Skill categories"
      className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
    >
      {categories.map((category, index) => {
        const isActive = active === category;
        const count = counts[category] ?? 0;

        return (
          <button
            key={category}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`skill-tab-${category}`}
            aria-selected={isActive}
            aria-controls={`skill-panel-${category}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(category)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={`relative cursor-pointer shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold transition duration-300 ${
              isActive
                ? "text-white dark:text-[#0A0A0F]"
                : "border border-[var(--border)] bg-surface/50 text-muted hover:border-primary hover:text-ink"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="skill-tab-pill"
                className="absolute inset-0 rounded-full bg-gradient-main"
                style={{ boxShadow: "0 10px 28px -14px var(--glow)" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 28 }
                }
              />
            ) : null}

            <span className="relative z-10 inline-flex items-center gap-2">
              {category}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive
                    ? "bg-white/25 text-white dark:bg-[#0A0A0F]/15 dark:text-[#0A0A0F]"
                    : "bg-muted/15 text-muted"
                }`}
              >
                {count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
