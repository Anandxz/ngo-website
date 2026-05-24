import type { GalleryImage } from "@prisma/client";
import Image from "next/image";

interface GalleryImageCardProps {
  image: Pick<GalleryImage, "id" | "imageUrl" | "altText" | "caption">;
}

export function GalleryImageCard({ image }: GalleryImageCardProps) {
  const source = image.imageUrl;
  const alt = image.altText || image.caption || "Gallery image";
  const hasUsableImage = Boolean(source && !source.startsWith("/images/"));

  return (
    <figure className="w-full">
      <div className="relative h-[250px] w-full overflow-hidden rounded-[24px] border border-[#dce7df] bg-[#edf3f3] shadow-[0_18px_42px_rgba(19,35,38,0.08)] sm:h-[320px] lg:h-[350px]">
        {hasUsableImage ? (
          <Image
            src={source}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-cover transition duration-500 hover:scale-[1.05]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#edf3f3,#f8faf7)] px-[20px] text-center font-serifDisplay text-[18px] font-[900] text-[#24485d]">
            {alt}
          </div>
        )}
      </div>
      {image.caption ? (
        <figcaption className="mt-[8px] text-center font-body text-[13px] font-[700] text-[#4d5d63]">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
