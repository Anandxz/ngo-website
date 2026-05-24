import { PageHero } from "@/components/PageHero";

interface ReportsBannerProps {
  title: string;
  imageUrl?: string;
}

export function ReportsBanner({ title, imageUrl = "/images/annual-reports-banner.jpg" }: ReportsBannerProps) {
  return <PageHero title={title} imageSrc={imageUrl} eyebrow="Reports" />;
}
