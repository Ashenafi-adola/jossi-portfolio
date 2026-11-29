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
      "bg-accent-strong text-white hover:brightness-110 hover:-translate-y-0.5 shadow-[0_12px_30px_-12px_rgba(210,61,28,0.8)]",
    dark: "bg-fg text-bg hover:opacity-90 hover:-translate-y-0.5",
    ghost: "border border-line bg-transparent text-fg hover:border-fg hover:bg-fg hover:text-bg",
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
