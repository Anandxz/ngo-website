import { createProjectAction } from "@/app/admin/projects/actions";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Add Project</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          Set status to completed when the project should appear under Projects/Program Completed.
        </p>
        <div className="mt-[24px]">
          <ProjectForm action={createProjectAction} submitLabel="Save Project" />
        </div>
      </div>
    </main>
  );
}
