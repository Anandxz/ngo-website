interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeader({ eyebrow, title, description, align = "center", tone = "light" }: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div className={`${isCenter ? "mx-auto text-center" : "text-left"} max-w-3xl`}>
      {eyebrow ? (
        <p
          className={`mb-[12px] font-body text-[12px] font-[800] uppercase tracking-[0.22em] ${
            isDark ? "text-[#f0d991]" : "text-[#b59a44]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-serifDisplay text-[34px] font-[800] leading-[1.08] tracking-[-0.02em] md:text-[46px] ${
          isDark ? "text-white" : "text-[#123f3d]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-[16px] font-body text-[15px] font-[500] leading-[1.8] md:text-[17px] ${
            isDark ? "text-white/78" : "text-[#42575a]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
