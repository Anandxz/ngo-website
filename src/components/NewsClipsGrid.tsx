import type { NewsClip } from "@prisma/client";

import { NewsClipCard } from "@/components/NewsClipCard";

interface NewsClipsGridProps {
  newsClips: Pick<NewsClip, "id" | "title" | "imageUrl" | "caption">[];
}

export function NewsClipsGrid({ newsClips }: NewsClipsGridProps) {
  if (newsClips.length === 0) {
    return (
      <p className="mt-[40px] rounded-[22px] bg-white px-[22px] py-[18px] text-center font-body text-[15px] font-[700] text-[#42575a]">
        No news clips have been uploaded yet.
      </p>
    );
  }

  const rows: NewsClipsGridProps["newsClips"][] = [];
  for (let index = 0; index < newsClips.length; index += 2) {
    rows.push(newsClips.slice(index, index + 2));
  }

  return (
    <div className="mt-[42px]">
      {rows.map((row, rowIndex) => (
        <div key={row.map((clip) => clip.id).join("-")} className="border-t border-[#d8dfd7] py-[36px] last:border-b">
          <div className="grid grid-cols-1 justify-items-center gap-x-[48px] gap-y-[34px] lg:grid-cols-2">
            {row.map((newsClip) => (
              <NewsClipCard key={newsClip.id} newsClip={newsClip} />
            ))}
          </div>
          {rowIndex === rows.length - 1 ? null : null}
        </div>
      ))}
    </div>
  );
}
