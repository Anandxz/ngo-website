import type { CaseStudy } from "@prisma/client";
import Image from "next/image";

interface CaseStudyDetailContentProps {
  caseStudy: Pick<CaseStudy, "id" | "title" | "slug" | "content" | "featuredImageUrl">;
}

function splitContent(content: string) {
  return content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function isSectionHeading(block: string) {
  return block.length <= 80 && !/[.!?]$/.test(block);
}

export function CaseStudyDetailContent({ caseStudy }: CaseStudyDetailContentProps) {
  const source = caseStudy.featuredImageUrl ?? "";
  const hasUsableImage = Boolean(source && !source.startsWith("/images/"));
  const blocks = splitContent(caseStudy.content);

  return (
    <main className="bg-[#fbf7ec] px-[20px] pb-[90px] pt-[56px]">
      <article className="mx-auto max-w-6xl rounded-[34px] border border-[#e6dfce] bg-white px-[22px] py-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] md:px-[50px]">
        <p className="text-center font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
          Case study
        </p>
        <h1 className="mx-auto mt-[10px] max-w-5xl text-center font-serifDisplay text-[34px] font-[800] leading-[1.15] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
          {caseStudy.title}
        </h1>

        <div className="mt-[42px] grid grid-cols-1 gap-[38px] lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="font-body text-[16px] font-[600] leading-[1.9] text-[#263936]">
            {blocks.map((block, index) =>
              isSectionHeading(block) ? (
                <h2 key={`${block}-${index}`} className="mb-[18px] mt-[34px] font-serifDisplay text-[24px] font-[800] leading-[1.25] text-[#123f3d] first:mt-0">
                  {block}
                </h2>
              ) : (
                <p key={`${block}-${index}`} className="mb-[24px]">
                  {block}
                </p>
              )
            )}
          </div>

          {hasUsableImage ? (
            <div className="relative mx-auto h-[380px] w-full max-w-[360px] overflow-hidden rounded-[30px] bg-[#edf3f3] shadow-[0_24px_54px_rgba(19,35,38,0.14)] lg:mt-[16px]">
              <Image
                src={source}
                alt={caseStudy.title}
                fill
                sizes="(max-width: 1024px) 340px, 330px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          ) : null}
        </div>
      </article>
    </main>
  );
}
