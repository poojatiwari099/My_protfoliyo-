import ScrollReveal from "./ScrollReveal";

export default function EducationCard({ edu, index = 0 }) {
  return (
    <ScrollReveal delay={index * 0.08}>
      <li className="relative">
        <span
          className="absolute top-1.5 -left-[1.85rem] h-3.5 w-3.5 rounded-full border-2 border-secondary bg-surface"
          style={{
            boxShadow:
              "0 0 12px color-mix(in srgb, var(--secondary) 70%, transparent)",
          }}
        />

        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-secondary">{edu.year}</p>
          {edu.resultPending ? (
            <span className="rounded-full border border-primary/30 bg-primary/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-primary uppercase">
              Result: Pending
            </span>
          ) : null}
          {edu.percentage ? (
            <span className="rounded-full border border-highlight/30 bg-highlight/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-highlight uppercase">
              {edu.percentage}
            </span>
          ) : null}
        </div>

        <h4 className="mt-1 font-display text-lg font-bold text-ink">
          {edu.degree}
        </h4>
        <p className="text-sm font-medium text-muted">{edu.college}</p>

        {edu.board ? (
          <p className="mt-1 text-xs text-muted">Board: {edu.board}</p>
        ) : null}
        {edu.cgpa ? (
          <p className="mt-1 text-xs text-muted">CGPA: {edu.cgpa}</p>
        ) : null}
        {edu.details ? (
          <p className="mt-2 text-sm leading-relaxed text-muted">{edu.details}</p>
        ) : null}
      </li>
    </ScrollReveal>
  );
}
