import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import portfolio from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const KNOWN_TECH = Array.from(
  new Set(Object.values(portfolio.skills || {}).flat())
).sort((a, b) => b.length - a.length);

function extractTechFromBullets(bullets = []) {
  if (!bullets.length) return [];
  const blob = bullets.join(" ").toLowerCase();
  return KNOWN_TECH.filter((skill) => {
    const token = skill.toLowerCase();
    return blob.includes(token);
  }).slice(0, 8);
}

export default function TimelineItem({ job, index = 0 }) {
  const reducedMotion = usePrefersReducedMotion();
  const bullets = Array.isArray(job.bullets)
    ? job.bullets
    : Array.isArray(job.points)
      ? job.points
      : [];
  const [expanded, setExpanded] = useState(false);

  const visibleBullets = expanded ? bullets : bullets.slice(0, 3);
  const hasMore = bullets.length > 3;

  const techChips = useMemo(
    () => extractTechFromBullets(bullets),
    [bullets]
  );

  return (
    <li className="relative">
      <motion.span
        className="absolute top-1.5 -left-[1.85rem] h-3.5 w-3.5 rounded-full border-2 border-primary bg-surface"
        style={{ boxShadow: "0 0 12px var(--glow)" }}
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.25, 1], opacity: [1, 0.75, 1] }
        }
        transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.15 }}
      />

      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-semibold text-primary">{job.duration}</p>
        {job.current ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-highlight uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-highlight" />
            Current
          </span>
        ) : null}
        {job.type ? (
          <span className="rounded-full border border-[var(--border)] bg-surface/70 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-muted uppercase">
            {job.type}
          </span>
        ) : null}
      </div>

      <h4 className="mt-1 font-display text-lg font-bold text-ink">{job.role}</h4>
      <p className="text-sm font-medium text-muted">{job.company}</p>

      {techChips.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {techChips.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      ) : null}

      {bullets.length ? (
        <>
          <ul className="mt-3 space-y-1.5">
            {visibleBullets.map((bullet) => (
              <li key={bullet} className="text-sm leading-relaxed text-muted">
                • {bullet}
              </li>
            ))}
          </ul>
          {hasMore ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-2 text-xs font-semibold text-primary transition hover:text-secondary"
            >
              {expanded ? "Show less" : `Show more (+${bullets.length - 3})`}
            </button>
          ) : null}
        </>
      ) : (
        <p className="mt-3 text-sm italic text-muted">
          {/* TODO: role points add karne hain */}
          Role details coming soon.
        </p>
      )}
    </li>
  );
}
