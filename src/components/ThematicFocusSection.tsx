import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

interface ThematicRow {
  id: string;
  title: string;
}

interface ValueCard {
  id: string;
  title: string;
  body: string;
  iconSrc: string;
  accentBorderClassName: string;
  accentFillClassName: string;
}

interface ThematicFocusSectionProps {
  backgroundImageSrc?: string;
  visionIconSrc?: string;
  missionIconSrc?: string;
  valuesIconSrc?: string;
}

const thematicRows: ThematicRow[] = [
  {
    id: "child-protection",
    title: "Child Protection Care and Development"
  },
  {
    id: "livelihood",
    title: "Livelihood Protection and Enhancement"
  },
  {
    id: "adolescent",
    title: "Adolescent Issues and their Fullness of Life"
  },
  {
    id: "drr-nrm",
    title: "Disaster Risk Reduction and NRM"
  },
  {
    id: "wash",
    title: "Water Sanitation and Hygiene"
  },
  {
    id: "education",
    title: "Quality Education"
  },
  {
    id: "health-nutrition",
    title: "Health & Nutrition"
  }
];

const valueCards: ValueCard[] = [
  {
    id: "vision",
    title: "Vision",
    body:
      "To build an egalitarian society in which all community members can realize their right to a life of quality and dignity",
    iconSrc: "/images/vision-icon.png",
    accentBorderClassName: "border-[#9eb937]",
    accentFillClassName: "bg-[#9eb937]"
  },
  {
    id: "mission",
    title: "Mission",
    body:
      "To ensure better health, security and well-being for the poorest and most deprived members of rural communities.",
    iconSrc: "/images/mission-icon.png",
    accentBorderClassName: "border-[#57bfb7]",
    accentFillClassName: "bg-[#57bfb7]"
  },
  {
    id: "values",
    title: "Values",
    body:
      "Collaborative: work in collaboration\nAccountability: towards community and partners\nTransparency: to all external and internal stakeholders\nHonesty: be honest in its conduct in all manners",
    iconSrc: "/images/values-icon.png",
    accentBorderClassName: "border-[#df7d31]",
    accentFillClassName: "bg-[#df7d31]"
  }
];

function CardIcon({ card, iconSrc }: { card: ValueCard; iconSrc: string }) {
  const shouldUseFallbackArt = !iconSrc || iconSrc.startsWith("/images/");

  if (!shouldUseFallbackArt) {
    return (
      <Image
        src={iconSrc}
        alt={`${card.title} icon`}
        width={76}
        height={76}
        className="h-[76px] w-[76px] object-contain"
        loading="lazy"
      />
    );
  }

  return (
    <div className="relative h-[76px] w-[76px] animate-softPulse" aria-hidden="true">
      <div
        className={`absolute left-[9px] top-[14px] h-[48px] w-[48px] rounded-full border-[5px] ${card.accentBorderClassName}`}
      />
      <div
        className={`absolute right-[8px] top-[10px] h-[50px] w-[26px] rotate-45 rounded-r-full ${card.accentFillClassName}`}
      />
      <div className="absolute left-[25px] top-[30px] h-[17px] w-[17px] rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.5)]" />
    </div>
  );
}

export function ThematicFocusSection({
  backgroundImageSrc = "/images/thematic-bg.jpg",
  visionIconSrc = "/images/vision-icon.png",
  missionIconSrc = "/images/mission-icon.png",
  valuesIconSrc = "/images/values-icon.png"
}: ThematicFocusSectionProps) {
  const iconSrcByCardId: Record<string, string> = {
    vision: visionIconSrc,
    mission: missionIconSrc,
    values: valuesIconSrc
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#123f3d] py-[90px]">
      {backgroundImageSrc && !backgroundImageSrc.startsWith("/images/") ? (
        <Image
          src={backgroundImageSrc}
          alt="Community meeting background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(181,154,68,0.22),transparent_30%),radial-gradient(circle_at_15%_82%,rgba(217,237,242,0.18),transparent_28%),linear-gradient(120deg,#123f3d,#1f5a57_48%,#0f2d2f)]" />
      )}

      <div className="absolute inset-0 bg-[#0d2828]/70" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-[20px]">
        <SectionHeader
          eyebrow="Program domains"
          title="Thematic Focus"
          description="Our work is organized around the core domains that shape health, dignity, resilience, livelihoods, and opportunity."
          tone="dark"
        />

        <div className="mt-[46px] grid grid-cols-1 gap-[16px] md:grid-cols-2 xl:grid-cols-3">
          {thematicRows.map((row, index) => (
            <article
              key={row.id}
              className="group min-h-[178px] rounded-[28px] border border-white/12 bg-white/[0.08] p-[20px] shadow-[0_22px_58px_rgba(0,0,0,0.18)] backdrop-blur-md transition duration-300 hover:-translate-y-[5px] hover:bg-white/[0.12]"
            >
              <div className="flex items-start">
                <span className="font-serifDisplay text-[44px] font-[800] leading-none text-white/18">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-[18px] font-serifDisplay text-[21px] font-[800] leading-[1.25] text-white">
                {row.title}
              </h3>
              <div className="mt-[18px] h-[3px] w-[54px] rounded-full bg-[#b59a44] transition duration-300 group-hover:w-[86px]" />
            </article>
          ))}
        </div>

        <div className="mt-[58px] grid w-full grid-cols-1 items-stretch gap-[18px] md:grid-cols-3">
          {valueCards.map((card) => (
            <article
              key={card.id}
              className="min-h-[300px] rounded-[30px] bg-[#fbf7ec] px-[24px] pb-[30px] pt-[26px] text-[#132326] shadow-[0_24px_70px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-[5px]"
            >
              <div className="flex justify-center">
                <CardIcon card={card} iconSrc={iconSrcByCardId[card.id] ?? card.iconSrc} />
              </div>
              <h3 className="mt-[18px] text-center font-serifDisplay text-[23px] font-[800] text-[#123f3d]">
                {card.title}
              </h3>
              <p className="mt-[12px] whitespace-pre-line text-center font-body text-[14px] font-[600] leading-[1.7] text-[#42575a]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
