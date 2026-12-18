export default function ContactInfoItem({
  href,
  icon: Icon,
  label,
  value,
  external = false,
  ariaLabel,
  title,
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-surface/60 text-primary transition group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
        <Icon size={16} />
      </span>
      <span className="min-w-0">
        {label ? (
          <span className="block text-[11px] font-semibold tracking-wide text-muted uppercase">
            {label}
          </span>
        ) : null}
        <span className="block truncate text-sm font-medium text-ink transition group-hover:text-primary">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <div className="group flex items-center gap-3 rounded-xl px-2 py-2" title={title}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label={ariaLabel}
      title={title}
      className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2 transition hover:border-primary/30 hover:bg-primary/5"
    >
      {content}
    </a>
  );
}
