import { notFound } from "next/navigation";

import { CaseStudyBanner } from "@/components/CaseStudyBanner";
import { CaseStudyDetailContent } from "@/components/CaseStudyDetailContent";
import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveCaseStudyBySlug } from "@/lib/caseStudies";

interface CaseStudyDetailPageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 300;

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const caseStudy = await getActiveCaseStudyBySlug(params.slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <CaseStudyBanner imageUrl={caseStudy.bannerImageUrl} />
      <CaseStudyDetailContent caseStudy={caseStudy} />
      <Footer />
    </main>
  );
}
