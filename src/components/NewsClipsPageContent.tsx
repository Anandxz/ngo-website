import type { NewsClip } from "@prisma/client";

import { NewsClipsGrid } from "@/components/NewsClipsGrid";

interface NewsClipsPageContentProps {
  newsClips: Pick<NewsClip, "id" | "title" | "imageUrl" | "caption">[];
}

export function NewsClipsPageContent({ newsClips }: NewsClipsPageContentProps) {
  return (
    <section className="bg-[#fbf7ec] px-[20px] py-[70px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[52px]">
          News Clips
        </h1>
        <NewsClipsGrid newsClips={newsClips} />
      </div>
    </section>
  );
}
