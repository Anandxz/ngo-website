import { PageHero } from "@/components/PageHero";

interface CaseStudyBannerProps {
  title?: string;
  imageUrl?: string | null;
}

export function CaseStudyBanner({ title = "Case Study", imageUrl }: CaseStudyBannerProps) {
  return <PageHero title={title} imageSrc={imageUrl ?? "/images/case-study-banner.jpg"} eyebrow="Publications" />;
}
