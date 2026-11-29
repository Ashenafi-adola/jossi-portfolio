import { useReveal } from "../hooks/useReveal";

export default function SectionHeading({ eyebrow, title, align = "left", tone = "default" }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal mb-12 md:mb-16 ${align === "center" ? "text-center" : ""}`}
    >
      <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-accent-text">
        <span className="h-px w-8 bg-current" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl ${
          tone === "panel" ? "text-on-panel" : "text-fg"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
