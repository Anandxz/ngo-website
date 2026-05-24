import { BoardMemberForm } from "@/components/admin/BoardMemberForm";
import { createBoardMemberAction } from "@/app/admin/board-directors/actions";

export default function NewBoardDirectorPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Add Board Member</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <BoardMemberForm action={createBoardMemberAction} submitLabel="Save Board Member" />
        </div>
      </div>
    </main>
  );
}
