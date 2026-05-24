import { createPartnerAction } from "@/app/admin/partners/actions";
import { PartnerForm } from "@/components/admin/PartnerForm";

export default function NewPartnerPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f7] px-[18px] py-[28px]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serifDisplay text-[30px] font-[900] text-[#24485d]">Add Partner</h1>
        <p className="mt-[5px] font-body text-[13px] font-[700] text-[#4d5d63]">
          TODO: Protect this admin form with authentication before production.
        </p>
        <div className="mt-[24px]">
          <PartnerForm action={createPartnerAction} submitLabel="Save Partner" />
        </div>
      </div>
    </main>
  );
}
