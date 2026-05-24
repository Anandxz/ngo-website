import type { PublicGalleryTopicWithImages } from "@/lib/gallery";
import { GalleryImageSlider } from "@/components/GalleryImageSlider";

interface GalleryTopicSectionProps {
  topic: PublicGalleryTopicWithImages;
}

export function GalleryTopicSection({ topic }: GalleryTopicSectionProps) {
  return (
    <section className="mb-[68px] rounded-[34px] border border-[#e0e7e0] bg-white p-[22px] shadow-[0_24px_70px_rgba(19,35,38,0.06)]">
      <h2 className="mb-[18px] font-serifDisplay text-[24px] font-[800] leading-[1.25] text-[#123f3d] md:text-[30px]">
        {topic.title}
      </h2>
      <GalleryImageSlider images={topic.images} topicTitle={topic.title} />
    </section>
  );
}
