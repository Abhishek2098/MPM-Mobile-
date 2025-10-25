type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: Props) {
  const alignCls = align === "center" ? "text-center" : "text-left";
  return (
    <div className={`mb-6 md:mb-8 ${alignCls} ${className ?? ""}`}>
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[.22em] text-zinc-400">{eyebrow}</p>
      ) : null}
      <h2 className="display display-title mt-1 text-2xl md:text-3xl font-semibold">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-sm md:text-base text-zinc-400">{subtitle}</p>
      ) : null}
    </div>
  );
}