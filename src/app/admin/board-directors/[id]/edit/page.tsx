import { notFound } from "next/navigation";

import { updateBoardMemberAction } from "@/app/admin/board-directors/actions";
import { BoardMemberForm, type BoardMemberFormValues } from "@/components/admin/BoardMemberForm";
import { getBoardMemberById } from "@/lib/boardMembers";

interface EditBoardDirectorPageProps {
  params: {
    id: string;
  };
}

export const dynamic = "force-dynamic";

export default async function EditBoardDirectorPage({ params }: EditBoardDirectorPageProps) {
  const member = await getBoardMemberById(params.id);

  if (!member) {
    notFound();
  }

  const initialValues: BoardMemberFormValues = {
    name: member.name,
    slug: member.slug,
    designation: member.designation,
    bio: member.bio,
    imageUrl: member.imageUrl ?? "",
    imagePublicId: member.imagePublicId ?? "",
    facebookUrl: member.facebookUrl ?? "",
    twitterUrl: member.twitterUrl ?? "",
    linkedinUrl: member.linkedinUrl ?? "",
    order: member.order,
    active: member.active
  };

  const action = updateBoardMemberAction.bind(null, member.id);

  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Edit Board Member</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <BoardMemberForm action={action} initialValues={initialValues} submitLabel="Update Board Member" />
        </div>
      </div>
    </main>
  );
}
