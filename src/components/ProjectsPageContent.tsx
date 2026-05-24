import { AboutSidebar } from "@/components/AboutSidebar";
import { CompletedProjectsTable } from "@/components/CompletedProjectsTable";
import { ProjectListItem } from "@/components/ProjectListItem";
import { aboutSidebarItems } from "@/data/aboutSidebar";
import type { Project } from "@/data/projects";

const introParagraphs: string[] = [
  "IDF works to implement its vision of a more egalitarian society throughout Bihar and Jharkhand by conducting projects in child protection and care; community and individual health; community leadership development; disaster preparedness, relief, and restoration; livelihood protection and enhancement; water and sanitation; and women's empowerment. Since its inception IDF has undertaken over 50 projects, many lasting several years, sponsored by 34 funders.",
  "Below is a list of IDF's current projects, showing the project funder in each case. Click on the title to find out more about a specific project."
];

interface ProjectsPageContentProps {
  projects: Project[];
}

export function ProjectsPageContent({ projects }: ProjectsPageContentProps) {
  const currentProjects = projects
    .filter((project) => project.active && project.status === "current")
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  const completedProjects = projects
    .filter((project) => project.active && project.status === "completed")
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
      <AboutSidebar items={aboutSidebarItems} activeItemLabel="" />
      <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[54px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[42px]">
        <article className="max-w-[960px]">
          <h2 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[50px]">
            Our Project
          </h2>

          <div className="mt-[30px] space-y-[22px] font-body text-[16px] font-[500] leading-[1.85] text-[#293b3e]">
            {introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="mt-[47px]">
            <h3 className="flex min-h-[72px] items-center rounded-[24px] bg-[#123f3d] px-[24px] font-serifDisplay text-[29px] font-[800] leading-none text-white shadow-[0_18px_42px_rgba(18,63,61,0.16)] md:text-[37px]">
              Current/Running Projects
            </h3>
            <ul>
              {currentProjects.length > 0 ? (
                currentProjects.map((project) => <ProjectListItem key={project.id} project={project} />)
              ) : (
                <li className="py-[18px] font-body text-[15px] font-[700] text-[#5d646b]">No current projects have been added yet.</li>
              )}
            </ul>
          </section>

          <section className="mt-[44px]">
            <h3 className="flex min-h-[72px] items-center rounded-[24px] bg-[#123f3d] px-[24px] font-serifDisplay text-[29px] font-[800] leading-none text-white shadow-[0_18px_42px_rgba(18,63,61,0.16)] md:text-[37px]">
              Projects/Program Completed
            </h3>
            {completedProjects.length > 0 ? (
              <CompletedProjectsTable projects={completedProjects} />
            ) : (
              <p className="mt-[18px] font-body text-[15px] font-[700] text-[#5d646b]">No completed projects have been added yet.</p>
            )}
          </section>
        </article>
      </div>
    </section>
  );
}
