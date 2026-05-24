import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { ProjectDetailContent } from "@/components/ProjectDetailContent";
import { ProjectsBanner } from "@/components/ProjectsBanner";
import { TopContactBar } from "@/components/TopContactBar";
import { projects } from "@/data/projects";
import { getActiveProjectBySlug } from "@/lib/projects";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects
    .filter((project) => project.active)
    .map((project) => ({
      slug: project.slug
    }));
}

export const revalidate = 300;

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = await getActiveProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <ProjectsBanner title={project.title} imageSrc={project.bannerImage ?? "/images/projects-banner.jpg"} />
      <ProjectDetailContent project={project} />
      <Footer />
    </main>
  );
}
