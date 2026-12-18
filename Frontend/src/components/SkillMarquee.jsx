import { getSkillBrandColor, getSkillIcon } from "../data/skillIcons";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function getInitial(name = "") {
  const cleaned = name.replace(/[^a-zA-Z0-9]/g, " ").trim();
  return (cleaned[0] || "?").toUpperCase();
}

function MarqueeChip({ name }) {
  const Icon = getSkillIcon(name);
  const brand = getSkillBrandColor(name);

  return (
    <span className="group inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-surface/80 px-3.5 py-2 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_10px_24px_-16px_var(--glow)]">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-gradient-to-br from-primary/12 to-secondary/10"
        style={{ color: brand }}
      >
        {Icon ? (
          <Icon size={16} aria-hidden className="opacity-90" />
        ) : (
          <span className="font-display text-[11px] font-bold text-primary">
            {getInitial(name)}
          </span>
        )}
      </span>
      <span className="text-xs font-semibold whitespace-nowrap text-ink sm:text-[13px]">
        {name}
      </span>
    </span>
  );
}

export default function SkillMarquee({ items = [] }) {
  const reducedMotion = usePrefersReducedMotion();
  const unique = [...new Set(items.filter(Boolean))];

  if (!unique.length) return null;

  const loop = [...unique, ...unique];

  return (
    <div className="relative mt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-10 bg-gradient-to-r from-bg to-transparent sm:w-16"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-10 bg-gradient-to-l from-bg to-transparent sm:w-16"
      />

      <div className="marquee-mask relative overflow-hidden py-1">
        <div
          className="marquee-track flex w-max gap-3"
          style={reducedMotion ? { animation: "none" } : undefined}
        >
          {loop.map((name, index) => (
            <MarqueeChip key={`${name}-${index}`} name={name} />
          ))}
        </div>
      </div>
    </div>
  );
}
