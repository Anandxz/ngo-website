import Image from "next/image";

import type { ProjectGalleryImage } from "@/data/projects";

interface ProjectImageGridProps {
  images: ProjectGalleryImage[];
}

function ProjectGalleryImageCard({ image }: { image: ProjectGalleryImage }) {
  const hasUsableImage = Boolean(image.imageUrl && !image.imageUrl.startsWith("/images/"));

  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-[26px] border border-[#dce7df] bg-[#f2f6f6] shadow-[0_18px_42px_rgba(19,35,38,0.08)]">
      {hasUsableImage ? (
        <Image
          src={image.imageUrl}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#e8efe9,#f7faf8)] px-[20px] text-center font-serifDisplay text-[20px] font-[800] text-[#123f3d]">
          {image.alt}
        </div>
      )}
    </div>
  );
}

export function ProjectImageGrid({ images }: ProjectImageGridProps) {
  const sortedImages = [...images].sort((a, b) => a.order - b.order);

  if (sortedImages.length === 0) {
    return null;
  }

  return (
    <section className="mt-[42px]">
      <h2 className="font-serifDisplay text-[30px] font-[800] leading-none text-[#123f3d]">
        Project Gallery
      </h2>
      <div className="mt-[22px] grid grid-cols-1 gap-[24px] sm:grid-cols-2">
        {sortedImages.map((image) => (
          <ProjectGalleryImageCard key={image.id} image={image} />
        ))}
      </div>
    </section>
  );
}
