import Link from "next/link";

import type { Project } from "@/data/projects";

interface CompletedProjectsTableProps {
  projects: Project[];
}

export function CompletedProjectsTable({ projects }: CompletedProjectsTableProps) {
  return (
    <div className="mt-[24px] w-full overflow-x-auto rounded-[24px] border border-[#dce4dd] shadow-[0_18px_48px_rgba(19,35,38,0.07)]">
      <table className="w-full min-w-[680px] border-collapse bg-white font-body">
        <colgroup>
          <col className="w-[70%]" />
          <col className="w-[30%]" />
        </colgroup>
        <thead>
          <tr className="bg-[#f5f1dd]">
            <th className="border-b border-r border-[#dce4dd] px-[20px] py-[18px] text-left text-[13px] font-[800] uppercase tracking-[0.14em] text-[#123f3d]">
              Project
            </th>
            <th className="border-b border-[#dce4dd] px-[20px] py-[18px] text-left text-[13px] font-[800] uppercase tracking-[0.14em] text-[#123f3d]">
              Funder
            </th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="min-h-[52px] transition hover:bg-[#fbf7ec]">
              <td className="border-b border-r border-[#e6ece7] px-[20px] py-[16px]">
                <Link href={`/projects/${project.slug}`} className="text-[15px] font-[800] leading-[1.45] text-[#2f706d] hover:text-[#123f3d]">
                  {project.title}
                </Link>
              </td>
              <td className="border-b border-[#e6ece7] px-[20px] py-[16px] text-[15px] font-[600] leading-[1.45] text-[#5d646b]">
                {project.funder ?? ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
