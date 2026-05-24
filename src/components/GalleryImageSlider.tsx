"use client";

import type { GalleryImage } from "@prisma/client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { GalleryImageCard } from "@/components/GalleryImageCard";

interface GalleryImageSliderProps {
  images: Pick<GalleryImage, "id" | "imageUrl" | "altText" | "caption" | "order">[];
  topicTitle: string;
}

function getVisibleCount(width: number) {
  return width >= 768 ? 2 : 1;
}

export function GalleryImageSlider({ images, topicTitle }: GalleryImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  if (images.length === 0) {
    return null;
  }

  const canSlide = images.length > visibleCount;
  const visibleImages = Array.from({ length: Math.min(visibleCount, images.length) }, (_, index) => {
    return images[(currentIndex + index) % images.length];
  });

  const goPrevious = () => {
    setCurrentIndex((current) => (current - visibleCount + images.length) % images.length);
  };

  const goNext = () => {
    setCurrentIndex((current) => (current + visibleCount) % images.length);
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
        {visibleImages.map((image) => (
          <GalleryImageCard key={image.id} image={image} />
        ))}
      </div>

      {canSlide ? (
        <>
          <button
            type="button"
            onClick={goPrevious}
            aria-label={`Show previous images for ${topicTitle}`}
            className="absolute left-[-14px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#123f3d] text-white shadow-[0_16px_34px_rgba(18,63,61,0.22)] transition hover:scale-[1.04] hover:bg-[#2f706d] md:left-[-50px]"
          >
            <ChevronLeft className="h-[24px] w-[24px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Show next images for ${topicTitle}`}
            className="absolute right-[-14px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#123f3d] text-white shadow-[0_16px_34px_rgba(18,63,61,0.22)] transition hover:scale-[1.04] hover:bg-[#2f706d] md:right-[-50px]"
          >
            <ChevronRight className="h-[24px] w-[24px]" aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>
  );
}
