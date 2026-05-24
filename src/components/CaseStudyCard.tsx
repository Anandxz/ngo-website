import type { CaseStudy } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

interface CaseStudyCardProps {
  caseStudy: Pick<CaseStudy, "id" | "title" | "slug" | "featuredImageUrl">;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const source = caseStudy.featuredImageUrl ?? "";
  const hasUsableImage = Boolean(source && !source.startsWith("/images/"));

  return (
    <Link
      href={`/publications/case-studies/${caseStudy.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-[#e0e7e0] bg-white text-left shadow-[0_22px_58px_rgba(19,35,38,0.08)] transition duration-300 hover:-translate-y-[6px] hover:shadow-[0_30px_72px_rgba(19,35,38,0.14)]"
      aria-label={`Read case study: ${caseStudy.title}`}
    >
      <div className="relative h-[220px] w-full overflow-hidden bg-[#edf3f3]">
        {hasUsableImage ? (
          <Image
            src={source}
            alt={caseStudy.title}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover transition duration-500 group-hover:scale-[1.07]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(47,112,109,0.25),transparent_28%),linear-gradient(135deg,#edf3f3,#f8faf7)] px-[18px] text-center font-serifDisplay text-[18px] font-[800] leading-[1.2] text-[#123f3d]">
            {caseStudy.title}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-[22px]">
        <p className="mb-[10px] font-body text-[11px] font-[800] uppercase tracking-[0.18em] text-[#b59a44]">Case study</p>
        <h2 className="font-serifDisplay text-[22px] font-[800] leading-[1.25] text-[#123f3d] transition group-hover:text-[#2f706d]">
          {caseStudy.title}
        </h2>
        <span className="mt-[20px] font-body text-[13px] font-[800] text-[#2f706d]">Read story →</span>
      </div>
    </Link>
  );
}
