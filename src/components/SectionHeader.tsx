type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: Props) {
  const alignCls =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <header className={`mb-8 flex flex-col ${alignCls}`}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">{subtitle}</p>
      )}
    </header>
  );
}
