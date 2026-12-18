import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({ eyebrow, title, subtitle, accent }) {
  return (
    <ScrollReveal className="mb-10 max-w-2xl sm:mb-14">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title} {accent ? <span className="text-gradient">{accent}</span> : null}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
