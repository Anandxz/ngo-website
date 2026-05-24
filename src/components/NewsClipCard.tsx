import type { NewsClip } from "@prisma/client";
import Image from "next/image";

interface NewsClipCardProps {
  newsClip: Pick<NewsClip, "id" | "title" | "imageUrl" | "caption">;
}

export function NewsClipCard({ newsClip }: NewsClipCardProps) {
  const source = newsClip.imageUrl;
  const title = newsClip.title || newsClip.caption || "News clipping";
  const hasUsableImage = Boolean(source && !source.startsWith("/images/"));

  return (
    <a href={hasUsableImage ? source : "#"} target="_blank" rel="noreferrer" className="group block w-full" aria-label={`Open ${title}`}>
      <div className="relative mx-auto h-[360px] w-full max-w-[580px] overflow-hidden rounded-[26px] border border-[#e1e7e0] bg-white p-[10px] shadow-[0_22px_58px_rgba(19,35,38,0.08)] transition duration-300 group-hover:-translate-y-[4px] sm:h-[430px] lg:h-[480px]">
        {hasUsableImage ? (
          <Image
            src={source}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 580px"
            className="object-contain"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-[18px] border border-[#d8d8d8] bg-[#fafafa] px-[24px] text-center font-serifDisplay text-[22px] font-[800] text-[#123f3d]">
            {title}
          </div>
        )}
      </div>
      {newsClip.caption ? (
        <p className="mx-auto mt-[8px] max-w-[560px] text-center font-body text-[13px] font-[700] leading-[1.5] text-[#4d5d63]">
          {newsClip.caption}
        </p>
      ) : null}
    </a>
  );
}
