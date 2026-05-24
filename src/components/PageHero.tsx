import Image from "next/image";

interface PageHeroProps {
  title: string;
  imageSrc?: string | null;
  eyebrow?: string;
}

export function PageHero({ title, imageSrc, eyebrow }: PageHeroProps) {
  const source = imageSrc ?? "";
  const hasImage = Boolean(source && !source.startsWith("/images/"));

  return (
    <section className="relative isolate h-[220px] w-full overflow-hidden bg-[#123f3d] md:h-[270px]">
      {hasImage ? (
        <Image
          src={source}
          alt={`${title} page banner`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_28%,rgba(217,237,242,0.42),transparent_28%),radial-gradient(circle_at_82%_42%,rgba(181,154,68,0.36),transparent_30%),linear-gradient(115deg,#123f3d_0%,#2f706d_48%,#d7dfc3_100%)]" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,36,37,0.84)_0%,rgba(18,63,61,0.62)_44%,rgba(18,63,61,0.2)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[70px] bg-[linear-gradient(0deg,rgba(251,247,236,0.92),transparent)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-[20px]">
        <div className="animate-fadeUp max-w-3xl">
          {eyebrow ? (
            <p className="mb-[10px] font-body text-[12px] font-[800] uppercase tracking-[0.28em] text-[#f0d991]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-serifDisplay text-[38px] font-[800] leading-[1.05] tracking-[-0.02em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)] md:text-[56px]">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
