import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

interface OverviewChart {
  id: string;
  title: string;
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
  wrapperClassName: string;
}

interface ProgrammaticOverviewSectionProps {
  fundingSourcesChartSrc?: string;
  programSpectrumChartSrc?: string;
}

const overviewCharts: OverviewChart[] = [
  {
    id: "funding-sources",
    title: "Funding Sources Chart",
    imageSrc: "/images/funding-sources-chart.png",
    alt: "IDF funding sources pie chart",
    width: 560,
    height: 380,
    wrapperClassName: "w-full max-w-[560px]"
  },
  {
    id: "program-spectrum",
    title: "Program Spectrum & Financial Outlay Chart",
    imageSrc: "/images/program-spectrum-chart.png",
    alt: "IDF program spectrum and financial outlay line chart",
    width: 540,
    height: 360,
    wrapperClassName: "w-full max-w-[540px]"
  }
];

function ChartVisual({ chart }: { chart: OverviewChart }) {
  const shouldUseFallbackArt = !chart.imageSrc || chart.imageSrc.startsWith("/images/");

  return (
    <div className={`${chart.wrapperClassName} h-full`}>
      <div className="flex min-h-[380px] w-full items-center justify-center overflow-hidden rounded-[30px] border border-[#e4ddbc] bg-white p-[22px] shadow-[0_26px_70px_rgba(19,35,38,0.09)] transition duration-300 hover:-translate-y-[4px] hover:shadow-[0_32px_82px_rgba(19,35,38,0.13)]">
      {!shouldUseFallbackArt ? (
        <Image
          src={chart.imageSrc}
          alt={chart.alt}
          width={chart.width}
          height={chart.height}
          className="max-h-[330px] w-full object-contain"
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-[14/9] w-full flex-col items-center justify-center rounded-[24px] border border-dashed border-[#b59a44]/55 bg-[radial-gradient(circle_at_28%_22%,rgba(47,112,109,0.18),transparent_28%),linear-gradient(135deg,#ffffff_0%,#eef7f6_52%,#f6f0d1_100%)] px-[24px] text-center">
          <span className="font-serifDisplay text-[22px] font-[800] leading-[1.2] text-[#2f706d]">
            {chart.title}
          </span>
          <span className="mt-[10px] h-[4px] w-[72px] rounded-full bg-[#b59a44]" aria-hidden="true" />
        </div>
      )}
      </div>
    </div>
  );
}

export function ProgrammaticOverviewSection({
  fundingSourcesChartSrc = "/images/funding-sources-chart.png",
  programSpectrumChartSrc = "/images/program-spectrum-chart.png"
}: ProgrammaticOverviewSectionProps) {
  const charts = overviewCharts.map((chart) => {
    if (chart.id === "funding-sources") {
      return { ...chart, imageSrc: fundingSourcesChartSrc };
    }

    if (chart.id === "program-spectrum") {
      return { ...chart, imageSrc: programSpectrumChartSrc };
    }

    return chart;
  });

  return (
    <section className="w-full bg-[#fbf7ec] px-[20px] py-[88px]">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow="Transparency"
          title="Programmatic Overview of the Organisation"
          description="A concise view of program investments and funding sources for partners, donors, and institutional stakeholders."
        />

        <div className="mt-[42px] grid grid-cols-1 items-stretch justify-items-center gap-[26px] lg:grid-cols-2">
          {charts.map((chart) => (
            <ChartVisual key={chart.id} chart={chart} />
          ))}
        </div>
      </div>
    </section>
  );
}
