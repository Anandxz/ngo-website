import Link from "next/link";

import type { Project } from "@/data/projects";

interface ProjectListItemProps {
  project: Project;
}

export function ProjectListItem({ project }: ProjectListItemProps) {
  const label = project.funder ? `${project.title} - ${project.funder}` : project.title;

  return (
    <li className="border-b border-[#e1e7e1] py-[16px]">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex items-center justify-between rounded-[18px] px-[14px] py-[12px] font-body text-[15px] font-[800] leading-[1.35] text-[#2f706d] transition hover:bg-[#f3f8f4]"
      >
        <span>{label}</span>
        <span className="text-[#b59a44] transition group-hover:translate-x-[3px]" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}
