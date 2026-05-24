import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { ProjectsBanner } from "@/components/ProjectsBanner";
import { ProjectsPageContent } from "@/components/ProjectsPageContent";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveProjects } from "@/lib/projects";

export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getActiveProjects();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <ProjectsBanner />
      <ProjectsPageContent projects={projects} />
      <Footer />
    </main>
  );
}
