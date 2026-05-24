import { AboutSidebar } from "@/components/AboutSidebar";
import { ProjectImageGrid } from "@/components/ProjectImageGrid";
import { aboutSidebarItems } from "@/data/aboutSidebar";
import type { Project } from "@/data/projects";

interface ProjectDetailContentProps {
  project: Project;
}

const projectMetaLabels = [
  { label: "Project", key: "title" },
  { label: "Donor", key: "donor" },
  { label: "Location", key: "location" },
  { label: "Outreach", key: "outreach" }
] as const;

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const briefParagraphs = (project.brief ?? project.content ?? "")
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
      <AboutSidebar items={aboutSidebarItems} activeItemLabel="" />
      <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[60px] pt-[36px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[42px]">
        <article className="max-w-[940px] font-body text-[16px] font-[500] leading-[1.85] text-[#293b3e]">
          <dl className="grid grid-cols-1 gap-[12px] rounded-[28px] border border-[#dce7df] bg-[#f7fbf7] p-[22px] shadow-[0_16px_40px_rgba(19,35,38,0.05)] sm:grid-cols-2">
            {projectMetaLabels.map((item) => {
              const value = project[item.key];

              if (!value) {
                return null;
              }

              return (
                <div key={item.key} className="rounded-[18px] bg-white px-[16px] py-[14px]">
                  <dt className="font-body text-[11px] font-[800] uppercase tracking-[0.16em] text-[#b59a44]">
                    {item.label}
                  </dt>
                  <dd className="mt-[6px] font-body text-[15px] font-[800] leading-[1.45] text-[#123f3d]">{value}</dd>
                </div>
              );
            })}
          </dl>

          {briefParagraphs.length > 0 ? (
            <section className="mt-[42px]">
              <h2 className="font-serifDisplay text-[31px] font-[800] leading-[1.15] text-[#123f3d]">Project Brief</h2>
              <div className="mt-[24px] space-y-[23px]">
                {briefParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ) : null}

          {project.galleryImages ? <ProjectImageGrid images={project.galleryImages} /> : null}
        </article>
      </div>
    </section>
  );
}
