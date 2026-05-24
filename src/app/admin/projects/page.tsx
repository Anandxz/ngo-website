import Link from "next/link";

import { deleteProjectAction } from "@/app/admin/projects/actions";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminStatusToast } from "@/components/admin/AdminStatusToast";
import { getAllProjects, projectStatuses } from "@/lib/projects";

export const dynamic = "force-dynamic";

interface AdminProjectsPageProps {
  searchParams?: {
    filter?: string;
    status?: string;
  };
}

export default async function AdminProjectsPage({ searchParams }: AdminProjectsPageProps) {
  const projects = await getAllProjects();
  const selectedFilter = searchParams?.filter;
  const filteredProjects = projectStatuses.includes(selectedFilter as (typeof projectStatuses)[number])
    ? projects.filter((project) => project.status === selectedFilter)
    : projects;

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <AdminStatusToast status={searchParams?.status} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Projects</h1>
            <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
              Add projects, edit details, and move items between current and completed sections.
            </p>
          </div>
          <Link href="/admin/projects/new" className="rounded-[4px] bg-[#4d8783] px-[18px] py-[10px] font-serifDisplay text-[14px] font-[900] text-white">
            Add Project
          </Link>
        </div>

        <div className="mt-[18px] flex flex-wrap gap-[8px]">
          <Link href="/admin/projects" className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
            All
          </Link>
          <Link href="/admin/projects?filter=current" className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
            Current
          </Link>
          <Link href="/admin/projects?filter=completed" className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] font-body text-[12px] font-[700] text-[#4d8783]">
            Completed
          </Link>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-[6px] border border-[#d9d9d9] bg-white">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead className="bg-[#4d8783] font-serifDisplay text-[13px] font-[900] text-white">
              <tr>
                <th className="px-[14px] py-[12px]">Title</th>
                <th className="px-[14px] py-[12px]">Funder</th>
                <th className="px-[14px] py-[12px]">Status</th>
                <th className="px-[14px] py-[12px]">Order</th>
                <th className="px-[14px] py-[12px]">Active</th>
                <th className="px-[14px] py-[12px]">Public Link</th>
                <th className="px-[14px] py-[12px]">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body text-[13px] font-[700] text-black">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="border-b border-[#ececec]">
                  <td className="px-[14px] py-[10px]">{project.title}</td>
                  <td className="px-[14px] py-[10px]">{project.funder ?? "None"}</td>
                  <td className="px-[14px] py-[10px]">{project.status === "completed" ? "Completed" : "Current"}</td>
                  <td className="px-[14px] py-[10px]">{project.order}</td>
                  <td className="px-[14px] py-[10px]">{project.active ? "Active" : "Inactive"}</td>
                  <td className="px-[14px] py-[10px]">
                    <Link href={`/projects/${project.slug}`} target="_blank" className="text-[#006bd8]">
                      Open
                    </Link>
                  </td>
                  <td className="px-[14px] py-[10px]">
                    <div className="flex items-center gap-[8px]">
                      <Link href={`/admin/projects/${project.id}/edit`} className="rounded-[4px] border border-[#4d8783] px-[10px] py-[6px] text-[#4d8783]">
                        Edit
                      </Link>
                      <form action={deleteProjectAction}>
                        <input type="hidden" name="id" value={project.id} />
                        <AdminDeleteButton />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-[14px] py-[28px] text-center">
                    No projects found. Add the first project or run the seed script.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
