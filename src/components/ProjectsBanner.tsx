import { PageHero } from "@/components/PageHero";

interface ProjectsBannerProps {
  title?: string;
  imageSrc?: string;
}

export function ProjectsBanner({ title = "Our Project", imageSrc = "/images/projects-banner.jpg" }: ProjectsBannerProps) {
  return <PageHero title={title} imageSrc={imageSrc} eyebrow="Projects" />;
}
