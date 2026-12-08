import { motion } from "framer-motion";
import {
  getSkillBlurb,
  getSkillBrandColor,
  getSkillIcon,
} from "../data/skillIcons";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function getInitial(name = "") {
  const cleaned = name.replace(/[^a-zA-Z0-9]/g, " ").trim();
  return (cleaned[0] || "?").toUpperCase();
}

export default function SkillCard({
  name,
  usedIn = 0,
  featured = false,
  delay = 0,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const Icon = getSkillIcon(name);
  const brand = getSkillBrandColor(name);
  const usageLabel =
    usedIn > 0 ? `Used in ${usedIn} project${usedIn === 1 ? "" : "s"}` : "Core skill";

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -6,
              boxShadow: "0 18px 40px -20px var(--glow)",
            }
      }
      className={`group skill-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] p-4 transition duration-300 hover:border-primary/45 sm:p-5 ${
        featured ? "col-span-2 sm:col-span-2 lg:col-span-2" : "col-span-1"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--primary) 12%, transparent), color-mix(in srgb, var(--secondary) 10%, transparent))",
        }}
      />

      <div className="relative flex items-start gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-gradient-to-br from-primary/10 to-secondary/10 text-muted transition duration-300 group-hover:scale-110"
          style={{ color: "currentColor" }}
        >
          {Icon ? (
            <Icon
              size={featured ? 22 : 20}
              className="grayscale transition duration-300 group-hover:grayscale-0"
              style={{ color: brand }}
              aria-hidden
            />
          ) : (
            <span className="font-display text-sm font-bold text-primary">
              {getInitial(name)}
            </span>
          )}
        </span>

        <div className="min-w-0 flex-1">
          <h3
            className={`font-display font-bold text-ink ${
              featured ? "text-lg sm:text-xl" : "text-sm sm:text-base"
            }`}
          >
            {name}
          </h3>
          <p className="mt-1 text-xs font-medium text-muted">{usageLabel}</p>
        </div>
      </div>

      {featured ? (
        <p className="relative mt-4 text-sm leading-relaxed text-muted">
          {getSkillBlurb(name)}
          {usedIn > 0 ? `, used in ${usedIn} projects.` : "."}
        </p>
      ) : null}
    </motion.article>
  );
}
