"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { heroSlides as fallbackHeroSlides, type HeroSlide } from "@/data/heroSlides";

const slideDurationMs = 5000;

const impactStats = [
  { label: "Communities reached", value: "250k+" },
  { label: "Women supported", value: "136k+" },
  { label: "Children supported", value: "95k+" },
  { label: "Districts covered", value: "18+" }
];

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export function HeroSlider({ slides = fallbackHeroSlides }: HeroSliderProps) {
  const heroSlides = slides.length > 0 ? slides : fallbackHeroSlides;
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((currentIndex) => (currentIndex + 1) % heroSlides.length);
    }, slideDurationMs);

    return () => window.clearInterval(intervalId);
  }, [heroSlides.length]);

  return (
    <section className="relative h-[560px] w-full overflow-hidden bg-[#123f3d] shadow-[0_24px_70px_rgba(19,35,38,0.18)] sm:h-[620px] lg:h-[720px]" aria-label="Featured initiatives">
      {heroSlides.map((slide, index) => {
        const isActive = index === activeSlideIndex;
        const imageSrc = failedImages[slide.id] ? slide.fallbackSrc : slide.imageSrc;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center brightness-[0.78] saturate-[1.02] ${isActive ? "animate-slowZoom" : ""}`}
                onError={() => {
                  setFailedImages((current) => ({
                    ...current,
                    [slide.id]: true
                  }));
                }}
              />
            ) : (
              <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(47,112,109,0.32),transparent_26%),radial-gradient(circle_at_90%_58%,rgba(181,154,68,0.28),transparent_25%),linear-gradient(120deg,#123f3d_0%,#2f706d_48%,#dce9de_100%)]"
                role="img"
                aria-label={slide.imageAlt}
              />
            )}
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(9,32,33,0.92)_0%,rgba(18,63,61,0.76)_36%,rgba(18,63,61,0.18)_66%,rgba(18,63,61,0)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_42%,rgba(217,237,242,0.22)_0%,rgba(217,237,242,0.08)_30%,rgba(255,255,255,0)_58%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] bg-[linear-gradient(0deg,rgba(251,247,236,0.92),rgba(251,247,236,0))]" />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[55%] opacity-[0.16] [background-image:radial-gradient(circle_at_20px_20px,rgba(255,255,255,0.9)_0_1px,transparent_2px)] [background-size:42px_42px]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-[22px] sm:px-[32px] lg:px-[20px]">
        <div className="animate-fadeUp max-w-[760px] pt-[34px]">
          <p className="mb-[16px] inline-flex rounded-full border border-white/18 bg-white/10 px-[16px] py-[8px] font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#f0d991] backdrop-blur-md">
            Community-led development
          </p>
          <h1 className="font-serifDisplay text-[45px] font-[800] leading-[1.02] tracking-[-0.04em] text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.32)] sm:text-[62px] lg:text-[76px]">
            {heroSlides[activeSlideIndex]?.title}
          </h1>
          <p className="mt-[20px] max-w-[620px] font-body text-[17px] font-[500] leading-[1.8] text-white/84 md:text-[19px]">
            Strengthening communities through education, health, livelihoods, protection, and resilient local leadership.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-[14px]">
            <Link
              href="/projects"
              className="rounded-full bg-[#b59a44] px-[24px] py-[13px] font-body text-[14px] font-[800] text-white shadow-[0_16px_34px_rgba(181,154,68,0.28)] transition hover:-translate-y-[2px] hover:bg-[#c5aa58]"
            >
              Explore Our Work
            </Link>
            <Link
              href="#"
              className="rounded-full border border-white/28 bg-white/10 px-[24px] py-[13px] font-body text-[14px] font-[800] text-white backdrop-blur-md transition hover:-translate-y-[2px] hover:bg-white/18"
            >
              Support Our Mission
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[34px] left-1/2 z-20 hidden w-[min(1120px,calc(100%-40px))] -translate-x-1/2 grid-cols-4 overflow-hidden rounded-[26px] border border-white/18 bg-white/88 shadow-[0_24px_64px_rgba(19,35,38,0.18)] backdrop-blur-xl md:grid">
        {impactStats.map((stat) => (
          <div key={stat.label} className="border-r border-[#d8e3dd] px-[24px] py-[19px] last:border-r-0">
            <p className="font-serifDisplay text-[30px] font-[800] leading-none text-[#123f3d]">{stat.value}</p>
            <p className="mt-[8px] font-body text-[12px] font-[800] uppercase tracking-[0.12em] text-[#5d6d68]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="absolute bottom-[16px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-[10px] md:bottom-[18px] lg:bottom-[20px]">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`h-[9px] rounded-full border border-white/80 shadow-[0_2px_7px_rgba(0,0,0,0.24)] transition-all duration-200 hover:scale-[1.12] ${
              index === activeSlideIndex ? "w-[32px] bg-[#b59a44]" : "w-[9px] bg-white/70"
            }`}
            aria-label={`Show slide ${index + 1}: ${slide.title}`}
            aria-current={index === activeSlideIndex ? "true" : undefined}
            onClick={() => setActiveSlideIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
