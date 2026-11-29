export default function Button({
  as: Tag = "a",
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type,
}) {
  const styles = {
    primary:
      "bg-ember text-white hover:bg-ember-dark hover:-translate-y-0.5 shadow-[0_12px_30px_-12px_rgba(255,92,57,0.8)]",
    dark: "bg-ink text-cream hover:bg-ink-soft hover:-translate-y-0.5",
    ghost:
      "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream",
  };

  return (
    <Tag
      href={href}
      onClick={onClick}
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
