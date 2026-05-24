import { notFound } from "next/navigation";

import { updateProjectAction } from "@/app/admin/projects/actions";
import { ProjectForm, type ProjectFormValues } from "@/components/admin/ProjectForm";
import { getProjectById } from "@/lib/projects";

interface EditProjectPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const initialValues: ProjectFormValues = {
    title: project.title,
    slug: project.slug,
    funder: project.funder ?? "",
    donor: project.donor ?? "",
    location: project.location ?? "",
    outreach: project.outreach ?? "",
    summary: project.summary ?? "",
    brief: project.brief ?? "",
    content: project.content ?? "",
    bannerImageUrl: project.bannerImageUrl ?? "",
    bannerImagePublicId: project.bannerImagePublicId ?? "",
    category: project.category ?? "",
    status: project.status,
    order: project.order,
    active: project.active
  };

  const action = updateProjectAction.bind(null, project.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Project</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          Change status to move this project between current and completed public sections.
        </p>
        <div className="mt-[24px]">
          <ProjectForm action={action} initialValues={initialValues} submitLabel="Update Project" />
        </div>
      </div>
    </main>
  );
}
